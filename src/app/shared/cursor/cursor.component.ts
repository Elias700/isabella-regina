import { ChangeDetectionStrategy, Component, DOCUMENT, DestroyRef, ElementRef, afterNextRender, inject, signal } from '@angular/core';
import { ScrollAnimationService, gsap } from '../../core/animations';

/** Cursor "Ver" que segue o mouse sobre elementos com [data-cursor]. Só desktop. */
@Component({
  selector: 'app-cursor',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `<div class="cursor" [class.is-on]="label()"><span>{{ label() }}</span></div>`,
  styles: `
    .cursor {
      position: fixed; left: 0; top: 0; z-index: var(--z-cursor);
      width: 92px; height: 92px; margin: -46px 0 0 -46px; border-radius: 50%;
      display: grid; place-items: center; pointer-events: none;
      background: var(--c-cereja); color: var(--c-creme);
      font-family: var(--font-serif); font-style: italic; font-size: 1.25rem;
      transform: scale(0); opacity: 0;
      transition: transform .45s var(--ease-back), opacity .3s;
    }
    .cursor.is-on { transform: scale(1); opacity: 1; }
  `,
})
export class CursorComponent {
  protected readonly label = signal('');

  constructor() {
    const host = inject(ElementRef<HTMLElement>).nativeElement as HTMLElement;
    const doc = inject(DOCUMENT);
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => anim.later(() => {
      if (!anim.enabled || !anim.isDesktop) return;
      const el = host.querySelector<HTMLElement>('.cursor')!;
      const x = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
      const y = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });
      const move = (e: PointerEvent) => {
        x(e.clientX);
        y(e.clientY);
        const t = (e.target as Element | null)?.closest?.('[data-cursor]');
        const next = t?.getAttribute('data-cursor') ?? '';
        if (next !== this.label()) this.label.set(next);
      };
      doc.addEventListener('pointermove', move, { passive: true });
      destroyRef.onDestroy(() => doc.removeEventListener('pointermove', move));
    }));
  }
}
