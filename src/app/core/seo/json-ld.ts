import { ADDRESS, CONTACT, OPENING_HOURS, SITE } from '../data/site-content';
import { PACKAGES } from '../data/packages';
import { PORTFOLIO } from '../data/portfolio';
import { SERVICES, SERVICE_CATEGORIES } from '../data/services';
import { FAQ } from '../data/faq';

/** URL absoluta quando houver domínio; caminho relativo enquanto não houver. */
export const abs = (path: string): string => (SITE.url ? `${SITE.url}${path}` : path);

export const VIDEO_META = {
  name: 'Venha fazer suas unhas com a Isabella Regina Nails',
  description:
    'Vídeo curto da Isabella Regina Nails, espaço de nail design no Centro de Apucarana: "Venha fazer suas unhas comigo!"',
  contentUrl: '/video.mp4',
  thumbnailUrl: '/video/poster-720.webp',
  duration: 'PT8S',
  width: 720,
  height: 1280,
  uploadDate: '', // TODO: data de publicação do vídeo (AAAA-MM-DD)
};

export function buildJsonLd(): Record<string, unknown> {
  const salonId = abs('/#salao');
  const personId = abs('/#isabella');

  const postalAddress: Record<string, string> = {
    '@type': 'PostalAddress',
    streetAddress: `${ADDRESS.street}, ${ADDRESS.complement}`,
    addressLocality: ADDRESS.city,
    addressRegion: ADDRESS.state,
    addressCountry: ADDRESS.country,
  };
  if (ADDRESS.zip) postalAddress['postalCode'] = ADDRESS.zip;

  const salon: Record<string, unknown> = {
    '@type': 'NailSalon',
    '@id': salonId,
    name: SITE.name,
    slogan: SITE.tagline,
    description:
      'Espaço de nail design com alongamento de unhas, esmaltação em gel, blindagem, banho de gel, manicure, pedicure, plástica e spa dos pés no Centro de Apucarana – PR. Ambiente retrô e acolhedor, com ou sem horário marcado.',
    logo: abs('/brand/logo-960.webp'),
    image: PORTFOLIO.map((p) => abs(p.large)),
    telephone: CONTACT.phoneE164,
    email: CONTACT.email,
    address: postalAddress,
    areaServed: [
      { '@type': 'City', name: 'Apucarana' },
      { '@type': 'AdministrativeArea', name: 'Apucarana e região' },
    ],
    sameAs: [CONTACT.instagram],
    employee: { '@id': personId },
    founder: { '@id': personId },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Serviços e pacotes',
      itemListElement: [
        ...SERVICE_CATEGORIES.map((c) => ({
          '@type': 'OfferCatalog',
          name: c.catalogName,
          itemListElement: SERVICES.filter((s) => s.category === c.id).map((s) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: s.name, description: s.description },
          })),
        })),
        {
          '@type': 'OfferCatalog',
          name: 'Pacotes mensais',
          itemListElement: PACKAGES.map((p) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: p.name,
              description: `${p.items.join(' + ')} (${p.frequency.toLowerCase()}).`,
            },
          })),
        },
      ],
    },
  };
  if (SITE.url) salon['url'] = SITE.url;
  if (OPENING_HOURS.length) {
    salon['openingHoursSpecification'] = OPENING_HOURS.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    }));
  }

  const video: Record<string, unknown> = {
    '@type': 'VideoObject',
    name: VIDEO_META.name,
    description: VIDEO_META.description,
    thumbnailUrl: abs(VIDEO_META.thumbnailUrl),
    contentUrl: abs(VIDEO_META.contentUrl),
    duration: VIDEO_META.duration,
    width: VIDEO_META.width,
    height: VIDEO_META.height,
  };
  if (VIDEO_META.uploadDate) video['uploadDate'] = VIDEO_META.uploadDate;

  const website: Record<string, unknown> = {
    '@type': 'WebSite',
    name: SITE.name,
    inLanguage: 'pt-BR',
    publisher: { '@id': salonId },
  };
  if (SITE.url) website['url'] = SITE.url;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      salon,
      {
        '@type': 'Person',
        '@id': personId,
        name: SITE.professional,
        jobTitle: SITE.jobTitle,
        worksFor: { '@id': salonId },
        image: abs('/img/isabella-900.webp'),
        sameAs: [CONTACT.instagram],
      },
      video,
      {
        '@type': 'FAQPage',
        mainEntity: FAQ.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      website,
    ],
  };
}
