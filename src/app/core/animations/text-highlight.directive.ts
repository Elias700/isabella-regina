import { DestroyRef, Directive, ElementRef, afterNextRender, inject } from '@angular/core';
import { ScrollAnimationService, gsap } from './scroll-animation.service';

/**
 * Palavras-chave "acendem" no scroll: cada `<mark>` dentro do host ganha um marca-texto
 * em forma de pincelada (background-size 0 → 100%) em sequência, por scrub.
 * Sem JS ou com reduced-motion, as marcas já aparecem acesas (CSS).
 */
@Directive({ selector: '[appTextHighlight]', host: { class: 'text-hl' } })
export class TextHighlightDirective {
  constructor() {
    const el = inject(ElementRef<HTMLElement>).nativeElement as HTMLElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (!anim.enabled) return;
      const ctx = anim.context(() => {
        const marks = gsap.utils.toArray<HTMLElement>('mark', el);
        if (!marks.length) return;
        gsap.set(marks, { backgroundSize: '0% 100%' });
        gsap
          .timeline({
            scrollTrigger: { trigger: el, start: 'top 75%', end: 'bottom 45%', scrub: 0.6 },
          })
          .to(marks, { backgroundSize: '100% 100%', ease: 'none', stagger: 0.5, duration: 1 });
      }, el);
      destroyRef.onDestroy(() => ctx?.revert());
    });
  }
}
