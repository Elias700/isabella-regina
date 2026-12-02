import { Injectable } from '@angular/core';
import { CONTACT, WHATSAPP_MESSAGES } from '../data/site-content';

export type WhatsappContext =
  | { kind: 'default' }
  | { kind: 'service'; name: string }
  | { kind: 'package'; name: string }
  | { kind: 'portfolio' };

/** Único lugar que monta links do WhatsApp. */
@Injectable({ providedIn: 'root' })
export class WhatsappService {
  message(ctx: WhatsappContext = { kind: 'default' }): string {
    switch (ctx.kind) {
      case 'service':
        return WHATSAPP_MESSAGES.service.replace('{servico}', ctx.name);
      case 'package':
        return WHATSAPP_MESSAGES.package.replace('{pacote}', ctx.name);
      case 'portfolio':
        return WHATSAPP_MESSAGES.portfolio;
      default:
        return WHATSAPP_MESSAGES.default;
    }
  }

  link(ctx: WhatsappContext = { kind: 'default' }): string {
    return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(this.message(ctx))}`;
  }

  /** Mensagem livre (formulário). */
  linkWithText(text: string): string {
    return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
  }
}
