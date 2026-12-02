import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';
import { ScrollAnimationService, gsap } from './scroll-animation.service';

/**
 * Parallax por scrub (clone A10/A12). `appParallax` = deslocamento em yPercent (ex.: 12 → -12% a 12%).
 * Use dentro de um elemento com overflow para imagens. Desligado no celular por padrão.
 */
@Directive({ selector: '[appParallax]' })
export class ParallaxDirective {
  readonly appParallax = input<number | string>(12);
  readonly parallaxMobile = input(false);
  readonly parallaxTrigger = input<HTMLElement | null>(null);

  constructor() {
    const el = inject(ElementRef<HTMLElement>).nativeElement as HTMLElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (!anim.enabled || (!anim.isDesktop && !this.parallaxMobile())) return;
      const amount = Number(this.appParallax()) || 12;
      const ctx = anim.context(() => {
        gsap.fromTo(
          el,
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: this.parallaxTrigger() ?? el.parentElement ?? el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          },
        );
      }, el);
      destroyRef.onDestroy(() => ctx?.revert());
    });
  }
}
