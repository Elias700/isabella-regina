import { ChangeDetectionStrategy, Component, inject, viewChild } from '@angular/core';
import {
  CONTACT,
  NAV_LINKS,
  OPENING_HOURS,
  SITE,
  addressOneLine,
} from '../../core/data/site-content';
import { SERVICES } from '../../core/data/services';
import { ParallaxDirective, ScrollAnimationService } from '../../core/animations';
import { WhatsappService } from '../../core/contact/whatsapp.service';
import { IconComponent } from '../icon/icon.component';
import { PrivacyDialogComponent } from '../privacy-dialog/privacy-dialog.component';

@Component({
  selector: 'app-footer',
  imports: [IconComponent, PrivacyDialogComponent, ParallaxDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  private readonly anim = inject(ScrollAnimationService);
  protected readonly site = SITE;
  protected readonly contact = CONTACT;
  protected readonly links = NAV_LINKS;
  protected readonly hours = OPENING_HOURS;
  protected readonly address = addressOneLine();
  protected readonly hands = SERVICES.filter((s) => s.category === 'maos');
  protected readonly feet = SERVICES.filter((s) => s.category === 'pes');
  protected readonly waLink = inject(WhatsappService).link();
  protected readonly year = new Date().getFullYear();
  private readonly privacy = viewChild.required(PrivacyDialogComponent);

  protected go(event: Event, id: string): void {
    event.preventDefault();
    this.anim.scrollTo(id);
  }

  protected openPrivacy(): void {
    this.privacy().open();
  }
}
