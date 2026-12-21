// Builds the SVG graphics for the profile README.
// No dependencies: run with `node tools/build-assets.mjs` from the repo root.
// Every themed graphic is written twice (…-light.svg / …-dark.svg) so the
// README can switch with <picture> and prefers-color-scheme, like GitHub does.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "assets", "readme");
mkdirSync(OUT, { recursive: true });

// GitHub's own Primer colours, so the graphics sit naturally on the page.
const THEMES = {
  light: {
    card: "#f6f8fa", border: "#d0d7de", text: "#1f2328", muted: "#59636e",
    purple: "#8250df", blue: "#0969da", green: "#1a7f37",
    glowA: "#8250df", glowB: "#0969da", glowOpacity: 0.10, chip: "#ffffff",
  },
  dark: {
    card: "#151b23", border: "#3d444d", text: "#f0f6fc", muted: "#9198a1",
    purple: "#ab7df8", blue: "#4493f8", green: "#3fb950",
    glowA: "#ab7df8", glowB: "#4493f8", glowOpacity: 0.16, chip: "#0d1117",
  },
};

const FONT = `-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif`;
const MONO = `ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace`;

// Rough text width, good enough to size pills (system fonts vary a little).
const textWidth = (text, size) => [...text].length * size * 0.56;

const escapeXml = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function svg(width, height, label, body, style = "") {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(label)}">
<title>${escapeXml(label)}</title>
<style>
  text { font-family: ${FONT}; }
  .mono { font-family: ${MONO}; }
  ${style}
  @media (prefers-reduced-motion: reduce) { * { animation: none !important; } }
</style>
${body}
</svg>
`;
}

function write(name, content) {
  writeFileSync(join(OUT, name), content);
  console.log("wrote assets/readme/" + name);
}

// ── Shared shapes ────────────────────────────────────────────────────────────

// The jellyqda jellyfish, drawn around (0,0), about 64 px tall at scale 1.
function jellyfish(color, { animated = false } = {}) {
  const sway = animated ? ` class="tentacles"` : "";
  return `<g>
  <path d="M-30 -6a30 28 0 0 1 60 0c0 4-2.4 6-5.6 6h-48.8c-3.2 0-5.6-2-5.6-6Z" fill="${color}"/>
  <path d="M-18 -16a14 10 0 0 1 12-6" stroke="#fff" stroke-opacity=".45" stroke-width="3.5" stroke-linecap="round" fill="none"/>
  <g${sway}>
    <path d="M-20 4c0 11-5.5 15-5.5 22M-7 5c0 11 3.6 15 0 25M7 5c0 11-3.6 15 0 25M20 4c0 11 5.5 15 5.5 22" stroke="${color}" stroke-width="5" stroke-linecap="round" fill="none"/>
  </g>
</g>`;
}

const ICONS = {
  glassbox: (c) => `<path d="M17 3.5 29.5 10.5v13L17 30.5 4.5 23.5v-13L17 3.5z" fill="none" stroke="${c}" stroke-width="2.4" stroke-linejoin="round"/><path d="M4.5 10.5 17 17.5l12.5-7M17 17.5v13" fill="none" stroke="${c}" stroke-width="2.4" stroke-linejoin="round"/>`,
  // The ValidFOSS quill, from its logo (drawn in a 64 px box, scaled to 34 px).
  validfoss: (c) => `<g transform="scale(0.53)"><g transform="translate(-5.55 -12.73) scale(0.3339)" fill="${c}"><path d="M31.4 195.4C90.4 55 175.7 48.3 192.7 50.3c17 2.1-56.4 23-31.4 21.4 24.9-1.5-41.3 21.3-27.2 23.7 32.4 5.4-4.2 3.5-46 37.7-41.7 34.2-64.7 81.2-56.7 62.2z"/><path d="M86.9 197.6c13-12.5 57.8-20 89.2-22.6 0 0-38.1-17-69.1-6.9-31 10-28.9 47.1-77.3 33.8 43.4 31.7 44.2 8.2 57.3-4.3z"/><circle cx="192" cy="168" r="11"/></g></g>`,
  clearfoss: (c) => `<circle cx="14.5" cy="14.5" r="8.5" fill="none" stroke="${c}" stroke-width="2.6"/><path d="M20.8 20.8 29 29" stroke="${c}" stroke-width="3.2" stroke-linecap="round"/>`,
};

// A small pill with text, used for tags and facts.
function pill(x, y, text, color, t, { size = 12, filled = false } = {}) {
  const w = Math.round(textWidth(text, size) + 22);
  const h = size + 12;
  const fill = filled ? color : t.chip;
  const ink = filled ? "#ffffff" : color;
  return {
    width: w,
    svg: `<g transform="translate(${x} ${y})">
  <rect width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${color}" stroke-opacity="${filled ? 0 : 0.55}"/>
  <text x="${w / 2}" y="${h / 2 + size * 0.36}" text-anchor="middle" font-size="${size}" font-weight="500" fill="${ink}">${escapeXml(text)}</text>
</g>`,
  };
}

function pillRow(x, y, items, t, gap = 8) {
  let cx = x;
  return items
    .map(([text, color, opts]) => {
      const p = pill(cx, y, text, color, t, opts);
      cx += p.width + gap;
      return p.svg;
    })
    .join("\n");
}

function glow(id, t) {
  return `<defs>
  <radialGradient id="${id}A" cx="12%" cy="20%" r="70%">
    <stop offset="0" stop-color="${t.glowA}" stop-opacity="${t.glowOpacity * 1.6}"/>
    <stop offset="1" stop-color="${t.glowA}" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="${id}B" cx="95%" cy="100%" r="65%">
    <stop offset="0" stop-color="${t.glowB}" stop-opacity="${t.glowOpacity * 1.3}"/>
    <stop offset="1" stop-color="${t.glowB}" stop-opacity="0"/>
  </radialGradient>
</defs>`;
}

function card(w, h, id, t) {
  return `${glow(id, t)}
<rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="14" fill="${t.card}" stroke="${t.border}"/>
<rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="14" fill="url(#${id}A)"/>
<rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="14" fill="url(#${id}B)"/>`;
}

// ── Header ───────────────────────────────────────────────────────────────────

function header(t) {
  const W = 840, H = 230;
  const bubbles = [
    [52, 200, 4, 0], [212, 190, 3, 1.6], [196, 214, 5, 3.1], [70, 218, 2.5, 4.4], [228, 206, 3.5, 2.2],
  ]
    .map(([x, y, r, d]) => `<circle class="bubble" style="animation-delay:${d}s" cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${t.blue}" stroke-opacity=".7" stroke-width="1.6"/>`)
    .join("\n");

  // pride + trans stripes, small and quiet
  const pride = ["#e40303", "#ff8c00", "#ffed00", "#008026", "#24408e", "#732982"];
  const trans = ["#5bcefa", "#f5a9b8", "#ffffff", "#f5a9b8", "#5bcefa"];
  const nonbinary = ["#fcf434", "#ffffff", "#9c59d1", "#2c2c2c"];
  const stripe = (colors, x0, w) =>
    colors.map((c, i) => `<rect x="${x0 + i * w}" y="0" width="${w}" height="4" fill="${c}"/>`).join("");

  const body = `${card(W, H, "hd", t)}
<g transform="translate(130 104)">
  <circle r="74" fill="${t.chip}" stroke="${t.purple}" stroke-opacity=".35" stroke-width="2"/>
  <g class="float"><g transform="translate(0 -4) scale(1.45)">${jellyfish(t.purple, { animated: true })}</g></g>
</g>
${bubbles}
<text x="248" y="88" font-size="40" font-weight="700" fill="${t.text}" letter-spacing="-.5">Hi, I'm Shelly</text>
<g transform="translate(250 102)">
  <g opacity=".95">${stripe(pride, 0, 14)}</g>
  <g transform="translate(92 0)">${stripe(trans, 0, 14)}<rect x="0" y="0" width="70" height="4" fill="none" stroke="${t.border}" stroke-width=".6"/></g>
  <g transform="translate(170 0)">${stripe(nonbinary, 0, 14)}<rect x="0" y="0" width="56" height="4" fill="none" stroke="${t.border}" stroke-width=".6"/></g>
</g>
<text x="248" y="138" font-size="16" fill="${t.muted}">Free open source software · the commons (Allmende) · media education</text>
<text x="248" y="160" font-size="16" fill="${t.muted}">and practical research — with R, LaTeX and a lot of curiosity.</text>
${pillRow(248, 180, [
    ["Berlin", t.blue],
    ["queer · trans · non-binary", t.purple],
    ["M.A. Practical Research", t.green],
  ], t)}`;

  return svg(W, H, "Hi, I'm Shelly — free open source software, the commons, media education and practical research. Berlin. Queer, trans and non-binary.", body, `
  .float { animation: float 6s ease-in-out infinite; }
  .tentacles { transform-box: fill-box; transform-origin: 50% 0; animation: sway 3s ease-in-out infinite; }
  .bubble { animation: rise 6s ease-in infinite; opacity: 0; }
  @keyframes float { 0%,100% { transform: translateY(4px); } 50% { transform: translateY(-6px); } }
  @keyframes sway  { 0%,100% { transform: skewX(4deg); } 50% { transform: skewX(-4deg); } }
  @keyframes rise  { 0% { transform: translateY(0); opacity: 0; } 15% { opacity: 1; } 100% { transform: translateY(-170px); opacity: 0; } }`);
}

// ── Project cards ────────────────────────────────────────────────────────────

// Three cards sit side by side in the README (width 32% each), so a card is narrow:
// icon and title on top, the tag below the title, then the project's question and
// three short lines.
function projectCard(t, { id, title, tag, color, icon, question, lines }) {
  const W = 280, H = 196;
  const c = t[color];
  const tagPill = pill(62, 52, tag, c, t, { size: 11 });
  const body = `${card(W, H, id, t)}
<g transform="translate(20 20)">${ICONS[icon](c)}</g>
<text x="62" y="40" font-size="19" font-weight="700" fill="${t.text}">${escapeXml(title)}</text>
${tagPill.svg}
<text x="20" y="112" font-size="13.5" font-weight="600" fill="${c}">${escapeXml(question)}</text>
${lines.map((l, i) => `<text x="20" y="${138 + i * 19}" font-size="13" fill="${t.muted}">${escapeXml(l)}</text>`).join("\n")}`;
  return svg(W, H, `${title} — ${tag}. ${question} ${lines.join(" ")}`, body);
}

// The three sister projects, one question each about free software built with AI.
const PROJECTS = [
  {
    file: "glassbox", id: "gb", title: "Glass Box", tag: "transparency", color: "purple", icon: "glassbox",
    question: "Can I look inside?",
    lines: ["Open code, public history,", "honest AI disclosure.", "Maxim → Plus → Excellent."],
  },
  {
    file: "clearfoss", id: "cf", title: "ClearFOSS", tag: "readability", color: "blue", icon: "clearfoss",
    question: "Can I understand what I see?",
    lines: ["Eight criteria for readable code:", "guidelines, AI system prompt", "and a repo check."],
  },
  {
    file: "validfoss", id: "vf", title: "ValidFOSS", tag: "validity", color: "green", icon: "validfoss",
    question: "Can I rely on it, now and later?",
    lines: ["Seven criteria for checkable code:", "sources, tests and a human", "who reviews AI changes."],
  },
];

// ── jellyqda (wide card) ─────────────────────────────────────────────────────

function jellyqdaCard(t) {
  const W = 840, H = 200;
  const body = `${card(W, H, "jq", t)}
<g transform="translate(72 92) scale(.8)" class="float">${jellyfish(t.blue, { animated: true })}</g>
<text x="128" y="58" font-size="26" font-weight="700" fill="${t.text}">jellyqda</text>
<text x="246" y="58" font-size="15" fill="${t.muted}">Qualitative data analysis in R &amp; RStudio</text>
<text x="128" y="90" font-size="14.5" fill="${t.muted}">Coding with codebooks &amp; memos, Mayring-style summaries, intercoder reliability</text>
<text x="128" y="111" font-size="14.5" fill="${t.muted}">(Cohen's κ, Krippendorff's α, Brennan &amp; Prediger), REFI-QDA import/export, audit trail.</text>
${pillRow(128, 134, [
    ["free", t.green],
    ["fully offline", t.green],
    ["MIT licence", t.blue],
    ["REFI-QDA .qdpx", t.blue],
    ["built with AI, openly documented", t.purple],
  ], t)}
<text x="128" y="182" font-size="12" fill="${t.muted}" font-style="italic">AI helped build it — it is never used to analyse your data.</text>`;
  return svg(W, H, "jellyqda — qualitative data analysis in R and RStudio: free, fully offline, MIT licensed. Coding, memos, Mayring summaries, intercoder reliability, REFI-QDA import and export, audit trail. Built with AI, openly documented, never used to analyse data.", body, `
  .float { animation: float 6s ease-in-out infinite; }
  .tentacles { transform-box: fill-box; transform-origin: 50% 0; animation: sway 3s ease-in-out infinite; }
  @keyframes float { 0%,100% { transform: translate(72px, 94px) scale(.8); } 50% { transform: translate(72px, 86px) scale(.8); } }
  @keyframes sway  { 0%,100% { transform: skewX(4deg); } 50% { transform: skewX(-4deg); } }`);
}

// ── Toolbox strip ────────────────────────────────────────────────────────────

const TOOLS = [
  ["R", (x) => `<circle cx="${x + 13}" cy="13" r="12" fill="#276DC3"/><text x="${x + 13}" y="18.5" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">R</text>`],
  ["LaTeX", (x) => `<rect x="${x + 1}" y="1" width="24" height="24" rx="6" fill="#008080"/><text x="${x + 13}" y="17.5" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff" font-family="Georgia, serif">TeX</text>`],
  ["Markdown", (x, t) => `<rect x="${x}" y="4" width="26" height="18" rx="4" fill="none" stroke="${t.muted}" stroke-width="2"/><path d="M${x + 5} 17v-8l3.5 4 3.5-4v8M${x + 18} 9v7m-3-3 3 3.5 3-3.5" stroke="${t.muted}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`],
  ["Git", (x) => `<rect x="${x + 5}" y="5" width="16" height="16" rx="3" transform="rotate(45 ${x + 13} 13)" fill="#F05032"/><circle cx="${x + 13}" cy="8.5" r="1.8" fill="#fff"/><circle cx="${x + 13}" cy="17.5" r="1.8" fill="#fff"/><circle cx="${x + 17.5}" cy="13" r="1.8" fill="#fff"/><path d="M${x + 13} 8.5v9M${x + 13} 9.5l4.5 3.5" stroke="#fff" stroke-width="1.4"/>`],
  ["Hugo", (x) => `<path d="M${x + 13} 1l11 6.5v11L${x + 13} 25 ${x + 2} 18.5v-11z" fill="#FF4088"/><text x="${x + 13}" y="17.5" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">H</text>`],
  ["SQLite", (x) => `<ellipse cx="${x + 13}" cy="6" rx="10" ry="4" fill="#0F80CC"/><path d="M${x + 3} 6v14c0 2.2 4.5 4 10 4s10-1.8 10-4V6c0 2.2-4.5 4-10 4S${x + 3} 8.2 ${x + 3} 6z" fill="#0F80CC"/><path d="M${x + 3} 13c0 2.2 4.5 4 10 4s10-1.8 10-4" stroke="#fff" stroke-opacity=".6" stroke-width="1.3" fill="none"/>`],
];

function toolbox(t) {
  const W = 840, H = 76;
  const slot = (W - 48) / TOOLS.length;
  const items = TOOLS.map(([name, draw], i) => {
    const labelW = textWidth(name, 14);
    const groupW = 26 + 10 + labelW;
    const x = 24 + i * slot + (slot - groupW) / 2;
    return `<g transform="translate(0 25)">${draw(x, t)}<text x="${x + 36}" y="18" font-size="14" font-weight="600" fill="${t.text}">${name}</text></g>`;
  }).join("\n");
  const body = `${card(W, H, "tb", t)}\n${items}`;
  return svg(W, H, "Toolbox: R, LaTeX, Markdown, Git, Hugo, SQLite", body);
}

// ── Footer wave ──────────────────────────────────────────────────────────────

function footer(t) {
  const W = 840, H = 70;
  const wave = (y, amp, color, op, cls) =>
    `<path class="${cls}" d="M-840 ${y} ${Array.from({ length: 12 }, (_, i) => `q 70 ${i % 2 ? amp : -amp} 140 0`).join(" ")} V ${H} H -840 Z" fill="${color}" fill-opacity="${op}"/>`;
  const body = `${wave(34, 12, t.blue, 0.10, "w1")}
${wave(44, 9, t.purple, 0.12, "w2")}
<g transform="translate(420 30) scale(.32)">${jellyfish(t.purple)}</g>`;
  return svg(W, H, "Waves with a small jellyfish", body, `
  .w1 { animation: drift 14s linear infinite; }
  .w2 { animation: drift 9s linear infinite reverse; }
  @keyframes drift { from { transform: translateX(0); } to { transform: translateX(280px); } }`);
}

// ── Social badges (one version, readable on light and dark) ──────────────────

const SOCIAL = [
  ["mastodon", "Mastodon", "#6364FF", `<path d="M11.2 4.4c-.2-1.4-1.4-2.4-2.8-2.6C8.1 1.7 7 1.6 5.6 1.6h0c-1.4 0-1.7.1-2 .2C2.2 2 1 3 .8 4.4.7 5.1.7 5.8.7 6.4c0 .9.1 1.8.2 2.7.1.6.4 1.2.8 1.7.5.5 1.1.8 1.8 1 .8.2 1.7.3 2.5.3l1.6-.1v-1.2s-.7.2-1.6.2c-.9 0-1.8-.1-2-1.2v-.4c.7.2 1.4.2 2 .2h.6c.9 0 1.8-.1 2.6-.3 1.4-.3 2.4-1.2 2.6-2.4.2-.9.2-2.2.2-2.4v-.1z" fill="#fff" transform="translate(2 1.5)"/><path d="M9.6 5.5v3H8.4V5.6c0-.6-.3-.9-.8-.9-.5 0-.8.4-.8 1.1v1.6H5.6V5.8c0-.7-.3-1.1-.8-1.1s-.8.3-.8.9v2.9H2.8v-3c0-.6.2-1.1.5-1.4.3-.4.8-.5 1.3-.5.6 0 1 .2 1.3.7l.3.5.3-.5c.3-.5.7-.7 1.3-.7.5 0 .9.2 1.3.5.3.3.5.8.5 1.4z" fill="#6364FF" transform="translate(2 1.5)"/>`],
  ["bluesky", "Bluesky", "#0285FF", `<path d="M8 6C6 3 2.5 2 1.5 3.5 1 6 3 8.5 6.5 9 4 9.5 3 11 3.5 12.5 4.5 14.5 7 13 8 10.5 9 13 11.5 14.5 12.5 12.5 13 11 12 9.5 9.5 9 13 8.5 15 6 14.5 3.5 13.5 2 11 6Z" fill="#fff"/>`],
  ["orcid", "ORCID", "#A6CE39", `<circle cx="8" cy="8" r="7" fill="#fff"/><text x="8" y="11" text-anchor="middle" font-size="7" font-weight="700" fill="#A6CE39">iD</text>`],
  ["email", "Email", "#57606a", `<rect x="1.5" y="3.5" width="13" height="9" rx="1.5" fill="none" stroke="#fff" stroke-width="1.5"/><path d="m2 4.5 6 4.5 6-4.5" fill="none" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/>`],
];

function socialBadge([, label, color, icon]) {
  const H = 32, size = 14;
  const W = Math.round(14 + 16 + 8 + textWidth(label, size) + 16);
  const body = `<rect width="${W}" height="${H}" rx="8" fill="${color}"/>
<g transform="translate(14 8)">${icon}</g>
<text x="38" y="21" font-size="${size}" font-weight="600" fill="#fff">${label}</text>`;
  return svg(W, H, label, body);
}

// ── Write everything ─────────────────────────────────────────────────────────

for (const [mode, t] of Object.entries(THEMES)) {
  write(`header-${mode}.svg`, header(t));
  for (const p of PROJECTS) write(`${p.file}-${mode}.svg`, projectCard(t, p));
  write(`jellyqda-${mode}.svg`, jellyqdaCard(t));
  write(`toolbox-${mode}.svg`, toolbox(t));
  write(`footer-${mode}.svg`, footer(t));
}
for (const s of SOCIAL) write(`social-${s[0]}.svg`, socialBadge(s));
