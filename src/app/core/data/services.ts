import { EXTRA_WORKS, portfolioById, ResponsiveImage } from './portfolio';

export type ServiceCategory = 'maos' | 'pes';

export interface Service {
  id: string;
  name: string;
  description: string;
  category: ServiceCategory;
  /** Foto ilustrativa (somente mãos; ainda não há fotos de pés) */
  image?: ResponsiveImage;
}

const img = (id: string): ResponsiveImage => {
  const p = portfolioById(id);
  return { src: p.src, srcset: p.srcset, width: p.width, height: p.height, alt: p.alt };
};

/** Textos oficiais (AGENTS.md, seção 6). */
export const SERVICES: Service[] = [
  {
    id: 'manicure-tradicional',
    category: 'maos',
    name: 'Manicure tradicional',
    description: 'Cuidados completos para suas mãos, com lixamento, cutículas, hidratação e finalização impecável.',
    image: EXTRA_WORKS.francesinha,
  },
  {
    id: 'esmaltacao-gel-maos',
    category: 'maos',
    name: 'Esmaltação em gel',
    description: 'Esmaltação em gel com alta durabilidade, brilho intenso e secagem rápida na cabine de LED.',
    image: img('3'),
  },
  {
    id: 'blindagem',
    category: 'maos',
    name: 'Blindagem',
    description:
      'Técnica que fortalece e protege as unhas naturais, evitando quebras e descamações. Resultado resistente, brilhante e duradouro.',
    image: EXTRA_WORKS.glitter,
  },
  {
    id: 'banho-de-gel',
    category: 'maos',
    name: 'Banho de gel',
    description: 'Capa de gel que fortalece as unhas naturais, promove brilho, nivelamento e um acabamento impecável.',
    image: EXTRA_WORKS.perolada,
  },
  {
    id: 'nail-design',
    category: 'maos',
    name: 'Nail design',
    description: 'Nail art personalizada para deixar suas unhas ainda mais lindas e únicas.',
    image: img('4'),
  },
  {
    id: 'alongamento',
    category: 'maos',
    name: 'Alongamento de unhas',
    description:
      'Alongamento em gel para deixar suas unhas mais longas, resistentes e com o formato que você deseja. Beleza, elegância e durabilidade.',
    image: img('2'),
  },
  {
    id: 'pedicure-tradicional',
    category: 'pes',
    name: 'Pedicure tradicional',
    description: 'Cuidados completos para os pés, com lixamento, cutículas, hidratação e finalização impecável.',
  },
  {
    id: 'plastica-dos-pes',
    category: 'pes',
    name: 'Plástica dos pés',
    description: 'Tratamento profundo que hidrata, regenera e deixa a pele dos pés macia, lisa e renovada.',
  },
  {
    id: 'esmaltacao-gel-pes',
    category: 'pes',
    name: 'Esmaltação em gel',
    description: 'Esmaltação em gel com alta durabilidade, brilho intenso e secagem rápida na cabine de LED.',
  },
  {
    id: 'spa-dos-pes',
    category: 'pes',
    name: 'Spa dos pés',
    description: 'Experiência relaxante com esfoliação, hidratação, massagem e finalização especial.',
  },
  {
    id: 'pedicure-com-gel',
    category: 'pes',
    name: 'Pedicure com gel',
    description: 'Cuidados completos nos pés com esmaltação em gel para mais beleza e durabilidade.',
  },
];

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: string; catalogName: string }[] = [
  { id: 'maos', label: 'Mãos', catalogName: 'Unhas das mãos' },
  { id: 'pes', label: 'Pés', catalogName: 'Pés' },
];

/** Nome usado na mensagem do WhatsApp (diferencia "Esmaltação em gel" de mãos e pés). */
export function serviceMessageName(s: Service): string {
  if (s.id === 'esmaltacao-gel-maos') return 'esmaltação em gel nas mãos';
  if (s.id === 'esmaltacao-gel-pes') return 'esmaltação em gel nos pés';
  return s.name.toLowerCase();
}
