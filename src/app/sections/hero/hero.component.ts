import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ParallaxDirective, ScrollAnimationService } from '../../core/animations';
import { portfolioById } from '../../core/data/portfolio';
import { WhatsappButtonComponent } from '../../shared/whatsapp-button/whatsapp-button.component';
import { RetroSealComponent } from '../../shared/retro-seal/retro-seal.component';

@Component({
  selector: 'app-hero',
  imports: [WhatsappButtonComponent, RetroSealComponent, ParallaxDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  private readonly anim = inject(ScrollAnimationService);
  protected readonly main = portfolioById('3');
  protected readonly small = portfolioById('1');

  protected goWorks(event: Event): void {
    event.preventDefault();
    this.anim.scrollTo('trabalhos');
  }
}
