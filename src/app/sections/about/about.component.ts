import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject, signal } from '@angular/core';
import {
  GelShineDirective,
  ParallaxDirective,
  PolishStrokeDirective,
  ScrollAnimationService,
  SplitTextDirective,
} from '../../core/animations';
import { ISABELLA_PHOTOS } from '../../core/data/portfolio';
import { SITE } from '../../core/data/site-content';

@Component({
  selector: 'app-about',
  imports: [GelShineDirective, ParallaxDirective, PolishStrokeDirective, SplitTextDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  protected readonly portrait = ISABELLA_PHOTOS.portrait;
  protected readonly coat = ISABELLA_PHOTOS.coat;
  protected readonly signature = SITE.signature;
  /** A assinatura se "desenha" quando entra na tela */
  protected readonly drawn = signal(false);

  constructor() {
    const host = inject(ElementRef<HTMLElement>).nativeElement as HTMLElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (!anim.enabled) return this.drawn.set(true);
      host.classList.add('sig-anim');
      const sig = host.querySelector('.sig');
      if (!sig) return;
      const io = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            this.drawn.set(true);
            io.disconnect();
          }
        },
        { threshold: 0.6 },
      );
      io.observe(sig);
      const onPrint = () => this.drawn.set(true);
      window.addEventListener('beforeprint', onPrint);
      destroyRef.onDestroy(() => {
        io.disconnect();
        window.removeEventListener('beforeprint', onPrint);
      });
    });
  }
}
