// English logo for social/professional use (LinkedIn etc.):
//   mark  = the eyes of Maa Durga — two long almond eyes with kohl wings and the vertical third eye,
//           drawn as an original stylised motif (not a copy of any image or idol)
//   words = "Dear Bangali" in Cormorant Garamond Italic, outlined to paths (same face as the hero headline)
// Outputs to public/brand/logo/.
import fs from "node:fs";
import zlib from "node:zlib";
import path from "node:path";
import * as hb from "harfbuzzjs";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const out = path.join(root, "public", "brand", "logo");
fs.mkdirSync(out, { recursive: true });

const C = { wine: "#38151F", maroon: "#511E2A", gold: "#C6A15B", terracotta: "#A95F43", ivory: "#F5EBDD", parchment: "#EDE0C9", ink: "#282322" };

// ---------- font helpers (WOFF1 -> SFNT -> HarfBuzz outlines) ----------
function woffToSfnt(buf) {
  const flavor = buf.readUInt32BE(4), n = buf.readUInt16BE(12), tables = [];
  for (let i = 0; i < n; i++) {
    const o = 44 + i * 20, tag = buf.readUInt32BE(o), off = buf.readUInt32BE(o + 4), comp = buf.readUInt32BE(o + 8), orig = buf.readUInt32BE(o + 12), sum = buf.readUInt32BE(o + 16);
    let data = buf.subarray(off, off + comp); if (comp !== orig) data = zlib.inflateSync(data);
    tables.push({ tag, sum, data });
  }
  let es = 0; while ((1 << (es + 1)) <= n) es++; const sr = (1 << es) * 16;
  const h = Buffer.alloc(12 + n * 16); h.writeUInt32BE(flavor, 0); h.writeUInt16BE(n, 4); h.writeUInt16BE(sr, 6); h.writeUInt16BE(es, 8); h.writeUInt16BE(n * 16 - sr, 10);
  let off = h.length; const chunks = [h];
  tables.forEach((t, i) => { const o = 12 + i * 16; h.writeUInt32BE(t.tag, o); h.writeUInt32BE(t.sum, o + 4); h.writeUInt32BE(off, o + 8); h.writeUInt32BE(t.data.length, o + 12); const pad = (4 - (t.data.length % 4)) % 4; chunks.push(t.data, Buffer.alloc(pad)); off += t.data.length + pad; });
  return Buffer.concat(chunks);
}
function loadFont(file) {
  const s = woffToSfnt(fs.readFileSync(path.join(root, "node_modules", file)));
  const face = new hb.Face(new hb.Blob(s.buffer.slice(s.byteOffset, s.byteOffset + s.byteLength)));
  return { font: new hb.Font(face), upem: face.upem };
}
function shape({ font }, text, tracking = 0) {
  const b = new hb.Buffer(); b.addText(text); b.guessSegmentProperties(); hb.shape(font, b);
  const inf = b.getGlyphInfos(), pos = b.getGlyphPositions(); let x = 0; const parts = [];
  inf.forEach((g, i) => { const d = font.glyphToPath(g.codepoint); if (d) parts.push({ d, x: x + pos[i].xOffset, y: pos[i].yOffset }); x += pos[i].xAdvance + tracking; });
  return { parts, width: x - tracking };
}
const text = (run, size, upem, x, y, fill) => { const s = size / upem;
  return `<g fill="${fill}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(5)} ${(-s).toFixed(5)})">` + run.parts.map(p => `<path transform="translate(${p.x} ${p.y})" d="${p.d}"/>`).join("") + `</g>`; };

const italic = loadFont("@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-italic.woff");
const caps = loadFont("@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff");
const rDear = shape(italic, "Dear"), rBangali = shape(italic, "Bangali"), rSpace = italic.upem * 0.24;
const rTag = shape(caps, "OUR ROOTS · OUR HISTORY · OUR IDENTITY", 180);

// ---------- the mark: eyes of Maa Durga, in a 512 box ----------
let uid = 0;
function eyes({ white, line, iris, glint }) {
  const id = `e${++uid}`;
  const eye = "M226,296 C204,250 132,236 92,282 C128,318 192,322 226,296 Z";
  const third = "M256,124 C281,152 281,192 256,222 C231,192 231,152 256,124 Z";
  const one = `
    <path d="M232,246 C202,196 122,186 64,232 C120,200 196,208 224,252 Z" fill="${line}"/>
    <path d="${eye}" fill="${white}"/>
    <g clip-path="url(#${id}a)">
      <circle cx="164" cy="279" r="27" fill="${iris}"/>
      <circle cx="164" cy="279" r="14" fill="none" stroke="${line}" stroke-width="3.2"/>
      <circle cx="173" cy="270" r="5" fill="${glint}"/>
    </g>
    <path d="${eye}" fill="none" stroke="${line}" stroke-width="6.5" stroke-linejoin="round"/>
    <path d="M226,296 C204,250 132,236 92,282" fill="none" stroke="${line}" stroke-width="11" stroke-linecap="butt"/>
    <path d="M99,287 C78,283 62,270 46,244 C68,262 84,270 101,273 Z" fill="${line}"/>
    <path d="M221,291 C230,298 237,305 242,317 C231,310 224,305 216,300 Z" fill="${line}"/>`;
  return `<defs><clipPath id="${id}a"><path d="${eye}"/></clipPath><clipPath id="${id}b"><path d="${third}"/></clipPath></defs>
    <g>${one}</g><g transform="translate(512 0) scale(-1 1)">${one.replaceAll(`${id}a`, `${id}a`)}</g>
    <path d="${third}" fill="${white}"/>
    <g clip-path="url(#${id}b)"><circle cx="256" cy="176" r="15" fill="${iris}"/><circle cx="260" cy="170" r="3.6" fill="${glint}"/></g>
    <path d="${third}" fill="none" stroke="${line}" stroke-width="6.5" stroke-linejoin="round"/>`;
}
// mark centred in a 512 box. frame: "square" (full bleed, for avatars) | "roundel" | "none"
function mark(frame, p) {
  const bg = frame === "square"
    ? `<rect width="512" height="512" fill="url(#bgG${uid + 1})"/>`
    : frame === "roundel" ? `<circle cx="256" cy="256" r="250" fill="url(#bgG${uid + 1})"/>` : "";
  const grad = `<defs><radialGradient id="bgG${uid + 1}" cx="50%" cy="42%" r="70%"><stop offset="0" stop-color="${C.maroon}"/><stop offset="1" stop-color="${C.wine}"/></radialGradient></defs>`;
  const rings = frame === "none" ? "" : `<circle cx="256" cy="256" r="232" fill="none" stroke="${C.gold}" stroke-width="4"/><circle cx="256" cy="256" r="220" fill="none" stroke="${C.gold}" stroke-width="1.6" opacity=".7"/>`;
  return grad + bg + rings + `<g transform="translate(256 262) scale(${frame === "none" ? 1 : 0.94}) translate(-256 -222)">${eyes(p)}</g>`;
}
const onDark = { white: C.ivory, line: C.gold, iris: C.ink, glint: C.ivory };
const onLight = { white: "#FFFDF8", line: C.wine, iris: C.ink, glint: "#FFFDF8" };

// ---------- lockups ----------
function wordmark(x, baseline, size, cDear, cBangali) {
  const s = size / italic.upem;
  return { svg: text(rDear, size, italic.upem, x, baseline, cDear) + text(rBangali, size, italic.upem, x + (rDear.width + rSpace) * s, baseline, cBangali),
    width: (rDear.width + rSpace + rBangali.width) * s };
}
function horizontal({ dark, bg }) {
  const size = 230, tagSize = 40, H = 560, xT = 590;
  const w = wordmark(xT, 292, size, dark ? C.ivory : C.wine, dark ? C.gold : C.terracotta);
  const tagW = rTag.width * tagSize / caps.upem;
  const W = Math.ceil(xT + Math.max(w.width, tagW) + 70);
  const accent = dark ? C.gold : C.terracotta;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Dear Bangali"><title>Dear Bangali</title>` +
    (bg ? `<rect width="100%" height="100%" fill="${bg}"/>` : "") +
    `<g transform="translate(40 24)">${mark("roundel", onDark)}</g>` + w.svg +
    `<rect x="${xT + 6}" y="388" width="${Math.max(w.width, tagW) - 6}" height="2.5" fill="${accent}" opacity=".8"/>` +
    text(rTag, tagSize, caps.upem, xT + 6, 450, dark ? C.parchment : C.wine) + `</svg>`;
}
function stacked({ dark, bg, W = 1200 }) {
  const size = 200, tagSize = 34;
  const w0 = wordmark(0, 0, size, "", "").width, tagW = rTag.width * tagSize / caps.upem;
  const H = 1200, iconS = 560, iconY = 150;
  const w = wordmark((W - w0) / 2, 900, size, dark ? C.ivory : C.wine, dark ? C.gold : C.terracotta);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Dear Bangali"><title>Dear Bangali</title>` +
    (bg ? `<rect width="100%" height="100%" fill="${bg}"/>` : "") +
    `<g transform="translate(${(W - iconS) / 2} ${iconY}) scale(${iconS / 512})">${mark("roundel", onDark)}</g>` + w.svg +
    `<rect x="${(W - 300) / 2}" y="992" width="300" height="2.5" fill="${dark ? C.gold : C.terracotta}" opacity=".8"/>` +
    text(rTag, tagSize, caps.upem, (W - tagW) / 2, 1058, dark ? C.parchment : C.wine) + `</svg>`;
}
function icon(frame, p) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-label="Dear Bangali"><title>Dear Bangali</title>${mark(frame, p)}</svg>`;
}
function banner() { // LinkedIn page / profile cover, 1584 x 396
  const W = 1584, H = 396, size = 150, tagSize = 27;
  const w0 = wordmark(0, 0, size, "", "").width, tagW = rTag.width * tagSize / caps.upem;
  const iconS = 250, gap = 50, total = iconS + gap + Math.max(w0, tagW), x0 = W - total - 120;
  const w = wordmark(x0 + iconS + gap, 196, size, C.ivory, C.gold);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><defs><linearGradient id="bn" x1="0" x2="1"><stop offset="0" stop-color="${C.wine}"/><stop offset="1" stop-color="${C.maroon}"/></linearGradient>
    <pattern id="lat" width="44" height="44" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 22H44M22 0V44" stroke="${C.gold}" stroke-width="1" opacity=".07"/></pattern></defs>
    <rect width="${W}" height="${H}" fill="url(#bn)"/><rect width="${W}" height="${H}" fill="url(#lat)"/>
    <rect x="0" y="${H - 10}" width="${W}" height="3" fill="${C.gold}" opacity=".55"/>
    <g transform="translate(${x0} ${(H - iconS) / 2}) scale(${iconS / 512})">${mark("roundel", onDark)}</g>${w.svg}
    <rect x="${x0 + iconS + gap + 4}" y="266" width="${Math.max(w0, tagW) - 4}" height="2" fill="${C.gold}" opacity=".8"/>
    ${text(rTag, tagSize, caps.upem, x0 + iconS + gap + 4, 310, C.parchment)}</svg>`;
}

const files = {
  "dear-bangali-icon-square": [icon("square", onDark), [400, 1080]],          // LinkedIn page logo / profile photo
  "dear-bangali-icon-roundel": [icon("roundel", onDark), [1080]],             // transparent corners
  "dear-bangali-icon-mark-maroon": [icon("none", onLight), [1080]],           // eyes only, for light backgrounds
  "dear-bangali-icon-mark-gold": [icon("none", onDark), [1080]],              // eyes only, for dark backgrounds
  "dear-bangali-logo-horizontal-on-maroon": [horizontal({ dark: true, bg: C.wine }), [2400]],
  "dear-bangali-logo-horizontal-on-parchment": [horizontal({ dark: false, bg: C.ivory }), [2400]],
  "dear-bangali-logo-horizontal-transparent-dark-text": [horizontal({ dark: false }), [2400]],
  "dear-bangali-logo-horizontal-transparent-light-text": [horizontal({ dark: true }), [2400]],
  "dear-bangali-logo-stacked-on-maroon": [stacked({ dark: true, bg: C.wine }), [1200]],
  "dear-bangali-logo-stacked-on-parchment": [stacked({ dark: false, bg: C.ivory }), [1200]],
  "dear-bangali-linkedin-banner": [banner(), [1584]],
};
for (const [name, [svg, widths]] of Object.entries(files)) {
  fs.writeFileSync(path.join(out, `${name}.svg`), svg);
  for (const w of widths) {
    const suffix = widths.length > 1 ? `-${w}` : "";
    await sharp(Buffer.from(svg), { density: 300 }).resize({ width: w }).png().toBuffer().then(b => fs.writeFileSync(path.join(out, `${name}${suffix}.png`), b));
  }
}
console.log("wrote", Object.keys(files).length, "logo variants to public/brand/logo/");
