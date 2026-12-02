import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';
import { ScrollAnimationService, gsap } from './scroll-animation.service';

/**
 * Marquee infinito (clone A20 + velocidade do selo A14): o host contém um `.marquee-track`
 * com o conteúdo duplicado. A velocidade acelera com o scroll e a direção segue o scroll.
 * Pausa no hover. Com reduced-motion fica parado.
 */
@Directive({ selector: '[appMarquee]' })
export class MarqueeDirective {
  /** Velocidade base em % da metade do track por segundo */
  readonly appMarquee = input<number | string>(3);
  readonly marqueeReverse = input(false);

  constructor() {
    const host = inject(ElementRef<HTMLElement>).nativeElement as HTMLElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => anim.later(() => {
      if (!anim.enabled) return;
      const track = host.querySelector<HTMLElement>('.marquee-track');
      if (!track) return;
      const base = (Number(this.appMarquee()) || 3) * (this.marqueeReverse() ? -1 : 1);
      let x = 0;
      let speedMul = 1;
      let hovering = false;
      let visible = true;
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      io.observe(host);
      const tick = (_t: number, deltaMs: number) => {
        if (!visible) return;
        const dt = Math.min(deltaMs, 64) / 1000;
        const boost = 1 + Math.min(Math.abs(anim.velocity) / 350, 5);
        const target = hovering ? 0 : boost * anim.direction;
        speedMul += (target - speedMul) * 0.08;
        x -= base * speedMul * dt;
        x = gsap.utils.wrap(-50, 0, x);
        gsap.set(track, { xPercent: x, force3D: true });
      };
      gsap.ticker.add(tick);
      const enter = () => (hovering = true);
      const leave = () => (hovering = false);
      host.addEventListener('pointerenter', enter);
      host.addEventListener('pointerleave', leave);
      destroyRef.onDestroy(() => {
        gsap.ticker.remove(tick);
        io.disconnect();
        host.removeEventListener('pointerenter', enter);
        host.removeEventListener('pointerleave', leave);
      });
    }));
  }
}
