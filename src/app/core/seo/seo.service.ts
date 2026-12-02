import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SITE } from '../data/site-content';
import { abs, buildJsonLd } from './json-ld';

export const SEO_DEFAULTS = {
  title: 'Isabella Regina Nails | Nail Designer em Apucarana',
  description:
    'Alongamento de unhas, esmaltação em gel, blindagem, manicure, pedicure e spa dos pés no Centro de Apucarana. Unhas personalizadas para você. Agende pelo WhatsApp.',
  image: '/brand/og-image.jpg',
  imageAlt: 'Logo dourada da Isabella Regina Nails ao lado de unhas em gel terracota com glitter',
};

/** Metatags, canonical, robots e JSON-LD (renderizados no SSR/prerender). */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);

  apply(): void {
    const { title, description, image, imageAlt } = SEO_DEFAULTS;
    this.title.setTitle(title);

    const tags: { name?: string; property?: string; content: string }[] = [
      { name: 'description', content: description },
      { name: 'robots', content: SITE.launched ? 'index, follow, max-image-preview:large' : 'noindex, nofollow' },
      { name: 'theme-color', content: SITE.themeColor },
      { name: 'author', content: SITE.name },
      { property: 'og:type', content: 'website' },
      { property: 'og:locale', content: SITE.locale },
      { property: 'og:site_name', content: SITE.name },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:image', content: abs(image) },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: imageAlt },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: abs(image) },
      { name: 'twitter:image:alt', content: imageAlt },
    ];
    if (SITE.url) tags.push({ property: 'og:url', content: `${SITE.url}/` });
    for (const t of tags) {
      const selector = t.name ? `name="${t.name}"` : `property="${t.property}"`;
      this.meta.updateTag(t as never, selector);
    }

    if (SITE.url) this.setLink('canonical', `${SITE.url}/`);
    this.setJsonLd(buildJsonLd());
  }

  private setLink(rel: string, href: string): void {
    let link = this.doc.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', rel);
      this.doc.head.appendChild(link);
    }
    link.setAttribute('href', href);
  }

  private setJsonLd(data: unknown): void {
    const id = 'ld-json';
    let script = this.doc.getElementById(id);
    if (!script) {
      script = this.doc.createElement('script');
      script.id = id;
      script.setAttribute('type', 'application/ld+json');
      this.doc.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data).replace(/</g, '\\u003c');
  }
}
