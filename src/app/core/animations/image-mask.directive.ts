import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';
import { ScrollAnimationService, gsap } from './scroll-animation.service';

/**
 * Máscara arredondada que se expande no scroll (scrub curto), como a entrada do vídeo.
 * Termina sem recorte (inset 0). No celular, só um reveal simples.
 */
@Directive({ selector: '[appImageMask]' })
export class ImageMaskDirective {
  readonly appImageMask = input<string>('');

  constructor() {
    const el = inject(ElementRef<HTMLElement>).nativeElement as HTMLElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (!anim.enabled) return;
      const radius = this.appImageMask() || '999px 999px 32px 32px';
      const ctx = anim.context(() => {
        gsap.fromTo(
          el,
          { clipPath: `inset(18% 22% 18% 22% round ${radius})` },
          {
            clipPath: `inset(0% 0% 0% 0% round ${radius})`,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 95%', end: 'center 55%', scrub: 0.6 },
          },
        );
      }, el);
      destroyRef.onDestroy(() => ctx?.revert());
    });
  }
}
