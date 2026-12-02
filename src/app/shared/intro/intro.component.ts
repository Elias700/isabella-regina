import { ChangeDetectionStrategy, Component, DOCUMENT, afterNextRender, inject } from '@angular/core';

/**
 * Intro (≤ 1s, 1× por sessão), 100% CSS para começar no primeiro paint (não espera o JS e não atrasa o LCP):
 * a logo aparece com o brilho de gel e uma pincelada cereja atravessa a tela revelando o hero.
 * Só aparece se o script inline do index.html marcou <html class="intro">
 * (primeira visita da sessão, sem prefers-reduced-motion).
 */
@Component({
  selector: 'app-intro',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `
    <div class="intro">
      <div class="logo gel-shine">
        <img src="/brand/logo-mark-192.webp" width="192" height="232" alt="" />
      </div>
      <span class="stroke"></span>
    </div>
  `,
  styles: `
    .intro {
      position: fixed; inset: 0; z-index: var(--z-intro);
      display: none; place-items: center;
      background: var(--c-chocolate);
      pointer-events: none;
      animation: intro-bg 0.01s linear 0.72s forwards, intro-out 0.01s linear 1.08s forwards;
    }
    :host-context(html.intro) .intro { display: grid; }
    .logo { width: 132px; border-radius: 12px; animation: logo-in 0.38s cubic-bezier(0.25, 1, 0.5, 1) both, logo-out 0.01s linear 0.72s forwards; }
    .logo img { width: 100%; height: auto; }
    .logo.gel-shine::after { animation: gel-shine 0.6s cubic-bezier(0.75, 0, 0.25, 1) 0.12s both; }
    .stroke {
      position: absolute; left: -10%; top: 50%; width: 120%; height: 38vh;
      border-radius: 999px; background: var(--c-cereja);
      transform: translate(-115%, -50%) rotate(-6deg);
      animation: stroke-in 0.3s cubic-bezier(0.5, 0, 0.75, 0) 0.42s forwards, stroke-out 0.34s cubic-bezier(0.25, 1, 0.5, 1) 0.74s forwards;
    }
    @keyframes logo-in { from { opacity: 0; transform: scale(0.9); } }
    @keyframes logo-out { to { opacity: 0; } }
    @keyframes intro-bg { to { background: transparent; } }
    @keyframes intro-out { to { visibility: hidden; } }
    @keyframes stroke-in { to { transform: translate(0, -50%) rotate(-6deg); } }
    @keyframes stroke-out { from { transform: translate(0, -50%) rotate(-6deg); } to { transform: translate(115%, -50%) rotate(-6deg); } }
  `,
})
export class IntroComponent {
  constructor() {
    const doc = inject(DOCUMENT);
    // Limpa a classe depois da animação (o CSS já esconde a intro sozinho em 1.1s)
    afterNextRender(() => setTimeout(() => doc.documentElement.classList.remove('intro'), 3000));
  }
}
