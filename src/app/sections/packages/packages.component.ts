import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  GelShineDirective,
  RevealDirective,
  SplitTextDirective,
  SwatchDropDirective,
  TiltDirective,
} from '../../core/animations';
import { PACKAGES } from '../../core/data/packages';
import { WhatsappButtonComponent } from '../../shared/whatsapp-button/whatsapp-button.component';

@Component({
  selector: 'app-packages',
  imports: [WhatsappButtonComponent, GelShineDirective, RevealDirective, SplitTextDirective, SwatchDropDirective, TiltDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="pacotes" class="section packages" data-theme="rose" aria-labelledby="pacotes-title">
      <div class="container">
        <h2 id="pacotes-title" class="section-title" appSplitText="chars">Pacotes <em>mensais</em></h2>
        <p class="lead" appSplitText="lines">Seu cuidado garantido o mês inteiro, num ritmo que combina com você.</p>

        <div class="cards" appReveal="up" revealChildren=".card-wrap" [revealStagger]="0.15">
          @for (p of packages; track p.id; let i = $index) {
            <div class="card-wrap">
              @if (p.badge) {
                <span class="badge">{{ p.badge }}</span>
              }
              <article class="card" [class.card--gel]="p.id === 'gel'" appTilt="5" appGelShine [attr.aria-labelledby]="'pkg-' + p.id">
                <span class="card-num" aria-hidden="true">0{{ i + 1 }}</span>
                <h3 class="card-name" [id]="'pkg-' + p.id">{{ p.name }}</h3>
                <ul class="items" role="list" appSwatchDrop>
                  @for (it of p.items; track it; let j = $index) {
                    <li>
                      <span class="swatch" [style.--sw-c]="swatchColor(p.id, j)"></span>
                      {{ it }}
                    </li>
                  }
                </ul>
                <p class="freq">{{ p.frequency }}</p>
                @if (p.price) {
                  <p class="price">{{ p.price }}</p>
                }
                <app-whatsapp-button
                  label="Quero esse pacote"
                  [cta]="'pacote-' + p.id"
                  [context]="{ kind: 'package', name: p.name }"
                  [magnetic]="true"
                />
              </article>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styleUrl: './packages.component.scss',
})
export class PackagesComponent {
  protected readonly packages = PACKAGES;
  protected swatchColor(id: string, j: number): string {
    return id === 'gel' ? (j ? 'var(--c-rosa-pop)' : 'var(--c-ouro)') : j ? 'var(--c-rosa-pop)' : 'var(--c-cereja)';
  }
}
