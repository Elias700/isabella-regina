# Análise do clone (src/clone) — referência de movimento

> Só o **comportamento** é reaproveitado. Nenhum texto, imagem, fonte (Ambroise/Sloop/Maison Neue são licenciadas) ou layout do site original entra no projeto.

## 1. O que é o clone

| Item | Valor |
| --- | --- |
| Origem | Mirror VibeCloner de um site imobiliário (Webflow) |
| Peso da pasta | ~260 MB (inclui um `.zip` de 134 MB e vídeos `.mov`/`.webm`) |
| Código de animação próprio | `mirror/assets.slater.app/slater/20164/60900.qo531e0.js` (59 KB minificado, ~2.700 linhas formatado, 57 funções) |
| CSS | `era-residence.webflow.shared.*.min.css` (temas por variáveis, `@keyframes spin`, marquee em CSS) |

### Bibliotecas e versões

| Biblioteca | Versão | Uso no clone | Vamos usar? |
| --- | --- | --- | --- |
| GSAP | 3.15 | timelines, tweens | **Sim** (`gsap@^3.15`) |
| ScrollTrigger | 3.15 | reveals, parallax, scrub, pins, troca de tema | **Sim** |
| SplitText | 3.15 | chars/words/lines com máscara | **Sim** (gratuito desde a 3.13) |
| CustomEase | 3.15 | curvas próprias (`Out`, `InOut`, `diveIn`…) | **Sim** |
| Lenis | 1.3.21 | smooth scroll, `lenis.on('scroll', ScrollTrigger.update)` | **Sim** (`lenis@^1.3`), só desktop |
| Lottie | 5.12.2 | logo animada do crédito da agência | Não |
| Barba.js | — | transição entre páginas | Não (site de uma página) |
| Swiper | — | carrosséis | Não (scroll-snap nativo) |
| jQuery 3.5 / Webflow runtime | — | runtime Webflow | Não |

### Constantes globais do clone (a "assinatura de ritmo")

```
breakPoint = 992   durS = 0.4   durM = 0.8   durL = 1.2   stagger = 0.1   delayReveal = 0.3
CustomEase Out    = 0.25,1,0.5,1     (o mais usado; equivale a um expo.out suave)
CustomEase InOut  = 0.75,0,0.25,1
CustomEase In     = 0.5,0,0.75,0
CustomEase Ease   = 0.25,0.1,0.25,1
CustomEase diveIn = 0.6,0,0,1
```

**Ajuste para o nosso site** (AGENTS.md pede entradas de 0.5–0.9s e conteúdo esperando ≤ 0.3s): `durL` cai de 1.2s para **0.8s**, `delayReveal` de 0.3s para **0.1s**, gatilho `top 85%` em vez de `top bottom`.

## 2. Inventário de animações

| # | Função no clone | Gatilho | Duração / easing / stagger | O que faz | Mobile (< 992px) |
| --- | --- | --- | --- | --- | --- |
| A1 | `animatePreloaederIntro` | load (1ª visita, `sessionStorage`) | ~6s no total; `loaderEase`, `InOut`, `diveIn` | Arco (`--arch-w`/`--arch-y`) sobe e abre revelando o hero; imagem do hero de `scale .75→1` | arco mais largo (40vw), scale 1.15 |
| A2 | `animatePreloaederShort` | load (visitas seguintes) | curto | Só fade do preloader | igual |
| A3 | `initLenis` | — | `duration 1.2`, easing expo, `touchMultiplier 2` | Smooth scroll ligado ao ticker do GSAP | ativo (nós desligamos) |
| A4 | `animateTextA` (`data-scroll-reveal="a"`) | ScrollTrigger `top bottom`, `once` | 1.2s `Out`, stagger 0.1 por char | Chars: `opacity 0, rotateX 90, x 10rem → 0` | igual |
| A5 | `animateTextH` (`="h"`, 23×) | idem | 1.2s `Out`, stagger 0.05 | Chars: `yPercent 50, rotateY 90 → 0` (títulos) | igual |
| A6 | `animateTextP` (`="p"`, 55×) | idem | 1.2s `Out`, stagger 0.1 por linha | Linhas com máscara: `yPercent 110 → 0` | igual |
| A7 | `animateCtn` (`="ctn"`, 20×) | idem | 1.2s `Out` | Bloco: `opacity 0, y 3.33rem → 0` | deslocamento maior |
| A8 | `animateLine` (`="line"`) | idem | 1.2s `Out` | Linha/divisor: `clip-path inset(0 0 100% 0) → 0` | igual |
| A9 | `animateSlide` (`="slide"`, 13×) | idem | 1.2s `Out` | Imagem revelada por clip-path | igual |
| A10 | `initAllParallax` `img` | scrub 0.5, `top bottom` | linear | Imagem `yPercent -15 → 15` dentro de uma moldura com overflow | opcional por `data-mob="off"` |
| A11 | `initAllParallax` `img-in` / `img-out` | scrub | linear | Entrada `-20→0` / saída `0→20` | idem |
| A12 | `initAllParallax` `ctn-down` / `ctn-up` | scrub | linear | Blocos de texto em velocidades diferentes (camadas) | idem |
| A13 | `initThemeChange` (`data-bg` light/dark/color) | ScrollTrigger no meio do header | instantâneo + transição CSS | Header/elementos fixos trocam de tema conforme a seção abaixo | igual |
| A14 | `initLogo` | ticker + velocidade do Lenis | contínuo, 30°/s; acelera `30+10·|v|` e inverte com a direção | **Selo circular girando** que reage à velocidade e direção do scroll | igual |
| A15 | `initScrollBar` / `initIndexCounter` | scroll | — | Barra/contador de progresso lateral ("00 → 99") | desligado |
| A16 | `initMagneticEffect` (`data-magnetic-btn`) | mousemove | `power4.out` 1.6s; volta `elastic.out(1,.3)` | Botão + conteúdo interno seguem o cursor (força 25) | desligado |
| A17 | `initLinkHover` | mouseenter | 0.8s `Out`, stagger 0.025 | Chars saem `rotateY -90, yPercent -25` e entram do outro lado; sublinhado `scaleX 1→0→1` | sem hover |
| A18 | `initNavItemHover` | mouseenter | 0.8s `Ease`, stagger 0.2 | Texto duplicado rola verticalmente (`yPercent -100`) | sem hover |
| A19 | `initBtnCircleHover` | mouseenter | 0.8s `InOut` | Contorno circular SVG desenha via `strokeDasharray` | sem hover |
| A20 | Marquee CSS (`data-marquee-css`) | contínuo | `@keyframes` linear | Faixa de texto infinita | igual |
| A21 | `initModalMenu` | clique | 0.8s `InOut` | Linhas do botão giram `±45°` para virar X; painel com fade/slide | é o menu mobile |
| A22 | `initTabs` / `initTabsHilight` | clique | 0.8s `InOut` | Indicador desliza até a aba ativa; conteúdo troca com reveal | igual |
| A23 | `initAccordion` | clique | 1.2s `Out` | Altura `0→auto`; ícone `+` gira `-45°` | igual |
| A24 | `initLightbox` / `initImageZoom` | clique | 0.8s `Out` | Abre `scale .5→1`; navegação desliza `xPercent`; zoom por pinça | igual |
| A25 | `initTranistionFlow` | scrub | `Ease`/`In` | Camadas sobem em velocidades diferentes; imagem `scale 1→2`; `wordSpacing 0→10rem` | simplificado |
| A26 | `initTranistionFlow` (horizontal) | pin + scrub 0.25, ease `horScroll` | — | **Scroll horizontal** com pin | desligado |
| A27 | `initPlayPauseVideoScroll` | ScrollTrigger `top bottom → bottom top` | — | Vídeo toca só quando visível | igual |
| A28 | `initSnapSections` | scroll | Lenis `scrollTo` 1.2s | Snap entre seções | desligado (nós não usamos) |
| A29 | `initPins` (`data-pin-pulse`) | contínuo | 1.2s `In`, `repeat -1` | Pulso em círculo | — (não usar: AGENTS proíbe pulsação agressiva) |
| A30 | Arcos (`border-radius: 2390px 2390px 0 0`) | — | — | Molduras de imagem em arco | igual |

## 3. Mapeamento: animação → seção do novo site → diretiva Angular

| Seção (Fase 2) | Efeitos | Vem do clone | Diretiva / serviço |
| --- | --- | --- | --- |
| **Intro** | Logo com brilho de gel → pincelada de esmalte revela o hero (≤ 1s, 1× por sessão via `sessionStorage`) | A1 (ideia do arco que abre) + A2, **encurtado** de ~6s para ≤ 1s | `IntroComponent` + `appGelShine` + `appPolishStroke` |
| **Header** | Troca de tema claro/escuro conforme a seção; esconder ao rolar (desligado com menu aberto); hover de links com chars | A13, A17, A18 | `appBgShift` (tema), `appTextHighlight` não; hover em CSS + `appSplitText` |
| **Menu mobile** | Linhas → X; painel com reveal das âncoras em stagger | A21, A5 | `MenuService` + `MenuPanelComponent` |
| **Hero** | Título com reveal por letra; foto principal com **`appPolishStroke` + `appGelShine`**; foto em arco com parallax em camadas; **selo retrô girando** que acelera com o scroll; **swatches** flutuando | A5, A9, A10, A12, A14, A30 | `appSplitText`, `appPolishStroke`, `appGelShine`, `appParallax`, `RetroSealComponent`, `SwatchComponent` |
| **Marquee** | Tipografia gigante em loop, velocidade e direção seguem o scroll, pausa no hover, **swatches** entre palavras | A20 + A14 (velocidade) | `appMarquee` |
| **Serviços (Mãos/Pés)** | Abas com indicador que desliza **como um swatch**; lista com reveal por linha; hover troca a imagem com **pincelada** | A22, A6, A9 | `TabsComponent`, `appReveal`, `appPolishStroke` |
| **Pacotes** | Cards com reveal; **tilt** + **`appGelShine`** no hover; **swatches** como marcadores; botão **magnético** | A7, A16 | `appReveal`, `appTilt`, `appGelShine`, `appMagnetic` |
| **Trabalhos** | Grid editorial com **pincelada** em stagger; **tilt 3D + brilho de gel** no hover; cursor "Ver"; lightbox | A9, A24, A10 | `appPolishStroke`, `appTilt`, `appGelShine`, `CursorComponent`, `LightboxComponent` |
| **Vídeo** (fundo escuro) | Card vertical em arco que se expande (máscara arredondada, scrub curto); play só na tela | A25 (scale/scrub), A27, A13 | `appImageMask`, `SmartVideoComponent`, `appBgShift` |
| **O espaço** | Texto oficial com **palavras-chave acendendo no scroll**; colagem em arcos com parallax | A6, A10, A30 | `appTextHighlight`, `appParallax` |
| **Sobre a Isabella** | Retrato em arco com **pincelada**; assinatura em SVG que se desenha | A30, A19 (stroke) | `appPolishStroke`, `SignatureComponent` (stroke-dashoffset) |
| **FAQ** | Acordeão com altura animada e `+` girando | A23 | `FaqComponent` (sem diretiva) |
| **CTA final** | Título gigante com reveal; **swatches caindo e se espalhando** (overshoot); botão magnético | A5, A16 | `appSplitText`, `appSwatchDrop`, `appMagnetic` |
| **Footer** | Nome gigante com parallax leve; links com hover | A12, A17 | `appParallax` |
| **Global** | Smooth scroll leve (desktop); contador/progresso lateral **não** será usado (poluiria o visual) | A3 | `ScrollAnimationService` |

### Efeitos que **não** vamos trazer (e por quê)

- **Preloader longo (A1, ~6s)**: atrasaria o LCP. Vira uma intro de ≤ 1s.
- **Snap de seções (A28)**: atrapalha a leitura no celular e conflita com as âncoras.
- **Pulso infinito (A29)**: o AGENTS.md proíbe animação em loop chamativa.
- **Scroll horizontal com pin longo (A26)**: só se a galeria ficar melhor assim, com pin ≤ 150% da tela. Com 4 fotos, o grid editorial é mais forte.

## 4. Assinaturas da marca (novas, não existem no clone)

| Assinatura | Como funciona | Onde |
| --- | --- | --- |
| `appPolishStroke` | `clip-path: url(#stroke)` com um `<path>` de traço largo e pontas redondas; anima `stroke-dashoffset` (ou `scaleX` do traço) da esquerda para a direita, 0.7s `Out` | Hero, troca de imagem em Serviços, galeria, retrato, títulos principais |
| `appGelShine` | `::after` com `linear-gradient(115deg, transparent 35%, rgba(255,255,255,.55) 50%, transparent 65%)`, `translateX(-120% → 120%)` 0.8s, 1× ao entrar + no hover. Nunca em loop | Intro (logo), hero, cards de pacotes, fotos da galeria |
| Swatches | Círculos de cor com `scale 0 → 1.08 → 1` (`back.out(2)`), 0.5s | Marcadores, indicador das abas, separadores, marquee, CTA final |

## 5. Regras de implementação herdadas do clone (com correções)

- Registrar plugins uma vez: `gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase)` dentro de `afterNextRender`.
- `lenis.on('scroll', ScrollTrigger.update)` + `gsap.ticker.add(t => lenis.raf(t * 1000))` + `gsap.ticker.lagSmoothing(0)`.
- **Diferente do clone**: o estado inicial escondido só é aplicado com `html.js-anim` (o clone esconde pelo CSS do Webflow, o que deixa a página vazia sem JS).
- **Diferente do clone**: tudo dentro de `gsap.context()` e `ctx.revert()` no `DestroyRef`; `gsap.matchMedia()` para desktop/mobile/`prefers-reduced-motion`.
- Resize: `ScrollTrigger.refresh()` com debounce de ~40ms (como no clone).
