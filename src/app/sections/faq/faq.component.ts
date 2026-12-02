import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RevealDirective, SplitTextDirective } from '../../core/animations';
import { FAQ } from '../../core/data/faq';
import { IconComponent } from '../../shared/icon/icon.component';

/** Acordeão acessível: respostas sempre no HTML (para SEO e sem JS). */
@Component({
  selector: 'app-faq',
  imports: [IconComponent, RevealDirective, SplitTextDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="duvidas" class="section faq" aria-labelledby="faq-title">
      <div class="container grid">
        <h2 id="faq-title" class="section-title" appSplitText="chars">Dúvidas <em>frequentes</em></h2>
        <ul class="list" role="list" appReveal="up" revealChildren=".item" [revealStagger]="0.07">
          @for (f of faq; track f.q; let i = $index) {
            <li class="item" [class.is-open]="open() === i">
              <h3 class="q">
                <button
                  type="button"
                  [id]="'faq-q-' + i"
                  [attr.aria-expanded]="open() === i"
                  [attr.aria-controls]="'faq-a-' + i"
                  (click)="toggle(i)"
                >
                  <span>{{ f.q }}</span>
                  <span class="ico" aria-hidden="true"><app-icon name="plus" [size]="22" /></span>
                </button>
              </h3>
              <div class="a" [id]="'faq-a-' + i" role="region" [attr.aria-labelledby]="'faq-q-' + i">
                <div class="a-inner">
                  <p>{{ f.a }}</p>
                </div>
              </div>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styleUrl: './faq.component.scss',
})
export class FaqComponent {
  protected readonly faq = FAQ;
  protected readonly open = signal<number | null>(0);

  protected toggle(i: number): void {
    this.open.update((v) => (v === i ? null : i));
  }
}
