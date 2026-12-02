import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';
import { MOTION, ScrollAnimationService, ScrollTrigger, gsap } from './scroll-animation.service';

export type RevealType = 'up' | 'fade' | 'scale' | 'line';

/**
 * Entrada ao rolar (clone A7/A8): bloco sobe com fade, ou linha com clip-path.
 * Com `children`, anima os filhos em stagger.
 */
@Directive({ selector: '[appReveal]' })
export class RevealDirective {
  readonly appReveal = input<RevealType | ''>('');
  readonly revealChildren = input<string>('');
  readonly revealDelay = input(0);
  readonly revealStagger = input<number>(MOTION.stagger * 1.5);

  constructor() {
    const el = inject(ElementRef<HTMLElement>).nativeElement as HTMLElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (!anim.enabled) return;
      const ctx = anim.context(() => {
        const targets = this.revealChildren() ? gsap.utils.toArray<HTMLElement>(this.revealChildren(), el) : [el];
        if (!targets.length) return;
        const type = this.appReveal() || 'up';
        const from: gsap.TweenVars =
          type === 'fade'
            ? { autoAlpha: 0 }
            : type === 'scale'
              ? { autoAlpha: 0, scale: 0.94 }
              : type === 'line'
                ? { clipPath: 'inset(0% 100% 0% 0%)' }
                : { autoAlpha: 0, y: 48 };
        const to: gsap.TweenVars =
          type === 'line'
            ? { clipPath: 'inset(0% 0% 0% 0%)' }
            : { autoAlpha: 1, y: 0, scale: 1 };
        const tween = gsap.fromTo(targets, from, {
          ...to,
          duration: MOTION.durL,
          delay: this.revealDelay(),
          stagger: this.revealStagger(),
          paused: true,
          clearProps: 'transform,clipPath',
        });
        anim.trackReveal(tween);
        ScrollTrigger.create({ trigger: el, start: MOTION.start, once: true, onEnter: () => tween.play() });
      }, el);
      destroyRef.onDestroy(() => ctx?.revert());
    });
  }
}
