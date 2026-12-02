import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';
import { MOTION, ScrollAnimationService, ScrollTrigger, SplitText, gsap } from './scroll-animation.service';

/**
 * Reveal de texto (clone A5 e A6):
 * - `chars`: letras giram em Y e sobem (títulos);
 * - `lines`: linhas sobem por trás de uma máscara (parágrafos).
 * `splitTrigger="load"` anima logo ao iniciar (hero); `scroll` anima ao entrar na tela.
 */
@Directive({ selector: '[appSplitText]' })
export class SplitTextDirective {
  readonly appSplitText = input<'chars' | 'lines' | 'words' | ''>('');
  readonly splitTrigger = input<'scroll' | 'load'>('scroll');
  readonly splitDelay = input(0);

  constructor() {
    const el = inject(ElementRef<HTMLElement>).nativeElement as HTMLElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (!anim.enabled) {
        el.style.visibility = 'visible';
        return;
      }
      let split: SplitText | null = null;
      const ctx = anim.context(() => {
        const mode = this.appSplitText() || 'chars';
        let tween: gsap.core.Tween;
        if (mode === 'lines') {
          split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'split-line', autoSplit: true, aria: 'none' });
          tween = gsap.from(split.lines, {
            yPercent: 110,
            duration: MOTION.durL,
            stagger: MOTION.stagger * 1.5,
            delay: this.splitDelay(),
            paused: true,
          });
        } else if (mode === 'words') {
          split = SplitText.create(el, { type: 'words', wordsClass: 'split-char', aria: el.tagName === 'P' ? 'none' : 'auto' });
          tween = gsap.from(split.words, {
            autoAlpha: 0,
            yPercent: 60,
            rotateX: -70,
            transformOrigin: '50% 100%',
            duration: MOTION.durL,
            stagger: MOTION.stagger,
            delay: this.splitDelay(),
            paused: true,
          });
        } else {
          split = SplitText.create(el, { type: 'words,chars', charsClass: 'split-char', wordsClass: 'split-word', aria: el.tagName === 'P' ? 'none' : 'auto' });
          tween = gsap.from(split.chars, {
            autoAlpha: 0,
            yPercent: 50,
            rotateY: 90,
            duration: MOTION.durL,
            stagger: 0.022,
            delay: this.splitDelay(),
            paused: true,
          });
        }
        gsap.set(el, { visibility: 'visible' });
        anim.trackReveal(tween);
        if (this.splitTrigger() === 'load') tween.play();
        else ScrollTrigger.create({ trigger: el, start: MOTION.start, once: true, onEnter: () => tween.play() });
      }, el);
      destroyRef.onDestroy(() => {
        ctx?.revert();
        (split as SplitText | null)?.revert();
      });
    });
  }
}
