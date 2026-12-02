import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MarqueeDirective } from '../../core/animations';

const WORDS = ['Alongamento', 'Esmaltação em gel', 'Blindagem', 'Banho de gel', 'Nail art', 'Spa dos pés'];
const COLORS = ['var(--c-cereja)', 'var(--c-ouro)', 'var(--c-rosa-pop)', 'var(--c-creme)'];

/** Faixa com tipografia gigante reagindo à velocidade do scroll (decorativa: o conteúdo está nos Serviços). */
@Component({
  selector: 'app-marquee',
  imports: [MarqueeDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="band" aria-hidden="true">
      <div class="row row--a" appMarquee="2.2">
        <div class="marquee-track">
          @for (copy of [0, 1]; track copy) {
            <div class="group">
              @for (w of words; track w; let i = $index) {
                <span class="word" [class.it]="i % 2 === 1">{{ w }}</span>
                <span class="swatch" [style.--sw-c]="colors[i % colors.length]"></span>
              }
            </div>
          }
        </div>
      </div>
      <div class="row row--b" appMarquee="1.6" [marqueeReverse]="true">
        <div class="marquee-track">
          @for (copy of [0, 1]; track copy) {
            <div class="group">
              @for (w of wordsB; track w; let i = $index) {
                <span class="word" [class.it]="i % 2 === 0">{{ w }}</span>
                <span class="sep">✦</span>
              }
            </div>
          }
        </div>
      </div>
    </div>
  `,
  styleUrl: './marquee.component.scss',
})
export class MarqueeComponent {
  protected readonly words = WORDS;
  protected readonly wordsB = ['Unhas personalizadas para você', 'Manicure', 'Pedicure', 'Plástica dos pés', 'Nail design'];
  protected readonly colors = COLORS;
}
