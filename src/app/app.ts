import { ChangeDetectionStrategy, Component, afterNextRender, inject } from '@angular/core';
import { SeoService } from './core/seo/seo.service';
import { ScrollAnimationService } from './core/animations';
import { HeaderComponent } from './shared/header/header.component';
import { MenuPanelComponent } from './shared/menu-panel/menu-panel.component';
import { FooterComponent } from './shared/footer/footer.component';
import { WhatsappFabComponent } from './shared/whatsapp-fab/whatsapp-fab.component';
import { IntroComponent } from './shared/intro/intro.component';
import { CursorComponent } from './shared/cursor/cursor.component';
import { HeroComponent } from './sections/hero/hero.component';
import { MarqueeComponent } from './sections/marquee/marquee.component';
import { ServicesComponent } from './sections/services/services.component';
import { PackagesComponent } from './sections/packages/packages.component';
import { PortfolioComponent } from './sections/portfolio/portfolio.component';
import { VideoComponent } from './sections/video/video.component';
import { SpaceComponent } from './sections/space/space.component';
import { AboutComponent } from './sections/about/about.component';
import { FaqComponent } from './sections/faq/faq.component';
import { FinalCtaComponent } from './sections/final-cta/final-cta.component';

@Component({
  selector: 'app-root',
  imports: [
    HeaderComponent,
    MenuPanelComponent,
    FooterComponent,
    WhatsappFabComponent,
    IntroComponent,
    CursorComponent,
    HeroComponent,
    MarqueeComponent,
    ServicesComponent,
    PackagesComponent,
    PortfolioComponent,
    VideoComponent,
    SpaceComponent,
    AboutComponent,
    FaqComponent,
    FinalCtaComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <app-intro />
    <app-header />
    <app-menu-panel />

    <main id="conteudo" tabindex="-1">
      <app-hero />
      <app-marquee />
      @defer (hydrate on idle) {
        <app-services />
      }
      @defer (hydrate on idle) {
        <app-packages />
      }
      @defer (hydrate on idle) {
        <app-portfolio />
      }
      @defer (hydrate on idle) {
        <app-video />
      }
      @defer (hydrate on idle) {
        <app-space />
      }
      @defer (hydrate on idle) {
        <app-about />
      }
      @defer (hydrate on idle) {
        <app-faq />
      }
      @defer (hydrate on idle) {
        <app-final-cta />
      }
    </main>

    @defer (hydrate on idle) {
      <app-footer />
    }
    <app-whatsapp-fab />
    <app-cursor />
  `,
  styles: `
    .skip-link {
      position: fixed; left: 12px; top: 12px; z-index: 200;
      padding: 12px 18px; border-radius: 999px;
      background: var(--c-chocolate); color: var(--c-creme); font-weight: 600; text-decoration: none;
      transform: translateY(-160%); transition: transform .3s var(--ease-out);
    }
    .skip-link:focus { transform: none; }
    main:focus { outline: none; }
  `,
})
export class App {
  constructor() {
    inject(SeoService).apply();
    const anim = inject(ScrollAnimationService);
    afterNextRender(() => anim.later(() => anim.init()));
  }
}
