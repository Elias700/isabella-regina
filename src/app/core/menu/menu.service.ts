import { DOCUMENT, Injectable, effect, inject, signal } from '@angular/core';
import { ScrollAnimationService } from '../animations/scroll-animation.service';

/** Estado único do menu mobile. */
@Injectable({ providedIn: 'root' })
export class MenuService {
  private readonly doc = inject(DOCUMENT);
  private readonly scroll = inject(ScrollAnimationService);

  readonly isOpen = signal(false);

  constructor() {
    effect(() => {
      const open = this.isOpen();
      this.doc.documentElement.classList.toggle('menu-open', open);
      if (open) this.scroll.stop();
      else this.scroll.start();
    });
  }

  open(): void {
    this.isOpen.set(true);
  }

  close(): void {
    this.isOpen.set(false);
  }

  toggle(): void {
    this.isOpen.update((v) => !v);
  }
}
