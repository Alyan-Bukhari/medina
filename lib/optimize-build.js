// Runs after every build: responsive WebP images and minified scripts.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import sharp from 'sharp';
import { transformWithEsbuild } from 'vite';

const WIDTHS = [360, 480, 640, 760, 960, 1280, 1600, 1920];
// How wide each kind of image is shown, so phones never download desktop sizes.
const RULES = [
  [/wordmark-mark/, '24px', [48, 96]],
  [/footer-logo/, '176px', [176, 352, 528]],
  [/hero-fallback/, '(max-aspect-ratio: 10 / 11) 100vw, 58vw', [480, 780, 1080]],
  [/blog-cover/, '(max-width: 1280px) 94vw, 1200px'],
  [/hp-card/, '(max-width: 560px) 90vw, 300px'],
  [/folio-card/, '(max-width: 700px) 90vw, (max-width: 1100px) 46vw, 400px']
];
const DEFAULT_SIZES = '(max-width: 900px) 92vw, 46vw';

export async function optimizeBuild(dist) {
  const files = [];
  (function walk(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) { if (!['images', 'assets', 'js', 'css'].includes(e.name)) walk(p); }
      else if (e.name.endsWith('.html')) files.push(p);
    }
  })(dist);
  const outDir = path.join(dist, 'assets', 'opt');
  fs.mkdirSync(outDir, { recursive: true });

  const made = new Map();
  // The homepage hero also gets AVIF, roughly half the size of WebP, with a preload hint.
  async function heroAvif(file) {
    const set = [];
    for (const w of [480, 780, 1080]) {
      const source = fs.readFileSync(file);
      const hash = crypto.createHash('sha1').update(source).update('avif50-' + w).digest('hex').slice(0, 10);
      const name = 'hero-' + w + '-' + hash + '.avif';
      await sharp(source).resize({ width: w }).avif({ quality: 50, effort: 6 }).toFile(path.join(outDir, name));
      set.push('/assets/opt/' + name + ' ' + w + 'w');
    }
    return set.join(', ');
  }
  async function variant(file, width) {
    // The hero sits behind a dark gradient and is the first thing phones wait for.
    const quality = /hero-poster/.test(file) && width < 1080 ? 62 : 74;
    const key = file + '@' + width;
    if (!made.has(key)) made.set(key, (async () => {
      const source = fs.readFileSync(file);
      const hash = crypto.createHash('sha1').update(source).update('q' + quality + '-' + width).digest('hex').slice(0, 10);
      const name = path.basename(file).replace(/\.\w+$/, '').replace(/[^\w-]/g, '') + '-' + width + '-' + hash + '.webp';
      await sharp(source).rotate().resize({ width, withoutEnlargement: true }).webp({ quality, effort: 5 }).toFile(path.join(outDir, name));
      return '/assets/opt/' + name;
    })());
    return made.get(key);
  }

  for (const file of files) {
    let html = fs.readFileSync(file, 'utf8');
    const tags = [...html.matchAll(/<img\b[^>]*>/g)];
    let out = '', last = 0;
    for (const m of tags) {
      const tag = m[0];
      out += html.slice(last, m.index); last = m.index + tag.length;
      const src = tag.match(/\ssrc="([^"]+\.(?:jpe?g|png))"/)?.[1];
      // Images with an id are filled in by scripts, which only set src.
      if (!src || /^(?:https?:)?\/\//.test(src) || /\sid="/.test(tag)) { out += tag; continue; }
      const local = path.join(dist, decodeURIComponent(src.replace(/^\//, '')));
      if (!fs.existsSync(local)) { out += tag; continue; }
      const context = tag + html.slice(Math.max(0, m.index - 220), m.index);
      const rule = RULES.find(([re]) => re.test(tag)) || RULES.find(([re]) => /^\/(?:hp|folio)-card/.test(String(re)) && re.test(context));
      const natural = (await sharp(local).metadata()).width;
      let widths = (rule?.[2] || WIDTHS).filter(w => w < natural);
      if (natural <= 1920 && !rule?.[2]) widths.push(natural);
      if (!widths.length || (rule?.[2] && natural <= rule[2].at(-1) && !widths.includes(natural))) widths.push(natural);
      const set = [];
      for (const w of [...new Set(widths)]) set.push((await variant(local, w)) + ' ' + w + 'w');
      const clean = tag.replace(/\s(?:srcset|sizes)="[^"]*"/g, '');
      out += clean.replace(/<img\b/, `<img srcset="${set.join(', ')}" sizes="${rule?.[1] || DEFAULT_SIZES}"`);
    }
    html = out + html.slice(last);
    const hero = html.match(/<img\b[^>]*hero-fallback[^>]*>/)?.[0];
    if (hero) {
      const sizes = hero.match(/sizes="([^"]+)"/)[1];
      const set = await heroAvif(path.join(dist, hero.match(/\ssrc="\/?([^"]+)"/)[1]));
      html = html.replace(hero, `<picture><source type="image/avif" srcset="${set}" sizes="${sizes}">${hero}</picture>`)
        .replace(/(<meta name="viewport"[^>]*>)/, `$1\n  <link rel="preload" as="image" type="image/avif" imagesrcset="${set}" imagesizes="${sizes}" fetchpriority="high">`);
    }
    fs.writeFileSync(file, html);
  }

  for (const name of fs.readdirSync(path.join(dist, 'js')).filter(n => n.endsWith('.js'))) {
    const p = path.join(dist, 'js', name);
    const { code } = await transformWithEsbuild(fs.readFileSync(p, 'utf8'), name, { minify: true, sourcemap: false, target: 'es2019' });
    fs.writeFileSync(p, code);
  }
}
