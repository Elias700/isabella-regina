import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective, SplitTextDirective, SwatchDropDirective } from '../../core/animations';
import { CONTACT } from '../../core/data/site-content';
import { WhatsappButtonComponent } from '../../shared/whatsapp-button/whatsapp-button.component';
import { IconComponent } from '../../shared/icon/icon.component';

const DOTS = [
  { x: 6, y: 18, s: 54, c: 'var(--c-rosa)' },
  { x: 16, y: 72, s: 28, c: 'var(--c-ouro)' },
  { x: 28, y: 10, s: 18, c: 'var(--c-creme)' },
  { x: 84, y: 14, s: 40, c: 'var(--c-ouro)' },
  { x: 92, y: 58, s: 64, c: 'var(--c-rosa-pop)' },
  { x: 74, y: 84, s: 24, c: 'var(--c-creme)' },
  { x: 48, y: 90, s: 34, c: 'var(--c-chocolate)' },
  { x: 62, y: 6, s: 14, c: 'var(--c-rosa)' },
  { x: 4, y: 48, s: 20, c: 'var(--c-chocolate)' },
];

@Component({
  selector: 'app-final-cta',
  imports: [WhatsappButtonComponent, IconComponent, RevealDirective, SplitTextDirective, SwatchDropDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section final" data-theme="cherry" aria-labelledby="final-title">
      <div class="dots" appSwatchDrop [swatchFall]="true" aria-hidden="true">
        @for (d of dots; track $index) {
          <span class="swatch" [style.left.%]="d.x" [style.top.%]="d.y" [style.--sw.px]="d.s" [style.--sw-c]="d.c"></span>
        }
      </div>
      <div class="container inner">
        <h2 id="final-title" class="title" appSplitText="chars">Vem se cuidar <em>com a gente!</em></h2>
        <div class="ctas" appReveal="up" revealChildren=":scope > *">
          <app-whatsapp-button cta="final" size="lg" [magnetic]="true" />
          <a
            class="link-u"
            [href]="contact.instagram"
            target="_blank"
            rel="noopener"
            data-cta="instagram-final"
            aria-label="Seguir {{ contact.instagramHandle }} no Instagram (abre em nova aba)"
          >
            <app-icon name="instagram" [size]="20" />
            {{ contact.instagramHandle }}
          </a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .final { overflow: hidden; text-align: center; padding-block: clamp(6rem, 4rem + 9vw, 13rem); }
    .dots { position: absolute; inset: 0; pointer-events: none; }
    .dots .swatch { position: absolute; }
    .inner { position: relative; display: grid; justify-items: center; gap: var(--space-xl); }
    .title {
      font-family: var(--font-serif); font-variation-settings: var(--soft-wonk); font-weight: 400;
      font-size: var(--fs-giant); line-height: 0.88; letter-spacing: -0.045em; max-width: 9ch; text-wrap: balance;
      perspective: 600px;
    }
    .title em { font-style: italic; color: var(--c-rosa); }
    .ctas { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: var(--space-s) var(--space-l); }
  `,
})
export class FinalCtaComponent {
  protected readonly contact = CONTACT;
  protected readonly dots = DOTS;
}
