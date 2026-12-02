import { ChangeDetectionStrategy, Component, ElementRef, viewChild } from '@angular/core';
import { CONTACT, SITE } from '../../core/data/site-content';
import { IconComponent } from '../icon/icon.component';

/**
 * Política de privacidade (modal).
 * TODO: texto-base, revisar com a cliente/assessoria antes do lançamento.
 */
@Component({
  selector: 'app-privacy-dialog',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <dialog #dialog class="pd" aria-labelledby="privacy-title" (click)="onBackdrop($event)">
      <div class="pd-inner">
        <button type="button" class="pd-close" (click)="close()" aria-label="Fechar política de privacidade">
          <app-icon name="close" [size]="22" />
        </button>
        <h2 id="privacy-title">Política de privacidade</h2>
        <p>
          Este site é a vitrine da {{ site.name }}. Ele não tem cadastro, não pede login e não guarda os seus dados
          em nenhum servidor.
        </p>
        <h3>Contato pelo WhatsApp, Instagram e e-mail</h3>
        <p>
          Quando você toca em um botão de WhatsApp, Instagram ou e-mail, você é levada para esses aplicativos e a
          conversa acontece lá, seguindo as políticas de privacidade de cada um. Usamos as informações que você nos
          enviar (como nome e telefone) somente para responder, agendar e atender você.
        </p>
        <h3>Mapa</h3>
        <p>O mapa só é carregado se você tocar em "Ver mapa". Ao carregar, o Google Maps pode usar cookies próprios.</p>
        <h3>Seus direitos (LGPD)</h3>
        <p>
          Você pode pedir a qualquer momento para ver, corrigir ou apagar seus dados de contato. É só falar com a gente
          pelo e-mail <a [href]="'mailto:' + contact.email">{{ contact.email }}</a> ou pelo WhatsApp
          {{ contact.whatsappDisplay }}.
        </p>
      </div>
    </dialog>
  `,
  styles: `
    .pd { width: min(680px, calc(100vw - 32px)); max-height: calc(100dvh - 48px); padding: 0; border: 0;
      border-radius: var(--radius-l); background: var(--c-creme); color: var(--c-chocolate); box-shadow: var(--shadow-soft); }
    .pd::backdrop { background: rgb(43 23 18 / 0.6); backdrop-filter: blur(4px); }
    .pd-inner { position: relative; padding: clamp(28px, 5vw, 48px); display: grid; gap: 12px; }
    h2 { font-family: var(--font-serif); font-variation-settings: var(--soft); font-weight: 400; font-size: 2rem; line-height: 1.1; padding-right: 48px; }
    h3 { font-size: 1.0625rem; margin-top: 8px; }
    p { color: var(--fg-soft); }
    .pd-close { position: absolute; top: 16px; right: 16px; width: 44px; height: 44px; display: grid; place-items: center;
      border: 0; border-radius: 50%; background: var(--c-rosa); cursor: pointer; }
  `,
})
export class PrivacyDialogComponent {
  protected readonly site = SITE;
  protected readonly contact = CONTACT;
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  open(): void {
    this.dialog().nativeElement.showModal();
  }

  close(): void {
    this.dialog().nativeElement.close();
  }

  protected onBackdrop(e: MouseEvent): void {
    if (e.target === this.dialog().nativeElement) this.close();
  }
}
