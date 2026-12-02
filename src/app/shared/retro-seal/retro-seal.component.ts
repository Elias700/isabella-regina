import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject, input } from '@angular/core';
import { ScrollAnimationService, gsap } from '../../core/animations';

let uid = 0;

/**
 * Selo retrô circular com texto em volta, girando devagar e acelerando
 * conforme a velocidade/direção do scroll (port de initLogo do clone, A14).
 */
@Component({
  selector: 'app-retro-seal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `
    <div class="seal">
      <svg class="ring" viewBox="0 0 200 200">
        <defs>
          <path [attr.id]="pathId" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
        </defs>
        <text>
          <textPath [attr.href]="'#' + pathId" textLength="462">{{ text() }}</textPath>
        </text>
      </svg>
      <span class="center"><svg class="star" viewBox="0 0 24 24"><path d="M12 2c.4 0 .8.3.9.7l1.2 4.6a3 3 0 0 0 2.2 2.2l4.6 1.2a.9.9 0 0 1 0 1.8l-4.6 1.2a3 3 0 0 0-2.2 2.2l-1.2 4.6a.9.9 0 0 1-1.8 0l-1.2-4.6a3 3 0 0 0-2.2-2.2l-4.6-1.2a.9.9 0 0 1 0-1.8l4.6-1.2a3 3 0 0 0 2.2-2.2l1.2-4.6c.1-.4.5-.7.9-.7Z"/></svg></span>
    </div>
  `,
  styles: `
    :host { display: block; width: var(--seal-size, 132px); aspect-ratio: 1; }
    .seal {
      position: relative; width: 100%; height: 100%; border-radius: 50%;
      background: var(--seal-bg, var(--c-ouro)); color: var(--seal-fg, var(--c-chocolate));
      box-shadow: inset 0 0 0 6px var(--seal-bg, var(--c-ouro)), inset 0 0 0 7.5px currentColor;
    }
    .ring { position: absolute; inset: 0; width: 100%; height: 100%; will-change: transform; }
    text {
      font-family: var(--font-sans); font-size: 19px; font-weight: 700;
      letter-spacing: 0.08em; text-transform: uppercase; fill: currentColor;
    }
    .center { position: absolute; inset: 0; display: grid; place-items: center; }
    .star { width: 30%; height: 30%; fill: var(--seal-star, var(--c-cereja)); }
  `,
})
export class RetroSealComponent {
  readonly text = input('Unhas personalizadas para você · ');
  protected readonly pathId = `seal-path-${uid++}`;

  constructor() {
    const host = inject(ElementRef<HTMLElement>).nativeElement as HTMLElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => anim.later(() => {
      if (!anim.enabled) return;
      const ring = host.querySelector<SVGElement>('.ring');
      if (!ring) return;
      const state = { speed: 18 };
      let rotation = 0;
      let visible = true;
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      io.observe(host);
      const tick = (_t: number, dt: number) => {
        const v = anim.velocity;
        const target = anim.direction * (18 + Math.min(Math.abs(v) / 18, 160));
        state.speed += (target - state.speed) * 0.06;
        if (!visible) return;
        rotation += state.speed * (Math.min(dt, 64) / 1000);
        gsap.set(ring, { rotation, transformOrigin: '50% 50%' });
      };
      gsap.ticker.add(tick);
      destroyRef.onDestroy(() => {
        gsap.ticker.remove(tick);
        io.disconnect();
      });
    }));
  }
}
