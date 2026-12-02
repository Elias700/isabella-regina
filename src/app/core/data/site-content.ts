/**
 * Fonte única de verdade dos dados do negócio.
 * Trocar endereço, horário, contatos ou mensagens = editar SOMENTE este arquivo.
 */

export const SITE = {
  name: 'Isabella Regina Nails',
  professional: 'Isabella Regina',
  jobTitle: 'Nail Designer',
  tagline: 'Unhas personalizadas para você.',
  signature: 'Com carinho, Isabella Regina Nails.',
  /**
   * false = noindex, nofollow (pré-lançamento).
   * Para lançar: launched = true, preencha `url` e atualize public/robots.txt e public/sitemap.xml.
   */
  launched: false,
  /** Domínio definitivo, sem barra no final. Ex.: 'https://www.seudominio.com.br'. TODO: domínio */
  url: '',
  locale: 'pt_BR',
  themeColor: '#2B1712',
} as const;

export const CONTACT = {
  whatsapp: '5543999155018',
  whatsappDisplay: '(43) 99915-5018',
  phoneE164: '+55 43 99915-5018',
  instagram: 'https://www.instagram.com/isabellareginanails/',
  instagramHandle: '@isabellareginanails',
  email: 'isabellaaaregina@gmail.com',
} as const;

export const ADDRESS = {
  // Endereço confirmado pelo usuário em 02/12/2026 (Endereço A do AGENTS.md).
  street: 'Rua Doutor Oswaldo Cruz, 572',
  complement: 'Edifício Bancial, Sala 202',
  district: 'Centro',
  city: 'Apucarana',
  state: 'PR',
  zip: '', // TODO: CEP (o usuário vai informar)
  country: 'BR',
} as const;

/** Linha única para exibição, mapa e "Como chegar". */
export function addressOneLine(): string {
  const parts = [`${ADDRESS.street}`, ADDRESS.complement, `${ADDRESS.district}, ${ADDRESS.city} – ${ADDRESS.state}`];
  if (ADDRESS.zip) parts.push(`CEP ${ADDRESS.zip}`);
  return parts.join(' · ');
}

export function addressQuery(): string {
  return `${ADDRESS.street}, ${ADDRESS.district}, ${ADDRESS.city} - ${ADDRESS.state}${ADDRESS.zip ? ', ' + ADDRESS.zip : ''}`;
}

export interface OpeningHours {
  /** Ex.: 'Segunda a sexta' */
  label: string;
  /** Ex.: '9h às 18h' */
  hours: string;
  /** schema.org: ['Monday', 'Tuesday', ...] */
  days: string[];
  opens: string; // '09:00'
  closes: string; // '18:00'
}

/** TODO: horário de atendimento. Enquanto vazio, o horário fica oculto no site e fora do JSON-LD. */
export const OPENING_HOURS: OpeningHours[] = [];

/** Texto neutro exibido enquanto não houver horário informado. */
export const SCHEDULE_NOTE = 'Atendemos com horário marcado ou sem, do jeitinho que for melhor pra você.';

export const WHATSAPP_MESSAGES = {
  default: 'Oi, Isabella! Vim pelo site e quero agendar um horário. 💅',
  service: 'Oi, Isabella! Vim pelo site e tenho interesse em {servico}. Pode me passar os horários disponíveis?',
  package: 'Oi, Isabella! Vim pelo site e tenho interesse no {pacote}. Como funciona?',
  portfolio: 'Oi, Isabella! Vi seus trabalhos no site e quero fazer as minhas unhas com você!',
} as const;

export const NAV_LINKS = [
  { id: 'servicos', label: 'Serviços' },
  { id: 'pacotes', label: 'Pacotes' },
  { id: 'trabalhos', label: 'Trabalhos' },
  { id: 'espaco', label: 'O espaço' },
  { id: 'contato', label: 'Contato' },
] as const;

export const SPACE_TEXT =
  'Um cantinho feito com amor pra realçar ainda mais a sua beleza! Aqui você encontra tudo que suas unhas merecem: alongamentos, manicure, pedicure, spa dos pés, banho de gel e muito mais! Atendimento profissional em um ambiente retrô e super acolhedor! Atendemos com horário marcado ou sem, do jeitinho que for melhor pra você. Vem se cuidar com a gente e sair com as unhas perfeitas!';
