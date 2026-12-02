import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { NAV_LINKS, SITE } from '../../core/data/site-content';
import { MenuService } from '../../core/menu/menu.service';
import { ScrollAnimationService, ScrollTrigger } from '../../core/animations';
import { WhatsappButtonComponent } from '../whatsapp-button/whatsapp-button.component';

@Component({
  selector: 'app-header',
  imports: [WhatsappButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  protected readonly menu = inject(MenuService);
  private readonly anim = inject(ScrollAnimationService);
  protected readonly links = NAV_LINKS;
  protected readonly site = SITE;

  private readonly lastY = signal(0);
  private readonly hiddenByScroll = signal(false);
  protected readonly onDark = signal(false);

  protected readonly scrolled = computed(() => this.anim.scrollY() > 24);
  /** Nunca esconde com o menu aberto. */
  protected readonly hidden = computed(() => this.hiddenByScroll() && !this.menu.isOpen());

  constructor() {
    const host = inject(ElementRef<HTMLElement>).nativeElement as HTMLElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => this.anim.later(() => {
      this.anim.init();
      // Esconde ao descer, mostra ao subir
      const onScroll = () => {
        const y = window.scrollY;
        const delta = y - this.lastY();
        if (Math.abs(delta) > 6) {
          this.hiddenByScroll.set(delta > 0 && y > window.innerHeight * 0.6);
          this.lastY.set(y);
        }
      };
      window.addEventListener('scroll', onScroll, { passive: true });

      // Troca de tema conforme a seção sob o header (clone A13)
      const triggers = Array.from(document.querySelectorAll<HTMLElement>('[data-theme="dark"], [data-theme="cherry"]')).map(
        (section) =>
          ScrollTrigger.create({
            trigger: section,
            start: () => `top ${host.offsetHeight / 2}`,
            end: () => `bottom ${host.offsetHeight / 2}`,
            onToggle: (self) => this.updateTheme(self.isActive, section),
          }),
      );
      destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScroll);
        triggers.forEach((t) => t.kill());
      });
    }));
  }

  private readonly activeDark = new Set<HTMLElement>();
  private updateTheme(active: boolean, section: HTMLElement): void {
    if (active) this.activeDark.add(section);
    else this.activeDark.delete(section);
    this.onDark.set(this.activeDark.size > 0);
  }

  protected go(event: Event, id: string): void {
    event.preventDefault();
    this.anim.scrollTo(id);
  }

  protected toTop(event: Event): void {
    event.preventDefault();
    this.menu.close();
    this.anim.scrollTo('inicio');
  }
}
