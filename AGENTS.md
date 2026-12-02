# AGENTS.md — Isabella Regina Nails

Guia de trabalho para qualquer agente de IA (Claude, Codex, Cursor etc.) neste repositório. Leia este arquivo inteiro antes de qualquer alteração.

## 1. Visão geral do projeto

Landing page do **Isabella Regina Nails**, espaço de nail design, alongamento de unhas, manicure e pedicure de Isabella Regina, no Centro de Apucarana – PR.

| Item | Valor |
| --- | --- |
| Marca | Isabella Regina Nails |
| Profissional | Isabella Regina, Nail Designer |
| Assinatura | "Unhas personalizadas para você." |
| Assinatura afetiva | "Com carinho, Isabella Regina Nails." |
| Descrição do espaço | "Um cantinho feito com amor pra realçar ainda mais a sua beleza!" · ambiente retrô e super acolhedor · atendimento com ou sem horário marcado |
| WhatsApp | (43) 99915-5018 → `5543999155018` |
| Instagram | @isabellareginanails → https://www.instagram.com/isabellareginanails/ |
| E-mail | isabellaaaregina@gmail.com |
| Cidade | Centro, Apucarana – PR |
| Endereço | ⚠️ Há dois endereços no material: confirmar qual é o atual (ver abaixo) |
| Horário | TODO (não informado) |
| Idioma | Português do Brasil (pt-BR) |
| Público | Mulheres de Apucarana e região que buscam unhas bonitas, bem-feitas, personalizadas e duráveis |
| Objetivo do site | Encantar visualmente, mostrar o trabalho dela (galeria + vídeo), apresentar os serviços e pacotes e levar a cliente a agendar pelo WhatsApp |
| Tom | Carinhoso, alegre, feminino, próximo e caprichoso. Fala como a Isabella fala com as clientes ("Vem se cuidar com a gente!"), com elegância e sem exageros |

### ⚠️ Endereço: dois endereços no material

- **Endereço A** (bio, "Estamos em"): Rua Doutor Oswaldo Cruz, 572 — Edifício Bancial, Sala 202 — Centro, Apucarana – PR
- **Endereço B** (texto do espaço): Rua Professor João Cândido Ferreira, 308 — Sala 5 — Centro, Apucarana – PR

Use o **Endereço A como provisório** em `site-content.ts` (`ADDRESS`), num único lugar do código, e pergunte ao usuário qual é o atual (ver PROMPT.md, Fase 0). O site nunca mostra os dois endereços ao mesmo tempo, a menos que o usuário diga que são duas unidades. Trocar o endereço = editar uma constante (que atualiza o site, o mapa, o JSON-LD e o "Como chegar").

### Conceito: "retrô chique + brilho de gel"

O espaço é retrô e acolhedor, e o produto são unhas personalizadas, brilhantes e bem-feitas. O site une modernidade (layout editorial, animações fluidas) com toques retrô (tipografia com curvas suaves, formas arredondadas tipo anos 70, molduras em arco, selos circulares):

- **brilho de gel** (`appGelShine`): um reflexo de luz que percorre as fotos e os cards na diagonal, como o brilho de uma unha recém-saída da cabine de LED;
- **pincelada de esmalte** (`appPolishStroke`): imagens e títulos se revelam por uma máscara em forma de pincelada (traço arredondado que "pinta" a área da esquerda para a direita);
- **paleta de esmaltes**: pequenos "swatches" redondos de cor (como amostras de esmalte) usados como detalhes, marcadores e transições;
- **formas retrô**: arcos, ondas suaves, selos girando ("Unhas personalizadas para você ·").

O diferencial do projeto são as **animações**, vindas do site de referência clonado em `src/clone`, num nível moderno, chamativo e premium, sem abrir mão de desempenho, acessibilidade, responsividade e SEO.

## 2. Stack e convenções

- **Angular** (versão do `package.json`, sem downgrade nem upgrade de versão maior sem pedir) com TypeScript em modo `strict`.
- Standalone components, `signals`, `inject()`, control flow nativo (`@if`, `@for`, `@defer`) e `OnPush`.
- SSR e prerender com `@angular/ssr` (`ng add @angular/ssr` se faltar) e prerender da rota `/`.
- Estilos em **SCSS**, com design tokens em CSS custom properties (`src/styles/_tokens.scss`). Sem Bootstrap ou Tailwind, a não ser que o usuário peça.
- Imagens com `<img>` + `srcset`/`sizes` escritos por extenso (ou `NgOptimizedImage` sem `ngSrcset`, a menos que haja um loader configurado), em WebP/AVIF, com `width`/`height` e `loading="lazy"` (exceto o hero).
- Caminhos de arquivos de `public/` começam com `/` (ex.: `/trabalhos/1.webp`), nunca com `public/` ou `assets/`.
- Nomes de arquivos em kebab-case. Código em inglês. Todo o texto visível em português.
- Não adicione dependências sem justificar. Bibliotecas de animação só se o clone já usar a mesma. Para vídeo, use o `<video>` nativo.

### Estrutura de pastas esperada

```
src/
├── app/
│   ├── core/
│   │   ├── animations/        # serviço e diretivas (port do clone + assinaturas)
│   │   ├── seo/               # SeoService, JSON-LD
│   │   ├── contact/           # whatsapp.service.ts
│   │   ├── menu/              # menu.service.ts (estado do menu mobile)
│   │   └── data/              # site-content.ts, services.ts, packages.ts, portfolio.ts
│   ├── sections/              # hero, manifesto, services, packages, portfolio, video, space, about, faq, contact
│   ├── shared/                # header, menu-panel, footer, whatsapp-button, whatsapp-fab, lightbox, smart-video, ícones
│   └── app.*.ts
├── clone/                     # SOMENTE REFERÊNCIA, nunca entra no bundle
└── styles/
public/                        # logo, 1.jpg–4.jpg (trabalhos), video.mp4, fotos do espaço e da Isabella
docs/
├── clone-analysis.md          # gerado na Fase 0
├── curadoria-imagens.md       # gerado na Fase 0
└── paletas.html               # comparação de paletas (fora do bundle)
```

## 3. A pasta `src/clone` (referência)

**Só para estudo.** Nunca importe, referencie ou empacote arquivos de `src/clone`. Garanta que ela fique fora do build:

- em `tsconfig.app.json`: `"exclude": ["src/clone/**"]`;
- não inclua `src/clone` em `assets` nem em `styles`.

Aproveite apenas o **comportamento** de movimento e de interação (pin, parallax, reveal, split text, máscaras, scrub, scroll horizontal, troca de cor de fundo, zoom, marquee, smooth scroll, loader, menu, hovers, cursor).

Não copie a identidade do site original: nenhum texto, imagem, logo, fonte licenciada ou layout idêntico.

Antes de programar, gere `docs/clone-analysis.md` (ver PROMPT.md, Fase 0).

Código minificado do clone deve ser reescrito em TypeScript limpo e tipado.

## 4. Animações (modernas, chamativas e rápidas)

### Arquitetura

Centralize em `src/app/core/animations/`:

- `scroll-animation.service.ts`: inicializa a biblioteca (ex.: GSAP + ScrollTrigger, Lenis), registra plugins, faz o refresh;
- diretivas reutilizáveis, por exemplo `appReveal`, `appSplitText`, `appParallax`, `appImageMask`, `appPolishStroke`, `appGelShine`, `appPinSection`, `appHorizontalScroll`, `appBgShift`, `appMarquee`, `appMagnetic`, `appTilt`, `appTextHighlight`, `appCounter`, configuráveis por `input()`.

### Assinaturas da marca

- **`appPolishStroke` ("pincelada de esmalte")**: máscara SVG em forma de pincelada arredondada (`clipPath` com um path de traço largo e pontas redondas) que cresce da esquerda para a direita revelando a imagem ou o título. Use no hero, na galeria e nos títulos principais.
- **`appGelShine` ("brilho de gel")**: reflexo diagonal (gradiente branco translúcido em `::after`, `translateX` de -120% a 120%, ~0.8s) ao entrar na tela e no hover das fotos e dos cards. Nunca em loop contínuo.
- **Swatches de esmalte**: círculos de cor que "pingam" e se espalham (escala de 0 a 1 com leve overshoot) como marcadores de lista, separadores de seção e transição entre "Mãos" e "Pés".

### Efeitos premium (escolha os mais impactantes do clone e combine)

- **Intro com a logo** (≤ 1s, uma vez por sessão): a logo aparece com o brilho de gel e uma pincelada revela o hero. Nunca atrasa o LCP.
- **Hero cinematográfico**: título grande com reveal por linha/letra, foto ou colagem com `appPolishStroke` + `appGelShine`, parallax em camadas e um selo retrô girando ("Unhas personalizadas para você ·").
- **Marquee** em tipografia gigante ("Alongamento · Gel · Blindagem · Nail art · Spa dos pés ·"), reagindo à velocidade do scroll e pausando no hover.
- **Serviços com troca Mãos ↔ Pés**: abas animadas (o indicador desliza como um swatch) e lista interativa: o hover no serviço troca a imagem ao lado com pincelada.
- **Galeria do trabalho**: grid editorial com reveal em stagger, tilt 3D suave + brilho de gel no hover, cursor "Ver" no desktop e lightbox ao clicar.
- **Vídeo**: entra por uma máscara arredondada que se expande até ocupar a largura (scrub curto).
- **Botões magnéticos** e com preenchimento animado (desktop); transições suaves de cor de fundo entre seções.

### Ritmo e regras

- Entradas de 0.5–0.9s com `expo.out`/`power4.out` e stagger curto. Nenhum conteúdo importante espera mais de ~0.3s.
- Gatilhos cedo (`start: "top 85%"`) e `once: true` nos reveals de entrada.
- Pins curtos (no máximo ~150% da altura da tela).
- Smooth scroll (Lenis, se houver) leve no desktop e desligado no celular.
- Celular: reveals, pinceladas e brilhos, sem pins longos, tilt, cursor ou efeitos magnéticos.
- Compatível com SSR: use `afterNextRender()`/`isPlatformBrowser()`, `NgZone.runOutsideAngular()` e limpeza com `gsap.context()` + `ctx.revert()`.
- **Conteúdo visível sem JS**: o estado "escondido" só é aplicado depois que o JS iniciar (classe `.js-anim`).
- Nenhuma seção pode ficar vazia sem a animação (JS desligado, `prefers-reduced-motion` ou print de página inteira).
- **Nenhuma imagem com zoom permanente**: toda animação de escala termina em `scale(1)`; fotos de trabalhos aparecem inteiras (unhas nunca cortadas).
- `prefers-reduced-motion`: tudo visível e estático, com fades curtos.
- Desempenho: anime só `transform`, `opacity` e `clip-path`; 60 fps num celular intermediário; sem CLS (`aspect-ratio`).
- Âncoras: os links do menu rolam até a seção certa, compensando o header fixo, e o foco vai para a seção.

### Menu mobile (robusto desde o início)

- Estado único em `MenuService` (`isOpen = signal(false)`).
- O painel do menu fica **fora do `<header>`** (no nível raiz do app), com `position: fixed; inset: 0`. Nunca dentro de elementos com `transform`, `filter` ou `backdrop-filter`.
- O botão (texto "Menu" + linhas → "Fechar" + X) nunca some com o menu aberto: fica acima do painel (`z-index` maior) e a lógica "esconder o header ao rolar" fica desativada enquanto o menu está aberto.
- Trava de rolagem com `overflow: hidden` no `<html>` + `lenis.stop()`/`start()` (sem `position: fixed` no body).
- Fecha com Esc, clique num link (rolando até a âncora), clique fora e redimensionamento para desktop.
- Acessível: `aria-expanded`, `aria-controls`, `role="dialog"`, `aria-modal`, foco preso e retorno do foco ao botão.
- Teste Playwright (`e2e/menu.spec.ts`) em Chromium e WebKit, 390px e 1440px: abre, os links ficam visíveis, fecha.

## 5. Design (moderno com toque retrô)

**Direção de arte**: salão-boutique moderno com charme retrô. Fotografia em destaque (as unhas são as estrelas), tipografia expressiva, cores alegres e sofisticadas, formas arredondadas (arcos, pílulas, círculos, ondas), muito respiro e detalhes de brilho.

Cada seção tem uma composição própria (tela cheia, grid assimétrico, texto gigante, faixa horizontal). Nada da sequência repetitiva "foto à esquerda + texto à direita".

**Sem subtítulos/eyebrows**: não coloque textos pequenos em caixa-alta acima dos títulos (ex.: "NOSSOS SERVIÇOS", "GALERIA"). O título abre a seção. Textos de apoio abaixo do título só quando forem realmente necessários (curtos, 1–2 linhas).

### Paleta

Extraia as cores da logo em `public/` e proponha 3 opções em `docs/paletas.html` (ver PROMPT.md). Sugestões de partida, todas vivas e com toque retrô (ajuste à logo):

- **Cereja Retrô**: cereja `#B3123B`, rosa-chiclete suave `#F7C6D3`, creme `#FFF6EE`, chocolate `#3A1F1D`, dourado `#D9A441`;
- **Rosa Vintage**: rosa antigo `#D97A8B`, blush `#FBE3E6`, off-white `#FFFAF6`, vinho `#5A1A2B`, verde-menta retrô `#BFE3D5`;
- **Nude Moderno com Pop**: nude `#E8C4B0`, off-white `#FBF7F3`, café `#4A2F27`, destaque coral `#F0695A`.

Use uma base escura (chocolate/vinho/café) em 1–2 seções de impacto (vídeo e CTA final, por exemplo), alternando com fundos claros. Contraste ≥ 4.5:1 em todo texto; cores vivas só em texto grande ou em fundos.

### Tipografia

- Títulos com uma serifada de curvas suaves e ar retrô (ex.: Fraunces com `soft` alto, DM Serif Display ou Playfair Display), grandes e fluidos (`clamp(3rem, 9vw, 8rem)` no hero desktop), com itálico na cor de destaque.
- Texto com uma sans limpa e amigável (ex.: DM Sans, Manrope ou Poppins), com no mínimo 16px.
- `font-display: swap` e fontes locais com licença livre.

### Imagens e vídeo

Use **somente** os arquivos de `public/`. Abra e veja cada imagem antes de decidir onde usar. Nunca invente caminhos.

- **Trabalhos**: `public/1.jpg`, `public/2.jpg`, `public/3.jpg` e `public/4.jpg` (confira as extensões reais; podem ser `.jpeg`, `.png` ou `.webp`). Gere versões WebP otimizadas e responsivas em `public/trabalhos/` (ex.: `1-640.webp`, `1-1280.webp`), sem sobrescrever os originais, mantendo a proporção original (sem recortar as unhas).
- **Vídeo**: `public/video.mp4` (ver o componente `smart-video` abaixo).
- **Logo**: o arquivo de logo em `public/` (header, footer, intro, og-image e favicon).

### Componente `smart-video`

1. Abra o vídeo e anote: duração, resolução, orientação (vertical 9:16, típico de Reels, ou horizontal), peso e se o áudio é relevante.
2. Formato de exibição:
   - vídeo **vertical**: exiba num mockup de celular elegante ou num card vertical em arco, ao lado de um texto e um CTA (no celular, centralizado);
   - vídeo **horizontal**: exiba em faixa larga com cantos arredondados.
3. Reprodução: `autoplay muted loop playsinline` só quando estiver na tela (IntersectionObserver), pausando fora dela. Sempre com pôster (um quadro do próprio vídeo em WebP).
4. Se o áudio for relevante, mostre um botão "Ativar som" acessível. Nunca toque com som sozinho.
5. Com `prefers-reduced-motion`, não toca sozinho: mostra o pôster + botão de play.
6. Otimização: se o arquivo passar de ~4 MB, gere uma versão comprimida (H.264, até 1080px no maior lado, `-preset veryfast -crf 26`, `-movflags +faststart`; sem áudio, se ele não for relevante) e uma versão WebM opcional, sem sobrescrever o original. Use ffmpeg se disponível; senão, avise.
7. Controles acessíveis: botão de pausar/reproduzir visível (WCAG: conteúdo que se move por mais de 5s precisa de pausa).
8. O vídeo nunca é o elemento de LCP e não é carregado antes de chegar perto da tela (`preload="none"`).

### Favicon (logo de `public/`)

Encontre o arquivo de logo em `public/` e gere o conjunto a partir do símbolo/monograma (sem textos pequenos ilegíveis):

- `favicon.ico` (16/32/48), `favicon.svg` (se a logo for SVG);
- `apple-touch-icon.png` 180×180 com fundo da marca;
- `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`;
- `site.webmanifest` e links no `index.html` com `?v=1`.

Remova o favicon padrão do Angular. Se a logo for só PNG/JPG, use a maior resolução e recorte só o símbolo (se houver). Não redesenhe a logo. Se a logo inteira ficar ilegível a 16px, use a inicial/monograma e avise.

### Hero no celular (obrigatório)

- Toda a hero cabe na área visível: `min-height: 100svh` (fallback `100vh`), `padding-bottom: calc(<espaço> + env(safe-area-inset-bottom))`, `viewport-fit=cover` e ~80–100px livres embaixo.
- Na hero mobile: título, uma frase curta e o CTA. Teste em 375×667, 390×844, 430×932 e 360×800.

### Responsividade

Teste em 320, 375, 414, 768, 1024, 1280, 1440, 1920 e 2560px. Mobile-first, áreas de toque com no mínimo 44×44px e sem rolagem horizontal involuntária.

## 6. Conteúdo

### Serviços (texto oficial, use exatamente, com ajustes mínimos de grafia)

**Unhas das mãos**

- **Manicure tradicional**: Cuidados completos para suas mãos, com lixamento, cutículas, hidratação e finalização impecável.
- **Esmaltação em gel**: Esmaltação em gel com alta durabilidade, brilho intenso e secagem rápida na cabine de LED.
- **Blindagem**: Técnica que fortalece e protege as unhas naturais, evitando quebras e descamações. Resultado resistente, brilhante e duradouro.
- **Banho de gel**: Capa de gel que fortalece as unhas naturais, promove brilho, nivelamento e um acabamento impecável.
- **Nail design**: Nail art personalizada para deixar suas unhas ainda mais lindas e únicas.
- **Alongamento de unhas**: Alongamento em gel para deixar suas unhas mais longas, resistentes e com o formato que você deseja. Beleza, elegância e durabilidade.

**Pés**

- **Pedicure tradicional**: Cuidados completos para os pés, com lixamento, cutículas, hidratação e finalização impecável.
- **Plástica dos pés**: Tratamento profundo que hidrata, regenera e deixa a pele dos pés macia, lisa e renovada.
- **Esmaltação em gel**: Esmaltação em gel com alta durabilidade, brilho intenso e secagem rápida na cabine de LED.
- **Spa dos pés**: Experiência relaxante com esfoliação, hidratação, massagem e finalização especial.
- **Pedicure com gel**: Cuidados completos nos pés com esmaltação em gel para mais beleza e durabilidade.

### Pacotes mensais (sem preços: não foram informados)

- **Pacote tradicional**: 4 manicures + 2 pedicures (1 mão por semana e 1 pé a cada 15 dias).
- **Pacote em gel**: 2 manicures com gel + 2 pedicures com gel (manicure e pedicure a cada 15 dias).

CTA de cada pacote: "Quero esse pacote" (WhatsApp com a mensagem do pacote). Não invente preços nem descontos; se o usuário informar valores, eles entram depois.

### O espaço (texto oficial)

> Um cantinho feito com amor pra realçar ainda mais a sua beleza! Aqui você encontra tudo que suas unhas merecem: alongamentos, manicure, pedicure, spa dos pés, banho de gel e muito mais! Atendimento profissional em um ambiente retrô e super acolhedor! Atendemos com horário marcado ou sem, do jeitinho que for melhor pra você. Vem se cuidar com a gente e sair com as unhas perfeitas!

(O endereço citado nesse texto não é repetido no corpo; o endereço exibido é sempre a constante `ADDRESS`.)

### Regras de conteúdo (Código de Defesa do Consumidor)

- **Não invente**: preços, prazos de durabilidade ("dura 30 dias"), número de clientes, anos de experiência, cursos/certificações, prêmios, marcas de produtos, horários ou depoimentos.
- Depoimentos só com textos reais fornecidos pelo usuário (ex.: prints de avaliações), com o primeiro nome + inicial e a flag `enabled`.
- Fotos de clientes (mãos/pés) só se o usuário confirmar que tem autorização (para fotos sem rosto, basta a confirmação de que são trabalhos dela).
- Frases como "unhas perfeitas" vêm do texto da própria cliente e podem ser usadas como tom, sem virar promessa ("resultado garantido").

### Placeholders nunca aparecem na tela

O visitante nunca vê "TODO", "XXXXX" ou dados falsos: campos sem dado (ex.: horário) ficam ocultos (`@if`) ou com texto neutro ("Atendemos com horário marcado ou sem"). No fim de cada tarefa, liste os TODOs pendentes.

## 7. WhatsApp, Instagram e e-mail

Centralize em `site-content.ts`:

```ts
export const CONTACT = {
  whatsapp: '5543999155018',
  whatsappDisplay: '(43) 99915-5018',
  instagram: 'https://www.instagram.com/isabellareginanails/',
  instagramHandle: '@isabellareginanails',
  email: 'isabellaaaregina@gmail.com',
};

export const ADDRESS = {
  // ⚠️ PROVISÓRIO: confirmar com a cliente (ver AGENTS.md, seção 1)
  street: 'Rua Doutor Oswaldo Cruz, 572',
  complement: 'Edifício Bancial, Sala 202',
  district: 'Centro',
  city: 'Apucarana',
  state: 'PR',
  zip: '', // TODO
};

export const WHATSAPP_MESSAGES = {
  default: 'Oi, Isabella! Vim pelo site e quero agendar um horário. 💅',
  service: 'Oi, Isabella! Vim pelo site e tenho interesse em {servico}. Pode me passar os horários disponíveis?',
  package: 'Oi, Isabella! Vim pelo site e tenho interesse no {pacote}. Como funciona?',
  portfolio: 'Oi, Isabella! Vi seus trabalhos no site e quero fazer as minhas unhas com você!',
};
```

`core/contact/whatsapp.service.ts` gera os links `https://wa.me/5543999155018?text=<mensagem codificada>`. Nenhum componente monta o link sozinho.

**Botões de WhatsApp em:**

- header;
- hero;
- cada serviço;
- cada pacote;
- galeria ("Quero unhas assim");
- seção do vídeo;
- o espaço;
- contato;
- rodapé;
- botão flutuante.

**Visual nítido:**

- ícone em SVG inline (`fill="currentColor"`, tamanho inteiro em px), nunca PNG/JPG;
- sem `filter: blur` e sem `scale` fracionado permanente;
- botão flutuante circular de 56×56 (mobile) / 60×60 (desktop) na cor de destaque, com ícone branco e sombra sutil, `bottom: calc(20px + env(safe-area-inset-bottom))`, aparecendo depois do hero e escondido quando o menu está aberto;
- sem pulsação agressiva.

Instagram e e-mail clicáveis (`mailto:`), com ícones SVG. `<a target="_blank" rel="noopener">` nos links externos, `aria-label` claro, área de toque ≥ 44×44px e `data-cta="<canal>-<local>"`.

## 8. SEO (obrigatório)

- `<html lang="pt-BR">`, um único `<h1>` (ex.: `<h1>` "Nail designer em Apucarana", com "Unhas personalizadas para você." como título visual ou logo abaixo, sem eyebrow), hierarquia correta e HTML semântico (`header`, `nav`, `main`, `section` com `aria-labelledby`, `footer`).
- `SeoService` com title (até ~60 caracteres), description (140–160), canonical, robots e theme-color.
  - Title sugerido: `Isabella Regina Nails | Nail Designer em Apucarana`.
  - Description sugerida: "Alongamento de unhas, esmaltação em gel, blindagem, manicure, pedicure e spa dos pés no Centro de Apucarana. Unhas personalizadas para você. Agende pelo WhatsApp."
- Open Graph e Twitter Card com `og-image.jpg` (1200×630): a logo + uma foto de trabalho.
- JSON-LD no SSR:
  - **`NailSalon`** (tipo específico do schema.org) com `name`, `logo`, `image` (fotos dos trabalhos), `telephone` `+55 43 99915-5018`, `email`, `address` (a constante `ADDRESS`), `areaServed` (Apucarana e região), `sameAs` (Instagram), `priceRange` só se informado, `openingHoursSpecification` só se informado e `hasOfferCatalog` com os serviços das mãos, dos pés e os pacotes (sem preços);
  - **`Person`** (Isabella Regina, `jobTitle: "Nail Designer"`, `worksFor` → o salão);
  - **`VideoObject`** para o `video.mp4` (nome, descrição, `thumbnailUrl`, `contentUrl`, `duration`; `uploadDate` TODO);
  - **`FAQPage`** e **`WebSite`**.
  - Sem `AggregateRating`/`Review` e sem campos inventados.
- SEO local: NAP idêntico no site, no schema e no Google Business Profile; mapa com carregamento lazy e "Como chegar" (Google Maps e Waze).
- Palavras-chave naturais: "nail designer Apucarana", "alongamento de unhas Apucarana", "unhas em gel Apucarana", "manicure Apucarana", "pedicure Apucarana", "blindagem de unhas", "banho de gel", "spa dos pés Apucarana", "plástica dos pés", "manicure no centro de Apucarana".
- Alt das fotos dos trabalhos: descritivo (ex.: "Unhas alongadas em gel com nail art em tons de rosa, feitas por Isabella Regina Nails"), escrito depois de ver cada foto.
- Enquanto o endereço não for confirmado e não houver domínio: `noindex, nofollow` controlado por `SITE.launched = false`; `robots.txt` e sitemap sem domínio de exemplo. Ao lançar: `launched = true`.
- Core Web Vitals: LCP < 2,5s, CLS < 0,1, INP < 200ms. Lighthouse ≥ 90 em Performance e ≥ 95 em Acessibilidade, Boas Práticas e SEO (mobile).

## 9. Acessibilidade e LGPD

- WCAG 2.2 AA:
  - contraste ≥ 4.5:1;
  - foco visível e navegação completa por teclado;
  - link "Pular para o conteúdo";
  - `aria-label` no logo do header ("Isabella Regina Nails, início").
- Abas Mãos/Pés com `role="tablist"`/`tab`/`tabpanel` e setas do teclado.
- Lightbox da galeria: abre com Enter, fecha com Esc, navegação por setas, foco preso, `aria-modal` e legenda.
- Vídeo com botão de pausa/play e sem autoplay com som.
- FAQ em acordeão com as respostas no HTML mesmo fechadas.
- Formulário (opcional, além do WhatsApp):
  - nome, WhatsApp, serviço de interesse e melhor dia/período, com consentimento LGPD;
  - envio que abre o WhatsApp com a mensagem formatada (sem servidor);
  - `<label>` visíveis e erros claros.
- Política de privacidade simples (página ou modal) com texto-base TODO.

## 10. Definição de pronto

- [ ] `npm run build` termina sem erros; o HTML pré-renderizado tem todo o texto, as metatags e o JSON-LD.
- [ ] O site está moderno, com animações chamativas (pincelada, brilho de gel, swatches, marquee, galeria com tilt, vídeo com máscara), rápidas, fluidas, respeitando `prefers-reduced-motion`, e nenhuma seção fica vazia sem elas.
- [ ] Não há subtítulos/eyebrows acima dos títulos.
- [ ] As 4 fotos dos trabalhos aparecem inteiras, otimizadas, com alt descritivo e lightbox; o vídeo funciona (pôster, lazy, mudo em loop só na tela, pausa acessível, iOS).
- [ ] Todos os serviços e pacotes estão com o texto oficial e o WhatsApp certo; nenhum preço inventado.
- [ ] O endereço vem de uma única constante (e a dúvida entre os dois endereços foi resolvida ou sinalizada).
- [ ] O menu mobile abre e fecha (teste Playwright passando em Chromium e WebKit).
- [ ] A hero cabe inteira na tela do celular.
- [ ] O favicon foi gerado a partir da logo de `public/`.
- [ ] Nenhum "TODO" ou dado falso aparece na tela, e o `noindex` está ativo até o lançamento.
- [ ] Nada de `src/clone` foi parar no bundle.
- [ ] A lista de TODOs foi informada.
