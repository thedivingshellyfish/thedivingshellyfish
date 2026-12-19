// Renders ../README.md into preview/index.html, the way GitHub shows a profile README:
// GitHub Flavored Markdown, GitHub's HTML allowlist (no style, no script, no class),
// GitHub alerts (> [!TIP]) and GitHub's own markdown CSS for light and dark.
//
//   cd preview && npm install && node render.mjs
//   then open index.html (or `npm run serve`)

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import MarkdownIt from "markdown-it";
import sanitizeHtml from "sanitize-html";

const here = dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const cssFile = (name) => readFileSync(require.resolve(`github-markdown-css/${name}`), "utf8");

// 1. Markdown → HTML (raw HTML allowed, as on GitHub)
const md = new MarkdownIt({ html: true, linkify: true });
const source = readFileSync(join(here, "..", "README.md"), "utf8");
let html = md.render(source);

// 2. Keep only what GitHub keeps. GitHub drops style, class, id, scripts and event handlers.
html = sanitizeHtml(html, {
  allowedTags: [
    "h1", "h2", "h3", "h4", "h5", "h6", "p", "br", "hr", "a", "img", "picture", "source",
    "b", "strong", "i", "em", "code", "pre", "blockquote", "ul", "ol", "li", "sub", "sup",
    "details", "summary", "div", "span", "table", "thead", "tbody", "tr", "th", "td", "kbd", "del",
  ],
  allowedAttributes: {
    a: ["href", "title"],
    img: ["src", "alt", "width", "height", "align", "title"],
    source: ["srcset", "media", "type"],
    p: ["align"], div: ["align"], h1: ["align"], h2: ["align"], h3: ["align"],
    td: ["align"], th: ["align"],
    details: ["open"],
  },
  allowedSchemes: ["http", "https", "mailto"],
  allowedSchemesAppliedToAttributes: ["href", "src"],
  allowProtocolRelative: false,
});

// 3. GitHub alerts: <blockquote><p>[!TIP] …  →  styled callout
const ALERT_ICON = {
  note: '<path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8Zm8-6.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM6.5 7.75A.75.75 0 0 1 7.25 7h1a.75.75 0 0 1 .75.75v2.75h.25a.75.75 0 0 1 0 1.5h-2a.75.75 0 0 1 0-1.5h.25v-2h-.25a.75.75 0 0 1-.75-.75ZM8 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"/>',
  tip: '<path d="M8 1.5c-2.363 0-4 1.69-4 3.75 0 .984.424 1.625.984 2.304l.214.253c.223.264.47.556.673.848.284.411.537.896.621 1.49a.75.75 0 0 1-1.484.211c-.04-.282-.163-.547-.37-.847a8.456 8.456 0 0 0-.542-.68c-.084-.1-.173-.205-.268-.32C3.201 7.75 2.5 6.766 2.5 5.25 2.5 2.31 4.863 0 8 0s5.5 2.31 5.5 5.25c0 1.516-.701 2.5-1.328 3.259-.095.115-.184.22-.268.319-.207.245-.383.453-.541.681-.208.3-.33.565-.37.847a.751.751 0 0 1-1.485-.212c.084-.593.337-1.078.621-1.489.203-.292.45-.584.673-.848.075-.088.147-.173.213-.253.561-.679.985-1.32.985-2.304 0-2.06-1.637-3.75-4-3.75ZM5.75 12h4.5a.75.75 0 0 1 0 1.5h-4.5a.75.75 0 0 1 0-1.5ZM6 15.25a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 0 1.5h-2.5a.75.75 0 0 1-.75-.75Z"/>',
  important: '<path d="M0 1.75C0 .784.784 0 1.75 0h12.5C15.216 0 16 .784 16 1.75v9.5A1.75 1.75 0 0 1 14.25 13H8.06l-2.573 2.573A1.458 1.458 0 0 1 3 14.543V13H1.75A1.75 1.75 0 0 1 0 11.25Zm7 2.25v2.5a.75.75 0 0 0 1.5 0V4a.75.75 0 0 0-1.5 0Zm1 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"/>',
  warning: '<path d="M6.457 1.047c.659-1.234 2.427-1.234 3.086 0l6.082 11.378A1.75 1.75 0 0 1 14.082 15H1.918a1.75 1.75 0 0 1-1.543-2.575Zm1.763.707a.25.25 0 0 0-.44 0L1.698 13.132a.25.25 0 0 0 .22.368h12.164a.25.25 0 0 0 .22-.368Zm.53 3.996v2.5a.75.75 0 0 1-1.5 0v-2.5a.75.75 0 0 1 1.5 0ZM9 11a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z"/>',
  caution: '<path d="M4.47.22A.749.749 0 0 1 5 0h6c.199 0 .389.079.53.22l4.25 4.25c.141.14.22.331.22.53v6a.749.749 0 0 1-.22.53l-4.25 4.25A.749.749 0 0 1 11 16H5a.749.749 0 0 1-.53-.22L.22 11.53A.749.749 0 0 1 0 11V5c0-.199.079-.389.22-.53Z"/>',
};
html = html.replace(
  /<blockquote>\s*<p>\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*([\s\S]*?)<\/blockquote>/g,
  (_, kind, rest) => {
    const k = kind.toLowerCase();
    const title = k[0].toUpperCase() + k.slice(1);
    return `<div class="markdown-alert markdown-alert-${k}"><p class="markdown-alert-title"><svg class="octicon" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">${ALERT_ICON[k]}</svg>${title}</p><p>${rest}</div>`;
  },
);

// 4. The page lives in preview/, the images next to README.md: point relative paths one folder up.
html = html.replace(/(src|srcset)="(?!https?:|mailto:|data:|\/)([^"]+)"/g, '$1="../$2"');

// 5. Page that looks like a GitHub profile
const page = `<!doctype html>
<html lang="en" data-theme="auto">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>thedivingshellyfish · profile README preview</title>
<style id="css-light">${cssFile("github-markdown-light.css")}</style>
<style id="css-dark">${cssFile("github-markdown-dark.css")}</style>
<style>
  :root { --bg:#ffffff; --fg:#1f2328; --muted:#59636e; --border:#d0d7de; --bar:#f6f8fa; --btn:#f6f8fa; --btn-on:#ddf4ff; --btn-on-fg:#0969da; }
  html.dark { --bg:#0d1117; --fg:#f0f6fc; --muted:#9198a1; --border:#3d444d; --bar:#010409; --btn:#212830; --btn-on:#1f6feb33; --btn-on-fg:#4493f8; }
  * { box-sizing: border-box; }
  body { margin:0; background:var(--bg); color:var(--fg);
         font:14px/1.5 -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif; }
  .bar { display:flex; align-items:center; gap:16px; flex-wrap:wrap; padding:12px 24px; background:var(--bar); border-bottom:1px solid var(--border); }
  .bar strong { font-size:14px; }
  .bar .note { color:var(--muted); font-size:12px; }
  .seg { display:inline-flex; border:1px solid var(--border); border-radius:6px; overflow:hidden; }
  .seg button { background:var(--btn); color:var(--fg); border:0; padding:5px 12px; font:inherit; font-size:12px; cursor:pointer; }
  .seg button + button { border-left:1px solid var(--border); }
  .seg button[aria-pressed="true"] { background:var(--btn-on); color:var(--btn-on-fg); font-weight:600; }
  .layout { max-width:1280px; margin:0 auto; padding:24px 32px; display:grid; grid-template-columns:296px 1fr; gap:24px; }
  .layout.mobile { max-width:420px; grid-template-columns:1fr; padding:16px; }
  .side img { width:100%; max-width:296px; border-radius:50%; border:1px solid var(--border); background:var(--bg); }
  .layout.mobile .side img { width:96px; }
  .side h1 { margin:16px 0 0; font-size:24px; line-height:1.25; }
  .side .login { color:var(--muted); font-size:20px; font-weight:300; }
  .side .bio { margin-top:12px; }
  .side .meta { margin-top:12px; color:var(--muted); }
  .box { border:1px solid var(--border); border-radius:6px; padding:24px; min-width:0; }
  .box .path { font-family:ui-monospace, SFMono-Regular, Menlo, monospace; font-size:12px; color:var(--muted); margin-bottom:16px; }
  .markdown-body { background:transparent !important; }
</style>
</head>
<body>
<div class="bar">
  <strong>Profile README preview</strong>
  <span class="seg" id="theme" aria-label="Theme">
    <button data-v="auto" aria-pressed="true">Auto</button><button data-v="light">Light</button><button data-v="dark">Dark</button>
  </span>
  <span class="seg" id="width" aria-label="Width">
    <button data-v="desktop" aria-pressed="true">Desktop</button><button data-v="mobile">Mobile</button>
  </span>
  <span class="note">Rendered from README.md with GitHub's allowlist and CSS. Only this toolbar is extra.</span>
</div>

<main class="layout" id="layout">
  <aside class="side">
    <img src="../assets/jellyqda-avatar.svg" alt="">
    <h1>Shelly</h1>
    <div class="login">thedivingshellyfish</div>
    <div class="bio">Free software, the commons, media education &amp; practical research. 🪼</div>
    <div class="meta">📍 Berlin</div>
  </aside>
  <section class="box">
    <div class="path">thedivingshellyfish / README.md</div>
    <article class="markdown-body">
${html}
    </article>
  </section>
</main>

<script>
  const sources = [...document.querySelectorAll(".markdown-body picture source")];
  sources.forEach((s) => (s.dataset.media = s.getAttribute("media") || ""));
  const systemDark = matchMedia("(prefers-color-scheme: dark)");

  function applyTheme(choice) {
    const dark = choice === "dark" || (choice === "auto" && systemDark.matches);
    document.documentElement.classList.toggle("dark", dark);
    document.getElementById("css-light").disabled = dark;
    document.getElementById("css-dark").disabled = !dark;
    // <picture> follows the OS setting; when a theme is forced, pick the image ourselves.
    sources.forEach((s) => {
      const img = s.parentElement.querySelector("img");
      img.dataset.src ??= img.getAttribute("src");
      const useDark = choice === "auto" ? null : dark;
      s.setAttribute("media", useDark === null ? s.dataset.media : "not all");
      img.setAttribute("src", useDark ? s.getAttribute("srcset") : img.dataset.src);
    });
  }

  function segmented(id, onChange) {
    const seg = document.getElementById(id);
    seg.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      seg.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
      onChange(b.dataset.v);
    });
  }

  let theme = "auto";
  segmented("theme", (v) => applyTheme((theme = v)));
  segmented("width", (v) => document.getElementById("layout").classList.toggle("mobile", v === "mobile"));
  systemDark.addEventListener("change", () => applyTheme(theme));
  applyTheme(theme);
</script>
</body>
</html>
`;

writeFileSync(join(here, "index.html"), page);
console.log("wrote preview/index.html");
