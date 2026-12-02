import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  GelShineDirective,
  ParallaxDirective,
  PolishStrokeDirective,
  RevealDirective,
  SplitTextDirective,
  SwatchDropDirective,
  TextHighlightDirective,
} from '../../core/animations';
import { ADDRESS, OPENING_HOURS, SCHEDULE_NOTE, addressQuery } from '../../core/data/site-content';
import { ISABELLA_PHOTOS } from '../../core/data/portfolio';
import { WhatsappButtonComponent } from '../../shared/whatsapp-button/whatsapp-button.component';
import { IconComponent } from '../../shared/icon/icon.component';
import { RetroSealComponent } from '../../shared/retro-seal/retro-seal.component';
import { SafeUrlPipe } from '../../core/safe-url.pipe';

@Component({
  selector: 'app-space',
  imports: [
    WhatsappButtonComponent,
    IconComponent,
    RetroSealComponent,
    GelShineDirective,
    ParallaxDirective,
    PolishStrokeDirective,
    RevealDirective,
    SplitTextDirective,
    SwatchDropDirective,
    TextHighlightDirective,
    SafeUrlPipe,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './space.component.html',
  styleUrl: './space.component.scss',
})
export class SpaceComponent {
  protected readonly address = ADDRESS;
  protected readonly hours = OPENING_HOURS;
  protected readonly scheduleNote = SCHEDULE_NOTE;
  protected readonly photo = ISABELLA_PHOTOS.space;

  private readonly q = encodeURIComponent(addressQuery());
  protected readonly mapsUrl = `https://www.google.com/maps/search/?api=1&query=${this.q}`;
  protected readonly wazeUrl = `https://waze.com/ul?q=${this.q}&navigate=yes`;
  protected readonly embedUrl = `https://www.google.com/maps?q=${this.q}&output=embed`;
  protected readonly showMap = signal(false);
}
