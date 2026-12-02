import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';
import { MOTION, ScrollAnimationService, ScrollTrigger, gsap } from './scroll-animation.service';

/**
 * Swatches de esmalte que "pingam": escala 0 → 1 com overshoot.
 * `swatchFall` faz cair de cima e se espalhar (CTA final).
 */
@Directive({ selector: '[appSwatchDrop]' })
export class SwatchDropDirective {
  readonly appSwatchDrop = input<string>('.swatch');
  readonly swatchFall = input(false);

  constructor() {
    const el = inject(ElementRef<HTMLElement>).nativeElement as HTMLElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (!anim.enabled) return;
      const ctx = anim.context(() => {
        const dots = gsap.utils.toArray<HTMLElement>(this.appSwatchDrop() || '.swatch', el);
        if (!dots.length) return;
        const tween = this.swatchFall()
          ? gsap.from(dots, {
              y: () => -window.innerHeight * 0.6,
              scale: 0.4,
              autoAlpha: 0,
              duration: 1.1,
              ease: 'bounce.out',
              stagger: { each: 0.07, from: 'random' },
              paused: true,
            })
          : gsap.from(dots, {
              scale: 0,
              duration: 0.55,
              ease: 'back.out(2.2)',
              stagger: MOTION.stagger,
              paused: true,
            });
        anim.trackReveal(tween);
        ScrollTrigger.create({ trigger: el, start: MOTION.start, once: true, onEnter: () => tween.play() });
      }, el);
      destroyRef.onDestroy(() => ctx?.revert());
    });
  }
}
