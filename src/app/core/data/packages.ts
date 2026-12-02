export interface ServicePackage {
  id: string;
  name: string;
  items: string[];
  frequency: string;
  badge?: string;
  /** Preço só se a cliente informar. Enquanto vazio, nada aparece. */
  price?: string;
}

/** Pacotes mensais (AGENTS.md, seção 6). Sem preços: não foram informados. */
export const PACKAGES: ServicePackage[] = [
  {
    id: 'tradicional',
    name: 'Pacote tradicional',
    items: ['4 manicures', '2 pedicures'],
    frequency: '1 mão por semana e 1 pé a cada 15 dias',
  },
  {
    id: 'gel',
    name: 'Pacote em gel',
    items: ['2 manicures com gel', '2 pedicures com gel'],
    frequency: 'Manicure e pedicure a cada 15 dias',
    badge: 'Mais brilho',
  },
];
