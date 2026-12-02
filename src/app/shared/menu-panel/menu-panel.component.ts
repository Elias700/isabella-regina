import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  ElementRef,
  afterNextRender,
  effect,
  inject,
  viewChild,
} from '@angular/core';
import { CONTACT, NAV_LINKS, addressOneLine } from '../../core/data/site-content';
import { MenuService } from '../../core/menu/menu.service';
import { ScrollAnimationService } from '../../core/animations';
import { WhatsappButtonComponent } from '../whatsapp-button/whatsapp-button.component';
import { IconComponent } from '../icon/icon.component';

/**
 * Painel do menu mobile. Fica no nível raiz do app (fora do <header>), fixed + inset 0.
 * Fecha com Esc, clique num link, clique fora do conteúdo e ao virar desktop. Foco preso.
 */
@Component({
  selector: 'app-menu-panel',
  imports: [WhatsappButtonComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './menu-panel.component.html',
  styleUrl: './menu-panel.component.scss',
})
export class MenuPanelComponent {
  protected readonly menu = inject(MenuService);
  private readonly anim = inject(ScrollAnimationService);
  private readonly doc = inject(DOCUMENT);
  protected readonly links = NAV_LINKS;
  protected readonly contact = CONTACT;
  protected readonly address = addressOneLine();

  private readonly panel = viewChild.required<ElementRef<HTMLElement>>('panel');
  private wasOpen = false;

  constructor() {
    const destroyRef = inject(DestroyRef);

    effect(() => {
      const open = this.menu.isOpen();
      if (!this.anim.isBrowser) return;
      if (open) {
        this.wasOpen = true;
        setTimeout(() => this.focusables()[1]?.focus(), 60);
      } else if (this.wasOpen) {
        this.wasOpen = false;
        this.toggleButton()?.focus({ preventScroll: true });
      }
    });

    afterNextRender(() => {
      const onKey = (e: KeyboardEvent) => {
        if (!this.menu.isOpen()) return;
        if (e.key === 'Escape') {
          e.preventDefault();
          this.menu.close();
          return;
        }
        if (e.key === 'Tab') this.trapFocus(e);
      };
      const mq = matchMedia('(min-width: 992px)');
      const onMq = () => mq.matches && this.menu.close();
      this.doc.addEventListener('keydown', onKey);
      mq.addEventListener('change', onMq);
      destroyRef.onDestroy(() => {
        this.doc.removeEventListener('keydown', onKey);
        mq.removeEventListener('change', onMq);
      });
    });
  }

  protected go(event: Event, id: string): void {
    event.preventDefault();
    this.menu.close();
    // espera o desbloqueio da rolagem antes de rolar
    setTimeout(() => this.anim.scrollTo(id), 30);
  }

  /** Clique fora do conteúdo (no fundo do painel) fecha. */
  protected onBackdrop(event: MouseEvent): void {
    if (event.target === this.panel().nativeElement) this.menu.close();
  }

  private toggleButton(): HTMLElement | null {
    return this.doc.getElementById('menu-toggle');
  }

  private focusables(): HTMLElement[] {
    const inPanel = Array.from(
      this.panel().nativeElement.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
    );
    const btn = this.toggleButton();
    return btn ? [btn, ...inPanel] : inPanel;
  }

  private trapFocus(e: KeyboardEvent): void {
    const items = this.focusables();
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    const active = this.doc.activeElement as HTMLElement | null;
    if (e.shiftKey && (active === first || !items.includes(active!))) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && (active === last || !items.includes(active!))) {
      e.preventDefault();
      first.focus();
    }
  }
}
