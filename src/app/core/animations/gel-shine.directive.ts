import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';
import { ScrollAnimationService, ScrollTrigger } from './scroll-animation.service';

/**
 * "Brilho de gel": reflexo diagonal que atravessa o elemento 1× ao entrar na tela e no hover (CSS).
 * Nunca em loop. Com `gelShine="none"`, só no hover (ex.: quando a pincelada já dispara o brilho).
 */
@Directive({
  selector: '[appGelShine]',
  host: { class: 'gel-shine' },
})
export class GelShineDirective {
  readonly appGelShine = input<'enter' | 'none' | ''>('enter');
  readonly gelDelay = input(0.15);

  constructor() {
    const el = inject(ElementRef<HTMLElement>).nativeElement as HTMLElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (!anim.enabled || this.appGelShine() === 'none') return;
      const ctx = anim.context(() => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 75%',
          once: true,
          onEnter: () => setTimeout(() => el.classList.add('is-shining'), this.gelDelay() * 1000),
        });
      }, el);
      el.addEventListener('animationend', () => el.classList.remove('is-shining'));
      destroyRef.onDestroy(() => ctx?.revert());
    });
  }
}
