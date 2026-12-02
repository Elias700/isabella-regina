import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ImageMaskDirective, RevealDirective, SplitTextDirective, SwatchDropDirective } from '../../core/animations';
import { VIDEO_META } from '../../core/seo/json-ld';
import { SmartVideoComponent } from '../../shared/smart-video/smart-video.component';
import { WhatsappButtonComponent } from '../../shared/whatsapp-button/whatsapp-button.component';
import { RetroSealComponent } from '../../shared/retro-seal/retro-seal.component';

@Component({
  selector: 'app-video',
  imports: [SmartVideoComponent, WhatsappButtonComponent, RetroSealComponent, ImageMaskDirective, RevealDirective, SplitTextDirective, SwatchDropDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section video" data-theme="dark" aria-labelledby="video-title">
      <div class="container grid">
        <div class="media-wrap">
          <div class="media" appImageMask="999px 999px 40px 40px">
            <app-smart-video
              src="/video.mp4"
              poster="/video/poster-360.webp"
              posterLarge="/video/poster-720.webp"
              [width]="meta.width"
              [height]="meta.height"
              [hasAudio]="true"
              label="Vídeo: luva rosa escrevendo 'Venha fazer suas unhas comigo!' sobre uma mesa com alicate e espátula"
            />
          </div>
          <app-retro-seal class="seal" text="Isabella Regina Nails · Apucarana · " />
        </div>

        <div class="copy">
          <h2 id="video-title" class="section-title" appSplitText="chars">Cada detalhe <em>pensado para você.</em></h2>
          <p class="lead" appSplitText="lines">
            Do formato à cor, da cutícula ao brilho final: suas unhas do jeitinho que você sonhou.
          </p>
          <div class="dots" appSwatchDrop aria-hidden="true">
            <span class="swatch" style="--sw-c: var(--c-cereja)"></span>
            <span class="swatch" style="--sw-c: var(--c-rosa)"></span>
            <span class="swatch" style="--sw-c: var(--c-ouro)"></span>
            <span class="swatch" style="--sw-c: var(--c-rosa-pop)"></span>
            <span class="swatch" style="--sw-c: var(--c-creme)"></span>
          </div>
          <div appReveal="up">
            <app-whatsapp-button cta="video" size="lg" [magnetic]="true" />
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrl: './video.component.scss',
})
export class VideoComponent {
  protected readonly meta = VIDEO_META;
}
