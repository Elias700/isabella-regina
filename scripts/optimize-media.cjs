/**
 * Gera as mídias otimizadas do site a partir dos originais em public/ (nunca os sobrescreve).
 *
 * Uso (sharp e ffmpeg-static não são dependências do projeto):
 *   npm i --no-save sharp ffmpeg-static
 *   node scripts/optimize-media.cjs
 */
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const sharp = require('sharp');
const ffmpeg = require('ffmpeg-static');

const PUB = path.join(__dirname, '..', 'public');
const src = (f) => path.join(PUB, f);
const out = (f) => {
  const p = path.join(PUB, f);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  return p;
};

const LOGO = 'Logotipo Dourado Isabella Regina Nails.png';
const CHOCOLATE = '#2B1712';
const CREME = '#FFF6EE';

/** Recortes (coordenadas no original) */
const COLLAGE = 'snapinsta-1796214188032.jpg';
const CROPS = {
  isabellaJaleco: { left: 0, top: 170, width: 720, height: 1080 },
  perolada: { left: 745, top: 0, width: 600, height: 590 },
  francesinha: { left: 845, top: 815, width: 520, height: 520 },
  glitter: { left: 755, top: 1505, width: 585, height: 630 },
};
const LOGO_MARK = { left: 560, top: 10, width: 530, height: 640 }; // coroa + IR
const LOGO_IR = { left: 560, top: 150, width: 560, height: 500 }; // só IR (favicon pequeno)

async function webp(input, file, width, opts = {}) {
  const img = sharp(input, { failOn: 'none' });
  if (opts.extract) img.extract(opts.extract);
  await img
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: opts.quality ?? 78, alphaQuality: 90, effort: 6 })
    .toFile(out(file));
  const m = await sharp(out(file)).metadata();
  return { file, width: m.width, height: m.height, kb: Math.round(fs.statSync(out(file)).size / 1024) };
}

async function main() {
  const report = [];

  // Trabalhos (proporção original, sem recorte)
  for (const n of [1, 2, 3, 4]) {
    for (const w of [640, 1280]) report.push(await webp(src(`${n}.jpg`), `trabalhos/${n}-${w}.webp`, w));
    if (n === 1) report.push(await webp(src('1.jpg'), 'trabalhos/1-320.webp', 320)); // foto pequena do hero
  }
  // Recortes da colagem (trabalhos dela)
  for (const [name, box] of Object.entries(CROPS)) {
    if (name === 'isabellaJaleco') continue;
    report.push(await webp(src(COLLAGE), `trabalhos/${name}-560.webp`, 560, { extract: box }));
  }

  // Isabella
  for (const w of [480, 900]) {
    report.push(await webp(src('Profissional Elegante com Bolsa Bege.png'), `img/isabella-${w}.webp`, w));
    report.push(await webp(src(COLLAGE), `img/isabella-jaleco-${w === 900 ? 720 : w}.webp`, w, { extract: CROPS.isabellaJaleco }));
  }
  report.push(await webp(src('baixados.png'), 'img/espaco-estante-376.webp', 376, { quality: 82 }));

  // Logo
  for (const w of [480, 960]) report.push(await webp(src(LOGO), `brand/logo-${w}.webp`, w, { quality: 85 }));
  for (const w of [96, 192]) report.push(await webp(src(LOGO), `brand/logo-mark-${w}.webp`, w, { extract: LOGO_MARK, quality: 88 }));

  // Favicons (monograma sobre fundo chocolate)
  const iconOn = async (box, size, pad, bg, radius = 0) => {
    const inner = Math.round(size * (1 - pad * 2));
    const mark = await sharp(src(LOGO)).extract(box).resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
    const r = radius ? `rx="${radius}"` : '';
    const base = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="100%" height="100%" ${r} fill="${bg}"/></svg>`);
    const off = Math.round((size - inner) / 2);
    return sharp(base).composite([{ input: mark, left: off, top: off }]).png().toBuffer();
  };
  const ico = [];
  for (const s of [16, 32, 48]) ico.push(await iconOn(LOGO_IR, s, 0.04, CHOCOLATE, Math.round(s * 0.18)));
  fs.writeFileSync(out('favicon.ico'), toIco(ico, [16, 32, 48]));
  fs.writeFileSync(out('icons/apple-touch-icon.png'), await iconOn(LOGO_MARK, 180, 0.12, CHOCOLATE));
  fs.writeFileSync(out('icons/icon-192.png'), await iconOn(LOGO_MARK, 192, 0.1, CHOCOLATE, 36));
  fs.writeFileSync(out('icons/icon-512.png'), await iconOn(LOGO_MARK, 512, 0.1, CHOCOLATE, 96));
  fs.writeFileSync(out('icons/icon-maskable-512.png'), await iconOn(LOGO_MARK, 512, 0.22, CHOCOLATE));
  fs.writeFileSync(out('icons/favicon-32.png'), ico[1]);

  // og-image 1200x630: logo à esquerda + trabalho em arco à direita
  {
    const W = 1200, H = 630;
    const logo = await sharp(src(LOGO)).resize({ width: 620 }).png().toBuffer();
    const archW = 400, archH = 540;
    const archMask = Buffer.from(`<svg width="${archW}" height="${archH}"><path d="M0,${archW / 2} A${archW / 2},${archW / 2} 0 0 1 ${archW},${archW / 2} V${archH} H0 Z" fill="#fff"/></svg>`);
    const photo = await sharp(src('3.jpg')).resize(archW, archH, { fit: 'cover', position: 'centre' })
      .composite([{ input: archMask, blend: 'dest-in' }]).png().toBuffer();
    const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
      <rect width="100%" height="100%" fill="${CHOCOLATE}"/>
      <circle cx="1105" cy="95" r="34" fill="#B3123B"/><circle cx="1150" cy="150" r="16" fill="#F7C6D3"/><circle cx="80" cy="560" r="20" fill="#C99A55"/>
    </svg>`);
    await sharp(bg).composite([{ input: logo, left: 30, top: 108 }, { input: photo, left: 720, top: 45 }])
      .jpeg({ quality: 84, mozjpeg: true }).toFile(out('brand/og-image.jpg'));
    report.push({ file: 'brand/og-image.jpg', width: W, height: H, kb: Math.round(fs.statSync(out('brand/og-image.jpg')).size / 1024) });
  }

  // Vídeo: pôster (quadro final) — o mp4 tem < 4 MB, não precisa recomprimir
  const tmp = path.join(PUB, '..', '.poster-tmp.png');
  execFileSync(ffmpeg, ['-v', 'error', '-y', '-ss', '7.4', '-i', src('video.mp4'), '-frames:v', '1', tmp]);
  for (const w of [360, 720]) report.push(await webp(tmp, `video/poster-${w}.webp`, w, { quality: 74 }));
  fs.rmSync(tmp);

  console.table(report);
}

/** Monta um .ico com entradas PNG (suportado desde o Windows Vista e em todos os navegadores). */
function toIco(pngs, sizes) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  const dir = Buffer.alloc(16 * pngs.length);
  let offset = 6 + dir.length;
  pngs.forEach((png, i) => {
    const s = sizes[i];
    dir.writeUInt8(s >= 256 ? 0 : s, i * 16);
    dir.writeUInt8(s >= 256 ? 0 : s, i * 16 + 1);
    dir.writeUInt16LE(1, i * 16 + 4);
    dir.writeUInt16LE(32, i * 16 + 6);
    dir.writeUInt32LE(png.length, i * 16 + 8);
    dir.writeUInt32LE(offset, i * 16 + 12);
    offset += png.length;
  });
  return Buffer.concat([header, dir, ...pngs]);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
