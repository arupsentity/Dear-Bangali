// Generates the Dear Bangali wordmark (ডিয়ার বাঙালি) as outlined SVG paths + PNG.
// Text is shaped with HarfBuzz so Bengali vowel signs (ি, া) and conjunct forms are
// positioned exactly as the font intends — no glyph distortion, no live-font dependency.
import fs from "node:fs";
import zlib from "node:zlib";
import path from "node:path";
import * as hb from "harfbuzzjs";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const out = path.join(root, "public", "brand");
fs.mkdirSync(out, { recursive: true });

// Minimal WOFF 1.0 -> SFNT decoder (Fontsource ships WOFF; HarfBuzz wants SFNT).
function woffToSfnt(buf) {
  if (buf.readUInt32BE(0) !== 0x774f4646) throw new Error("not WOFF");
  const flavor = buf.readUInt32BE(4), numTables = buf.readUInt16BE(12);
  const tables = [];
  for (let i = 0; i < numTables; i++) {
    const o = 44 + i * 20;
    const tag = buf.readUInt32BE(o), off = buf.readUInt32BE(o + 4), comp = buf.readUInt32BE(o + 8),
      orig = buf.readUInt32BE(o + 12), sum = buf.readUInt32BE(o + 16);
    let data = buf.subarray(off, off + comp);
    if (comp !== orig) data = zlib.inflateSync(data);
    tables.push({ tag, sum, data });
  }
  let es = 0; while ((1 << (es + 1)) <= numTables) es++;
  const sr = (1 << es) * 16;
  const header = Buffer.alloc(12 + numTables * 16);
  header.writeUInt32BE(flavor, 0); header.writeUInt16BE(numTables, 4);
  header.writeUInt16BE(sr, 6); header.writeUInt16BE(es, 8); header.writeUInt16BE(numTables * 16 - sr, 10);
  let offset = header.length; const chunks = [header];
  tables.forEach((t, i) => {
    const o = 12 + i * 16;
    header.writeUInt32BE(t.tag, o); header.writeUInt32BE(t.sum, o + 4);
    header.writeUInt32BE(offset, o + 8); header.writeUInt32BE(t.data.length, o + 12);
    const pad = (4 - (t.data.length % 4)) % 4;
    chunks.push(t.data, Buffer.alloc(pad)); offset += t.data.length + pad;
  });
  return Buffer.concat(chunks);
}

function loadFont(file) {
  const sfnt = woffToSfnt(fs.readFileSync(path.join(root, "node_modules", file)));
  const ab = sfnt.buffer.slice(sfnt.byteOffset, sfnt.byteOffset + sfnt.byteLength);
  const face = new hb.Face(new hb.Blob(ab));
  return { face, font: new hb.Font(face), upem: face.upem };
}

// Shape a string; return path data (y flipped) + advance width, in font units.
function shapeToPaths({ font }, text, { tracking = 0 } = {}) {
  const buf = new hb.Buffer();
  buf.addText(text); buf.guessSegmentProperties();
  hb.shape(font, buf);
  const infos = buf.getGlyphInfos(), pos = buf.getGlyphPositions();
  let x = 0; const parts = [];
  infos.forEach((g, i) => {
    const d = font.glyphToPath(g.codepoint);
    const p = pos[i];
    if (d) parts.push({ d, x: x + p.xOffset, y: p.yOffset });
    x += p.xAdvance + (tracking && pos[i].xAdvance ? tracking : 0);
  });
  return { parts, width: x - tracking };
}

const bn = loadFont("@fontsource/noto-serif-bengali/files/noto-serif-bengali-bengali-700-normal.woff");
const en = loadFont("@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff");

const main = shapeToPaths(bn, "ডিয়ার বাঙালি");
const sub = shapeToPaths(en, "DEAR BANGALI", { tracking: 260 });

// Layout in font units of the Bengali face. Bengali matra line sits high; ascenders of ি
// rise above it, so give generous headroom.
const pad = 160;
const bnAscent = 1180, bnDescent = 420; // safe bounds for Noto Serif Bengali Bold incl. ি loop
const subScale = 0.34;                   // English line relative size
const subGap = 120;
const W = Math.ceil(Math.max(main.width, sub.width * subScale) + pad * 2);
const baselineMain = pad + bnAscent;
const baselineSub = baselineMain + bnDescent + subGap + 700 * subScale;
const H = Math.ceil(baselineSub + 220 * subScale + pad);

const g = (layer, scale, x0, y0, fill) =>
  `<g fill="${fill}" transform="translate(${x0} ${y0}) scale(${scale} ${-scale})">` +
  layer.parts.map(p => `<path transform="translate(${p.x} ${p.y})" d="${p.d}"/>`).join("") + `</g>`;

function svg({ fg, accent, bg, withSub = true, withRule = true }) {
  const xMain = (W - main.width) / 2;
  const xSub = (W - sub.width * subScale) / 2;
  const h = withSub ? H : Math.ceil(baselineMain + bnDescent + pad / 2);
  const ruleY = baselineMain + bnDescent - 40;
  const rule = withRule && withSub
    ? `<g fill="${accent}"><rect x="${W / 2 - 520}" y="${ruleY}" width="400" height="10"/><rect x="${W / 2 + 120}" y="${ruleY}" width="400" height="10"/><rect x="${W / 2 - 34}" y="${ruleY - 29}" width="68" height="68" transform="rotate(45 ${W / 2} ${ruleY + 5})"/></g>`
    : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${h}" role="img" aria-label="ডিয়ার বাঙালি — Dear Bangali">` +
    `<title>ডিয়ার বাঙালি — Dear Bangali</title>` +
    (bg ? `<rect width="100%" height="100%" fill="${bg}"/>` : "") +
    g(main, 1, xMain, baselineMain, fg) + rule +
    (withSub ? g(sub, subScale, xSub, baselineSub, accent) : "") + `</svg>`;
}

const variants = {
  "wordmark-maroon": { fg: "#38151F", accent: "#A95F43" },
  "wordmark-ivory": { fg: "#F5EBDD", accent: "#C6A15B" },
  "wordmark-gold": { fg: "#C6A15B", accent: "#EDE0C9" },
  "wordmark-maroon-on-parchment": { fg: "#38151F", accent: "#A95F43", bg: "#F5EBDD" },
  "wordmark-ivory-on-maroon": { fg: "#F5EBDD", accent: "#C6A15B", bg: "#38151F" },
  "wordmark-bengali-only-maroon": { fg: "#38151F", accent: "#A95F43", withSub: false },
  "wordmark-bengali-only-ivory": { fg: "#F5EBDD", accent: "#C6A15B", withSub: false },
};
for (const [name, v] of Object.entries(variants)) {
  const s = svg(v);
  fs.writeFileSync(path.join(out, `${name}.svg`), s);
  await sharp(Buffer.from(s)).resize({ width: 2400 }).png().toFile(path.join(out, `${name}.png`));
}
// Header use: paths only, currentColor so CSS controls light/dark.
fs.writeFileSync(path.join(root, "src", "components", "brand", "wordmark-paths.json"), JSON.stringify({
  width: W, mainHeight: Math.ceil(baselineMain + bnDescent + pad / 2), height: H,
  main: { x: (W - main.width) / 2, y: baselineMain, parts: main.parts },
  sub: { x: (W - sub.width * subScale) / 2, y: baselineSub, scale: subScale, parts: sub.parts },
}));
// Open Graph default image
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs><radialGradient id="r" cx="50%" cy="40%" r="70%"><stop offset="0" stop-color="#511E2A"/><stop offset="1" stop-color="#2a0f17"/></radialGradient></defs>
<rect width="1200" height="630" fill="url(#r)"/>
<rect x="28" y="28" width="1144" height="574" fill="none" stroke="#C6A15B" stroke-opacity=".55" stroke-width="2"/>
<rect x="40" y="40" width="1120" height="550" fill="none" stroke="#C6A15B" stroke-opacity=".25" stroke-width="1"/>
<svg x="200" y="120" width="800" height="320" viewBox="0 0 ${W} ${H}">${svg({ fg: "#F5EBDD", accent: "#C6A15B" }).replace(/^<svg[^>]*>|<\/svg>$/g, "")}</svg>
<text x="600" y="520" text-anchor="middle" font-family="Georgia, serif" font-size="30" letter-spacing="4" fill="#EDE0C9">OUR ROOTS · OUR HISTORY · OUR IDENTITY</text></svg>`;
await sharp(Buffer.from(og)).png().toFile(path.join(root, "public", "og-default.png"));
console.log("wordmark built", { W, H, mainWidth: main.width, glyphs: main.parts.length });

// Tight bounds for header/inline use: render 1:1 and trim to measure the ink box.
{
  const s = svg({ fg: "#000", accent: "#000", withSub: false });
  const { info } = await sharp(Buffer.from(s)).flatten({ background: "#fff" }).trim({ threshold: 10 }).toBuffer({ resolveWithObject: true });
  const m = 30;
  const box = { x: -info.trimOffsetLeft - m, y: -info.trimOffsetTop - m, w: info.width + 2 * m, h: info.height + 2 * m };
  const pj = path.join(root, "src", "components", "brand", "wordmark-paths.json");
  const j = JSON.parse(fs.readFileSync(pj, "utf8")); j.tight = box; fs.writeFileSync(pj, JSON.stringify(j));
  for (const [name, fg] of [["wordmark-tight-maroon", "#38151F"], ["wordmark-tight-ivory", "#F5EBDD"]]) {
    fs.writeFileSync(path.join(out, `${name}.svg`), svg({ fg, accent: fg, withSub: false })
      .replace(/viewBox="[^"]+"/, `viewBox="${box.x} ${box.y} ${box.w} ${box.h}"`));
  }
  console.log("tight box", box);
}
