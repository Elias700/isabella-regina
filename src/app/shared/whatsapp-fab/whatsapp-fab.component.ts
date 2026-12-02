import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { WhatsappService } from '../../core/contact/whatsapp.service';
import { MenuService } from '../../core/menu/menu.service';
import { ScrollAnimationService } from '../../core/animations';
import { IconComponent } from '../icon/icon.component';

/** Botão flutuante de WhatsApp: aparece depois do hero e some com o menu aberto. */
@Component({
  selector: 'app-whatsapp-fab',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a
      class="fab"
      [class.is-visible]="visible()"
      [href]="href"
      target="_blank"
      rel="noopener"
      aria-label="Conversar no WhatsApp (abre em nova aba)"
      data-cta="whatsapp-fab"
      [attr.tabindex]="visible() ? null : -1"
      [attr.aria-hidden]="visible() ? null : 'true'"
    >
      <app-icon name="whatsapp" [size]="30" />
    </a>
  `,
  styles: `
    .fab {
      position: fixed;
      right: calc(16px + env(safe-area-inset-right));
      bottom: calc(20px + env(safe-area-inset-bottom));
      z-index: var(--z-fab);
      display: grid;
      place-items: center;
      width: 56px;
      height: 56px;
      border-radius: 50%;
      background: var(--c-cereja);
      color: #fff;
      box-shadow: var(--shadow-fab);
      opacity: 0;
      visibility: hidden;
      transform: translateY(24px);
      transition: opacity 0.4s var(--ease-out), transform 0.5s var(--ease-out), visibility 0.4s, background-color 0.3s;
    }
    .fab.is-visible { opacity: 1; visibility: visible; transform: translateY(0); }
    .fab:hover { background: var(--c-cereja-escuro); }
    @media (min-width: 992px) {
      .fab { width: 60px; height: 60px; right: 28px; bottom: calc(28px + env(safe-area-inset-bottom)); }
    }
  `,
})
export class WhatsappFabComponent {
  private readonly menu = inject(MenuService);
  private readonly anim = inject(ScrollAnimationService);
  protected readonly href = inject(WhatsappService).link();

  protected readonly visible = computed(() => {
    if (this.menu.isOpen()) return false;
    const y = this.anim.scrollY();
    return this.anim.isBrowser && y > window.innerHeight * 0.85;
  });
}
