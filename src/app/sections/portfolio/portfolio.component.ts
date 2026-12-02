import { ChangeDetectionStrategy, Component, viewChild } from '@angular/core';
import {
  GelShineDirective,
  PolishStrokeDirective,
  RevealDirective,
  SplitTextDirective,
  TiltDirective,
} from '../../core/animations';
import { PORTFOLIO, portfolioById } from '../../core/data/portfolio';
import { CONTACT } from '../../core/data/site-content';
import { LightboxComponent } from '../../shared/lightbox/lightbox.component';
import { WhatsappButtonComponent } from '../../shared/whatsapp-button/whatsapp-button.component';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-portfolio',
  imports: [
    LightboxComponent,
    WhatsappButtonComponent,
    IconComponent,
    PolishStrokeDirective,
    GelShineDirective,
    TiltDirective,
    RevealDirective,
    SplitTextDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.scss',
})
export class PortfolioComponent {
  protected readonly contact = CONTACT;
  /** Ordem editorial do grid: nail art em destaque */
  protected readonly items = ['4', '1', '2', '3'].map(portfolioById);
  protected readonly all = PORTFOLIO;
  private readonly lightbox = viewChild.required(LightboxComponent);

  protected open(id: string): void {
    this.lightbox().open(this.items.findIndex((p) => p.id === id));
  }
}
