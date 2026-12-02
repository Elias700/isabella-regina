import { DOCUMENT, Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import type Lenis from 'lenis';

/*
 * GSAP, ScrollTrigger, SplitText, CustomEase e Lenis são carregados sob demanda (import dinâmico)
 * depois do evento load, fora do bundle inicial. Estas variáveis são "live bindings": as diretivas
 * importam e usam normalmente, sempre dentro de `context()`/`later()`, que só rodam após o carregamento.
 */
export let gsap: typeof import('gsap').gsap;
export let ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger;
export let SplitText: typeof import('gsap/SplitText').SplitText;
let LenisCtor: typeof import('lenis').default;
let libPromise: Promise<void> | null = null;

function loadLibs(): Promise<void> {
  return (libPromise ??= Promise.all([
    import('gsap'),
    import('gsap/ScrollTrigger'),
    import('gsap/SplitText'),
    import('gsap/CustomEase'),
    import('lenis'),
  ]).then(([g, st, sp, ce, le]) => {
    gsap = g.gsap;
    ScrollTrigger = st.ScrollTrigger;
    SplitText = sp.SplitText;
    LenisCtor = le.default;
    gsap.registerPlugin(ScrollTrigger, SplitText, ce.CustomEase);
    ce.CustomEase.create('out', '0.25,1,0.5,1');
    ce.CustomEase.create('inOut', '0.75,0,0.25,1');
    ce.CustomEase.create('in', '0.5,0,0.75,0');
  }));
}

/** Ritmo herdado do clone, acelerado (AGENTS.md: entradas de 0.5–0.9s). */
export const MOTION = {
  durS: 0.35,
  durM: 0.6,
  durL: 0.8,
  stagger: 0.06,
  start: 'top 85%',
  desktopQuery: '(min-width: 992px) and (hover: hover) and (pointer: fine)',
} as const;

/**
 * Inicializa GSAP + ScrollTrigger + SplitText + CustomEase e o Lenis (só desktop),
 * e oferece contextos com limpeza automática para as diretivas.
 */
@Injectable({ providedIn: 'root' })
export class ScrollAnimationService {
  private readonly doc = inject(DOCUMENT);
  readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  private initialized = false;
  private lenis: Lenis | null = null;
  private readonly pendingReveals = new Set<gsap.core.Animation>();
  private resizeTimer: ReturnType<typeof setTimeout> | undefined;
  private refreshTimer: ReturnType<typeof setTimeout> | undefined;

  /** Velocidade de rolagem atual (px/s), usada pelo marquee e pelo selo. */
  velocity = 0;
  /** Direção do último scroll: 1 = descendo, -1 = subindo. */
  direction: 1 | -1 = 1;
  readonly scrollY = signal(0);

  constructor() {
    if (!this.isBrowser) return;
    // scrollY nativo e leve (header e botão flutuante), independente do GSAP
    const win = this.doc.defaultView!;
    let raf = 0;
    win.addEventListener(
      'scroll',
      () => {
        if (raf) return;
        raf = win.requestAnimationFrame(() => {
          raf = 0;
          this.scrollY.set(win.scrollY);
        });
      },
      { passive: true },
    );
  }

  get reducedMotion(): boolean {
    return this.isBrowser && matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  get isDesktop(): boolean {
    return this.isBrowser && matchMedia(MOTION.desktopQuery).matches;
  }

  /** Animações ligadas? (browser, sem reduced-motion) */
  get enabled(): boolean {
    return this.isBrowser && !this.reducedMotion;
  }

  init(): void {
    if (!this.isBrowser || this.initialized || !gsap) return;
    this.initialized = true;

    gsap.defaults({ ease: 'out', duration: MOTION.durL });
    ScrollTrigger.config({ ignoreMobileResize: true });

    const win = this.doc.defaultView!;

    if (this.isDesktop && !this.reducedMotion) {
      this.lenis = new LenisCtor({
        duration: 1,
        smoothWheel: true,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
      this.lenis.on('scroll', (l: Lenis) => {
        this.velocity = l.velocity * 60;
        if (l.direction) this.direction = l.direction > 0 ? 1 : -1;
        ScrollTrigger.update();
      });
      gsap.ticker.add((time) => this.lenis?.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    // Velocidade/direção também sem Lenis (celular)
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        if (!this.lenis) {
          this.velocity = self.getVelocity();
          this.direction = self.direction > 0 ? 1 : -1;
        }
      },
    });

    win.addEventListener('resize', () => {
      clearTimeout(this.resizeTimer);
      this.resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 120);
    });
    this.doc.fonts?.ready.then(() => ScrollTrigger.refresh());
    win.addEventListener('load', () => ScrollTrigger.refresh());

    // Impressão / prints: tudo visível
    win.addEventListener('beforeprint', () => this.revealAll());

    (win as unknown as { __animReady?: boolean }).__animReady = true;
  }

  /**
   * Cria um gsap.context com escopo no elemento, adiado para um momento ocioso (requestIdleCallback),
   * em tarefas pequenas, para não competir com o primeiro paint/hidratação (LCP, TBT).
   * Retorna um handle com `revert()` que funciona mesmo se o contexto ainda não foi criado.
   */
  context(fn: (ctx: gsap.Context) => void, scope: Element): { revert: () => void } | null {
    if (!this.isBrowser) return null;
    let ctx: gsap.Context | null = null;
    let cancelled = false;
    this.later(() => {
      if (cancelled) return;
      this.init();
      ctx = gsap.context(fn, scope);
    });
    return {
      revert: () => {
        cancelled = true;
        ctx?.revert();
      },
    };
  }

  private readonly queue: (() => void)[] = [];
  private draining = false;
  private loaded = false;

  /** Executa `fn` depois do load, em fatias ociosas (uma tarefa curta por vez). */
  later(fn: () => void): void {
    if (!this.isBrowser) return;
    this.queue.push(fn);
    this.drain();
  }

  private drain(): void {
    if (this.draining) return;
    const win = this.doc.defaultView!;
    if (!this.loaded) {
      if (this.doc.readyState === 'complete') this.loaded = true;
      else {
        this.draining = true;
        win.addEventListener('load', () => { this.loaded = true; this.draining = false; this.drain(); }, { once: true });
        return;
      }
    }
    if (!gsap) {
      this.draining = true;
      loadLibs().then(() => {
        this.draining = false;
        this.init();
        this.drain();
      });
      return;
    }
    this.draining = true;
    const ric: (cb: (d: { timeRemaining(): number }) => void) => void =
      'requestIdleCallback' in win
        ? (cb) => (win as Window).requestIdleCallback(cb, { timeout: 1200 })
        : (cb) => setTimeout(() => cb({ timeRemaining: () => 8 }), 16);
    const step = (deadline: { timeRemaining(): number }) => {
      let n = 0;
      while (this.queue.length && (n === 0 || deadline.timeRemaining() > 6)) {
        this.queue.shift()!();
        n++;
      }
      if (this.queue.length) ric(step);
      else {
        this.draining = false;
        clearTimeout(this.refreshTimer);
        this.refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 250);
      }
    };
    ric(step);
  }

  /** Registra uma animação de entrada (pausada até o gatilho) para poder forçá-la no print. */
  trackReveal(anim: gsap.core.Animation): void {
    this.pendingReveals.add(anim);
    anim.eventCallback('onComplete', () => this.pendingReveals.delete(anim));
  }

  revealAll(): void {
    if (!gsap) return;
    this.pendingReveals.forEach((a) => a.progress(1));
    this.pendingReveals.clear();
    ScrollTrigger.getAll().forEach((st) => st.animation?.progress(1));
  }

  scrollTo(target: string | HTMLElement, focus = true): void {
    if (!this.isBrowser) return;
    const el = typeof target === 'string' ? this.doc.getElementById(target) : target;
    if (!el) return;
    const headerOffset = -(parseFloat(getComputedStyle(this.doc.documentElement).getPropertyValue('--header-h')) || 72) - 8;
    const afterScroll = () => {
      if (!focus) return;
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
      el.focus({ preventScroll: true });
    };
    if (this.lenis) {
      this.lenis.scrollTo(el, { offset: headerOffset, duration: 1.1, onComplete: afterScroll });
    } else {
      const y = el.getBoundingClientRect().top + this.doc.defaultView!.scrollY + headerOffset;
      this.doc.defaultView!.scrollTo({ top: y, behavior: this.reducedMotion ? 'auto' : 'smooth' });
      setTimeout(afterScroll, this.reducedMotion ? 0 : 600);
    }
  }

  stop(): void {
    this.lenis?.stop();
  }

  start(): void {
    this.lenis?.start();
  }

  refresh(): void {
    if (this.initialized) ScrollTrigger.refresh();
  }
}
