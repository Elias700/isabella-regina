export interface ResponsiveImage {
  /** Fonte padrão (menor) */
  src: string;
  /** srcset escrito por extenso */
  srcset: string;
  width: number;
  height: number;
  alt: string;
}

export interface PortfolioItem extends ResponsiveImage {
  id: string;
  caption: string;
  /** Versão grande para o lightbox */
  large: string;
}

/** Os 4 trabalhos (public/1.jpg a 4.jpg), alt e legenda escritos após ver cada foto. */
export const PORTFOLIO: PortfolioItem[] = [
  {
    id: '3',
    src: '/trabalhos/3-640.webp',
    srcset: '/trabalhos/3-640.webp 640w, /trabalhos/3-1280.webp 1280w',
    large: '/trabalhos/3-1280.webp',
    width: 1280,
    height: 1707,
    alt: 'Unhas amendoadas em gel terracota com nail art de linhas em glitter rosé e degradê de glitter cobre, feitas por Isabella Regina Nails',
    caption: 'Terracota com glitter',
  },
  {
    id: '1',
    src: '/trabalhos/1-640.webp',
    srcset: '/trabalhos/1-320.webp 320w, /trabalhos/1-640.webp 640w, /trabalhos/1-1280.webp 941w',
    large: '/trabalhos/1-1280.webp',
    width: 941,
    height: 940,
    alt: 'Unhas stiletto longas em degradê preto e prata metalizado com estampa de oncinha, feitas por Isabella Regina Nails',
    caption: 'Oncinha metalizada',
  },
  {
    id: '4',
    src: '/trabalhos/4-640.webp',
    srcset: '/trabalhos/4-640.webp 640w, /trabalhos/4-1280.webp 1280w',
    large: '/trabalhos/4-1280.webp',
    width: 1280,
    height: 1707,
    alt: 'Unhas stiletto com francesinha preta e francesinha vermelha com teia de aranha, coração e aranha pintados à mão, feitas por Isabella Regina Nails',
    caption: 'Teia e coração pintados à mão',
  },
  {
    id: '2',
    src: '/trabalhos/2-640.webp',
    srcset: '/trabalhos/2-640.webp 640w, /trabalhos/2-1280.webp 1280w',
    large: '/trabalhos/2-1280.webp',
    width: 1280,
    height: 1599,
    alt: 'Alongamento em gel quadrado em degradê branco e nude, com folha de ouro, estrelas douradas e madrepérola encapsuladas, feito por Isabella Regina Nails',
    caption: 'Encapsulada com ouro',
  },
];

export const portfolioById = (id: string): PortfolioItem => {
  const item = PORTFOLIO.find((p) => p.id === id);
  if (!item) throw new Error(`Trabalho ${id} não encontrado`);
  return item;
};

/** Recortes de trabalhos dela tirados da colagem do Instagram (snapinsta-*.jpg). */
export const EXTRA_WORKS: Record<'perolada' | 'francesinha' | 'glitter', ResponsiveImage> = {
  perolada: {
    src: '/trabalhos/perolada-560.webp',
    srcset: '/trabalhos/perolada-560.webp 560w',
    width: 560,
    height: 551,
    alt: 'Unhas amendoadas com acabamento perolado e cromado, feitas por Isabella Regina Nails',
  },
  francesinha: {
    src: '/trabalhos/francesinha-560.webp',
    srcset: '/trabalhos/francesinha-560.webp 520w',
    width: 520,
    height: 520,
    alt: 'Unhas quadradas com francesinha branca clássica sobre base rosada, feitas por Isabella Regina Nails',
  },
  glitter: {
    src: '/trabalhos/glitter-560.webp',
    srcset: '/trabalhos/glitter-560.webp 560w',
    width: 560,
    height: 603,
    alt: 'Unhas em gel rosa com glitter e uma unha com nail art delicada, feitas por Isabella Regina Nails',
  },
};

export const ISABELLA_PHOTOS = {
  portrait: {
    src: '/img/isabella-480.webp',
    srcset: '/img/isabella-480.webp 480w, /img/isabella-900.webp 900w',
    width: 900,
    height: 1200,
    alt: 'Isabella Regina, nail designer, sorrindo de camisa branca e calça bege',
  },
  coat: {
    src: '/img/isabella-jaleco-480.webp',
    srcset: '/img/isabella-jaleco-480.webp 480w, /img/isabella-jaleco-720.webp 720w',
    width: 720,
    height: 1080,
    alt: 'Isabella Regina de jaleco branco com a logo bordada, segurando o motor de lixar unhas',
  },
  space: {
    src: '/img/espaco-estante-376.webp',
    srcset: '/img/espaco-estante-376.webp 376w',
    width: 376,
    height: 640,
    alt: 'Isabella Regina sorrindo no espaço, com a estante de esmaltes coloridos ao fundo',
  },
} satisfies Record<string, ResponsiveImage>;
