import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';
import { ScrollAnimationService, gsap } from './scroll-animation.service';

/** Botão magnético (clone A16): segue o cursor e volta com elástico. Só desktop. */
@Directive({ selector: '[appMagnetic]' })
export class MagneticDirective {
  readonly appMagnetic = input<number | string>(22);

  constructor() {
    const el = inject(ElementRef<HTMLElement>).nativeElement as HTMLElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => anim.later(() => {
      if (!anim.enabled || !anim.isDesktop || (Number(this.appMagnetic()) === 0 && this.appMagnetic() !== '')) return;
      const strength = Number(this.appMagnetic()) || 22;
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width - 0.5) * (strength / 16);
        const y = ((e.clientY - r.top) / r.height - 0.5) * (strength / 16);
        gsap.to(el, { x: `${x}em`, y: `${y}em`, duration: 1, ease: 'power4.out', overwrite: true });
      };
      const leave = () => gsap.to(el, { x: 0, y: 0, duration: 1.2, ease: 'elastic.out(1, 0.35)', overwrite: true });
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', leave);
      destroyRef.onDestroy(() => {
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerleave', leave);
        gsap.killTweensOf(el);
      });
    }));
  }
}
