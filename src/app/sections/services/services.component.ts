import { ChangeDetectionStrategy, Component, ElementRef, computed, signal, viewChild, viewChildren } from '@angular/core';
import {
  GelShineDirective,
  PolishStrokeDirective,
  RevealDirective,
  SplitTextDirective,
  SwatchDropDirective,
} from '../../core/animations';
import { SERVICES, SERVICE_CATEGORIES, Service, ServiceCategory, serviceMessageName } from '../../core/data/services';
import { WhatsappButtonComponent } from '../../shared/whatsapp-button/whatsapp-button.component';

@Component({
  selector: 'app-services',
  imports: [
    WhatsappButtonComponent,
    PolishStrokeDirective,
    GelShineDirective,
    RevealDirective,
    SplitTextDirective,
    SwatchDropDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss',
})
export class ServicesComponent {
  protected readonly categories = SERVICE_CATEGORIES;
  protected readonly tab = signal<ServiceCategory>('maos');
  protected readonly tabIndex = computed(() => this.categories.findIndex((c) => c.id === this.tab()));
  protected readonly byCat = (c: ServiceCategory) => SERVICES.filter((s) => s.category === c);
  protected readonly active = signal<Service>(SERVICES[0]);
  protected readonly msgName = serviceMessageName;

  private readonly tabs = viewChildren<ElementRef<HTMLButtonElement>>('tabBtn');
  private readonly stroke = viewChild<PolishStrokeDirective>('stroke');

  protected select(c: ServiceCategory, focus = false): void {
    if (c === this.tab()) return;
    this.tab.set(c);
    this.setActive(this.byCat(c)[0]);
    if (focus) this.tabs()[this.categories.findIndex((x) => x.id === c)]?.nativeElement.focus();
  }

  protected onTabKey(e: KeyboardEvent): void {
    const i = this.tabIndex();
    const n = this.categories.length;
    let next = -1;
    if (e.key === 'ArrowRight') next = (i + 1) % n;
    else if (e.key === 'ArrowLeft') next = (i - 1 + n) % n;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = n - 1;
    if (next < 0) return;
    e.preventDefault();
    this.select(this.categories[next].id, true);
  }

  protected setActive(s: Service): void {
    if (this.active().id === s.id) return;
    this.active.set(s);
    queueMicrotask(() => this.stroke()?.play());
  }

  protected pad(i: number): string {
    return String(i + 1).padStart(2, '0');
  }
}
