# Isabella Regina Nails — landing page

Angular 21 (standalone, signals, zoneless) com prerender estático, GSAP + ScrollTrigger + SplitText e Lenis
(carregados sob demanda). Regras do projeto: [AGENTS.md](AGENTS.md).

## Comandos

| Comando | O que faz |
| --- | --- |
| `npm start` | Servidor de desenvolvimento (http://localhost:4200) |
| `npm run build` | Build de produção + prerender → `dist/isabella-regina/browser` (site estático) |
| `npm run serve:dist` | Serve o build com gzip em http://localhost:4321 |
| `npm run e2e` | Testes Playwright (menu mobile e links de WhatsApp) em Chromium e WebKit. Rode o build antes |
| `npm run media` | Regenera as imagens otimizadas, favicons, og-image e pôster (precisa de `npm i --no-save sharp ffmpeg-static`) |

## Onde trocar cada coisa

| O quê | Arquivo |
| --- | --- |
| Endereço, CEP, contatos, horário, mensagens do WhatsApp, domínio | `src/app/core/data/site-content.ts` |
| Serviços (mãos e pés) | `src/app/core/data/services.ts` |
| Pacotes (e preços, se um dia houver) | `src/app/core/data/packages.ts` |
| Fotos dos trabalhos (alt e legenda) | `src/app/core/data/portfolio.ts` |
| Perguntas frequentes | `src/app/core/data/faq.ts` |
| Cores, fontes, espaçamentos | `src/styles/_tokens.scss` |
| Política de privacidade (texto-base) | `src/app/shared/privacy-dialog/privacy-dialog.component.ts` |

O horário (`OPENING_HOURS`) fica oculto no site e fora do JSON-LD enquanto estiver vazio.

## Lançar

1. Em `site-content.ts`: `SITE.launched = true` e `SITE.url = 'https://seu-dominio'` (tira o noindex e ativa canonical/og:url/URLs absolutas no JSON-LD).
2. Em `public/robots.txt`: acrescente `Sitemap: https://seu-dominio/sitemap.xml`.
3. Crie `public/sitemap.xml` com a URL `https://seu-dominio/`.
4. `npm run build` e publique `dist/isabella-regina/browser` (Vercel, Netlify, Cloudflare Pages…) com compressão gzip/brotli ligada.

`src/clone/` é só referência de movimento e nunca entra no build.
