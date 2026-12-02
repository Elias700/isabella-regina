import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';
import { MOTION, ScrollAnimationService, ScrollTrigger, gsap } from './scroll-animation.service';

/**
 * "Pincelada de esmalte": o elemento é revelado por faixas arredondadas (como passadas de pincel)
 * que crescem da esquerda para a direita, via `clip-path: path()`. No fim, o clip-path é removido
 * (a imagem fica inteira). Se o host tiver `.gel-shine`, dispara o brilho ao terminar.
 */
@Directive({
  selector: '[appPolishStroke]',
  exportAs: 'polishStroke',
  host: { '[attr.data-polish]': 'polishTrigger()' },
})
export class PolishStrokeDirective {
  /** Número de passadas de pincel (1 para títulos, 3 para fotos) */
  readonly appPolishStroke = input<number | string>(3);
  readonly polishTrigger = input<'scroll' | 'load' | 'manual'>('scroll');
  readonly polishDelay = input(0);
  readonly polishDuration = input(0.75);

  private readonly el = inject(ElementRef<HTMLElement>).nativeElement as HTMLElement;
  private readonly anim = inject(ScrollAnimationService);
  private tl: gsap.core.Timeline | null = null;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (!this.anim.enabled) {
        this.el.style.clipPath = 'none';
        return;
      }
      const ctx = this.anim.context(() => {
        if (this.polishTrigger() === 'manual') return;
        this.build(this.polishDelay());
        if (this.polishTrigger() === 'load') this.tl!.play();
        else
          ScrollTrigger.create({
            trigger: this.el,
            start: MOTION.start,
            once: true,
            onEnter: () => this.tl?.play(),
          });
      }, this.el);
      destroyRef.onDestroy(() => {
        this.tl?.kill();
        ctx?.revert();
      });
    });
  }

  /** Reexecuta a pincelada (troca de imagem em Serviços). */
  play(): void {
    if (!this.anim.enabled || !gsap) return;
    this.tl?.kill();
    this.build(0);
    this.tl!.play();
  }

  private build(delay: number): void {
    const el = this.el;
    const n = Math.max(1, Number(this.appPolishStroke()) || 3);
    const bands = Array.from({ length: n }, () => ({ p: 0 }));
    const render = () => {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      if (!w || !h) return;
      const bh = h / n;
      const o = bh * 0.22;
      let d = '';
      bands.forEach((b, i) => {
        const y0 = i * bh - o;
        const y1 = (i + 1) * bh + o;
        const r = (y1 - y0) / 2;
        const xs = -r * 2;
        const xe = xs + b.p * (w + r * 4);
        if (xe - xs <= 0.5) return;
        const rr = Math.min(r, (xe - xs) / 2);
        // cápsula (traço de pincel com pontas redondas), leve inclinação a cada passada
        const tilt = (i % 2 ? -1 : 1) * bh * 0.06;
        d += `M${xs + rr},${y0 + tilt} L${xe - rr},${y0 - tilt} A${rr},${r} 0 0 1 ${xe - rr},${y1 - tilt} L${xs + rr},${y1 + tilt} A${rr},${r} 0 0 1 ${xs + rr},${y0 + tilt} Z `;
      });
      el.style.clipPath = d ? `path('${d.trim()}')` : 'inset(0 100% 0 0)';
    };
    render();
    const dur = this.polishDuration();
    this.tl = gsap.timeline({
      paused: true,
      delay,
      onUpdate: render,
      onComplete: () => {
        el.style.clipPath = 'none';
        if (el.classList.contains('gel-shine')) {
          el.classList.remove('is-shining');
          void el.offsetWidth;
          el.classList.add('is-shining');
        }
      },
    });
    bands.forEach((b, i) => this.tl!.to(b, { p: 1, duration: dur, ease: 'power2.inOut' }, i * dur * 0.45));
    this.anim.trackReveal(this.tl);
  }
}
