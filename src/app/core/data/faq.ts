import { ADDRESS } from './site-content';

export interface FaqItem {
  q: string;
  a: string;
}

/** Respostas na voz da Isabella, baseadas só nos textos oficiais (sem prometer durabilidade). */
export const FAQ: FaqItem[] = [
  {
    q: 'Preciso agendar horário?',
    a: 'Não precisa! Atendo com horário marcado ou sem, do jeitinho que for melhor pra você. Se quiser garantir o seu horário, é só me chamar no WhatsApp.',
  },
  {
    q: 'Qual a diferença entre blindagem e banho de gel?',
    a: 'A blindagem é uma técnica que fortalece e protege as unhas naturais, evitando quebras e descamações. O banho de gel é uma capa de gel sobre a unha natural que fortalece, dá brilho e deixa tudo nivelado. Na dúvida, me conta como estão as suas unhas que eu te indico a melhor opção.',
  },
  {
    q: 'O alongamento é feito em gel?',
    a: 'Sim! O alongamento é feito em gel, pra deixar as unhas mais longas, resistentes e com o formato que você deseja.',
  },
  {
    q: 'Como funcionam os pacotes mensais?',
    a: 'São dois: o Pacote tradicional, com 4 manicures e 2 pedicures (1 mão por semana e 1 pé a cada 15 dias), e o Pacote em gel, com 2 manicures com gel e 2 pedicures com gel (a cada 15 dias). Me chama no WhatsApp que eu te explico os detalhes.',
  },
  {
    q: 'Vocês fazem pé também?',
    a: 'Faço sim: pedicure tradicional, plástica dos pés, esmaltação em gel, spa dos pés e pedicure com gel.',
  },
  {
    q: 'Onde fica o espaço?',
    a: `Fica no ${ADDRESS.district} de ${ADDRESS.city}: ${ADDRESS.street}, ${ADDRESS.complement}. Um cantinho retrô e super acolhedor esperando por você!`,
  },
  {
    q: 'Como agendar?',
    a: 'É só tocar em qualquer botão de WhatsApp aqui do site. A mensagem já vai prontinha, você só envia e a gente combina o melhor horário.',
  },
];
