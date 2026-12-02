import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { PortfolioItem } from '../../core/data/portfolio';
import { IconComponent } from '../icon/icon.component';
import { ScrollAnimationService } from '../../core/animations';

/**
 * Lightbox acessível com <dialog> nativo (foco preso, Esc e aria-modal pelo navegador).
 * Setas do teclado navegam; swipe no celular.
 */
@Component({
  selector: 'app-lightbox',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './lightbox.component.html',
  styleUrl: './lightbox.component.scss',
})
export class LightboxComponent {
  readonly items = input.required<PortfolioItem[]>();
  readonly closed = output<void>();

  private readonly anim = inject(ScrollAnimationService);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  protected readonly index = signal(0);
  protected readonly current = computed(() => this.items()[this.index()]);
  protected readonly direction = signal<1 | -1>(1);
  protected readonly isOpen = signal(false);
  private touchX = 0;

  open(i: number): void {
    this.index.set(i);
    this.isOpen.set(true);
    const d = this.dialog().nativeElement;
    if (!d.open) d.showModal();
    this.anim.stop();
  }

  close(): void {
    this.dialog().nativeElement.close();
  }

  protected onClose(): void {
    this.isOpen.set(false);
    this.anim.start();
    this.closed.emit();
  }

  protected next(): void {
    this.direction.set(1);
    this.index.update((i) => (i + 1) % this.items().length);
  }

  protected prev(): void {
    this.direction.set(-1);
    this.index.update((i) => (i - 1 + this.items().length) % this.items().length);
  }

  protected onKey(e: KeyboardEvent): void {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      this.next();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      this.prev();
    }
  }

  protected onBackdrop(e: MouseEvent): void {
    if (e.target === this.dialog().nativeElement) this.close();
  }

  protected onTouchStart(e: TouchEvent): void {
    this.touchX = e.changedTouches[0].clientX;
  }

  protected onTouchEnd(e: TouchEvent): void {
    const dx = e.changedTouches[0].clientX - this.touchX;
    if (Math.abs(dx) > 50) (dx < 0 ? this.next() : this.prev());
  }
}
