import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { WhatsappContext, WhatsappService } from '../../core/contact/whatsapp.service';
import { IconComponent } from '../icon/icon.component';
import { MagneticDirective } from '../../core/animations';

/** Botão de WhatsApp com ícone SVG nítido. O link sempre vem do WhatsappService. */
@Component({
  selector: 'app-whatsapp-button',
  imports: [IconComponent, MagneticDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a
      class="btn"
      [class.btn--lg]="size() === 'lg'"
      [class.btn--ghost]="variant() === 'ghost'"
      [class.btn--sm]="size() === 'sm'"
      [href]="href()"
      target="_blank"
      rel="noopener"
      [attr.aria-label]="ariaLabel()"
      [attr.data-cta]="'whatsapp-' + cta()"
      [appMagnetic]="magnetic() ? 18 : 0"
    >
      <app-icon name="whatsapp" [size]="size() === 'sm' ? 20 : 22" />
      <span>{{ label() }}</span>
    </a>
  `,
  styles: `
    :host { display: inline-flex; }
    .btn--sm { min-height: 44px; padding: 0 1.15em; font-size: 0.9375rem; }
  `,
})
export class WhatsappButtonComponent {
  private readonly wa = inject(WhatsappService);

  readonly context = input<WhatsappContext>({ kind: 'default' });
  readonly label = input('Agendar pelo WhatsApp');
  /** Local do botão, para o data-cta (ex.: 'hero', 'header') */
  readonly cta = input.required<string>();
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  readonly variant = input<'solid' | 'ghost'>('solid');
  readonly magnetic = input(false);

  protected readonly href = computed(() => this.wa.link(this.context()));
  protected readonly ariaLabel = computed(() => `${this.label()} (abre o WhatsApp em nova aba)`);
}
