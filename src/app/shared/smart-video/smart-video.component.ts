import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { IconComponent } from '../icon/icon.component';
import { ScrollAnimationService } from '../../core/animations';

/**
 * Vídeo inteligente: mudo + loop + playsinline, toca só quando está na tela (IntersectionObserver),
 * preload="none", pôster sempre. Botão de pausa (WCAG 2.2.2) e "Ativar som".
 * Com prefers-reduced-motion não toca sozinho.
 */
@Component({
  selector: 'app-smart-video',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="wrap">
      <video
        #video
        [attr.poster]="poster()"
        [attr.width]="width()"
        [attr.height]="height()"
        muted
        loop
        playsinline
        preload="none"
        disablepictureinpicture
        [attr.aria-label]="label()"
      >
        <source [src]="src()" type="video/mp4" />
      </video>
      <div class="controls">
        <button type="button" class="ctrl" (click)="togglePlay()" [attr.aria-label]="playing() ? 'Pausar vídeo' : 'Reproduzir vídeo'">
          <app-icon [name]="playing() ? 'pause' : 'play'" [size]="20" />
        </button>
        @if (hasAudio()) {
          <button type="button" class="ctrl ctrl--wide" (click)="toggleSound()" [attr.aria-pressed]="!muted()">
            <app-icon [name]="muted() ? 'sound-off' : 'sound-on'" [size]="20" />
            <span>{{ muted() ? 'Ativar som' : 'Desativar som' }}</span>
          </button>
        }
      </div>
    </div>
  `,
  styles: `
    :host { display: block; }
    .wrap { position: relative; width: 100%; height: 100%; }
    video { width: 100%; height: 100%; object-fit: cover; background: var(--c-chocolate-2); }
    .controls { position: absolute; left: 14px; bottom: 14px; display: flex; gap: 8px; }
    .ctrl {
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      min-width: 44px; height: 44px; padding: 0 12px; border: 0; border-radius: 999px;
      background: rgb(43 23 18 / 0.72); color: #fff6ee; font-size: 0.875rem; font-weight: 600;
      backdrop-filter: blur(6px); cursor: pointer; transition: background-color .3s;
    }
    .ctrl:hover { background: var(--c-cereja); }
    .ctrl--wide { padding: 0 14px 0 12px; }
  `,
})
export class SmartVideoComponent {
  readonly src = input.required<string>();
  readonly poster = input.required<string>();
  /** Pôster em alta, trocado quando o vídeo chega perto da tela (o SSR usa o leve) */
  readonly posterLarge = input<string>('');
  readonly width = input(720);
  readonly height = input(1280);
  readonly label = input('');
  readonly hasAudio = input(false);

  private readonly video = viewChild.required<ElementRef<HTMLVideoElement>>('video');
  protected readonly playing = signal(false);
  protected readonly muted = signal(true);
  /** Pausado pela usuária: não volta a tocar sozinho */
  private userPaused = false;

  constructor() {
    const anim = inject(ScrollAnimationService);
    const host = inject(ElementRef<HTMLElement>).nativeElement as HTMLElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const v = this.video().nativeElement;
      v.muted = true;
      v.addEventListener('play', () => this.playing.set(true));
      v.addEventListener('pause', () => this.playing.set(false));
      const big = this.posterLarge();
      if (big) {
        const near = new IntersectionObserver(
          ([e]) => {
            if (!e.isIntersecting) return;
            v.poster = big;
            near.disconnect();
          },
          { rootMargin: '600px 0px' },
        );
        near.observe(host);
        destroyRef.onDestroy(() => near.disconnect());
      }
      if (anim.reducedMotion) {
        this.userPaused = true;
        return;
      }
      const io = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting && !this.userPaused) v.play().catch(() => undefined);
          else if (!e.isIntersecting) v.pause();
        },
        { threshold: 0.35 },
      );
      io.observe(host);
      destroyRef.onDestroy(() => io.disconnect());
    });
  }

  protected togglePlay(): void {
    const v = this.video().nativeElement;
    if (v.paused) {
      this.userPaused = false;
      v.play().catch(() => undefined);
    } else {
      this.userPaused = true;
      v.pause();
    }
  }

  protected toggleSound(): void {
    const v = this.video().nativeElement;
    v.muted = !v.muted;
    this.muted.set(v.muted);
    if (!v.muted && v.paused) {
      this.userPaused = false;
      v.play().catch(() => undefined);
    }
  }
}
