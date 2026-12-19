<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Shelly Pröhl · GitHub Profile</title>
<style>
  :root {
    --bg: #0d1117;
    --panel: #161b22;
    --border: #30363d;
    --text: #e6edf3;
    --muted: #8b949e;
    --accent: #58a6ff;
    --accent2: #3fb950;
    --jelly: #d2a8ff;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, system-ui, sans-serif;
    background: var(--bg);
    color: var(--text);
    line-height: 1.6;
    padding: 24px 16px 64px;
  }
  .wrap { max-width: 880px; margin: 0 auto; }
  header {
    display: flex; gap: 20px; align-items: center; flex-wrap: wrap;
    padding: 24px; background: var(--panel); border: 1px solid var(--border);
    border-radius: 14px;
  }
  .avatar {
    width: 96px; height: 96px; border-radius: 50%; flex: 0 0 auto;
    background: radial-gradient(circle at 35% 30%, #21262d, #0d1117);
    border: 2px solid var(--jelly); display: grid; place-items: center;
  }
  h1 { font-size: 1.6rem; }
  h1 span { color: var(--muted); font-weight: 500; font-size: 1.1rem; }
  .bio { color: var(--muted); margin-top: 4px; max-width: 60ch; }
  .toolbar { display: flex; gap: 10px; margin: 16px 0 24px; flex-wrap: wrap; }
  button, .btn {
    background: #21262d; color: var(--text); border: 1px solid var(--border);
    border-radius: 8px; padding: 8px 14px; font-size: .9rem; cursor: pointer;
    text-decoration: none; display: inline-block;
  }
  button:hover, .btn:hover { border-color: var(--accent); }
  button.copied { border-color: var(--accent2); color: var(--accent2); }
  section { margin-bottom: 28px; }
  h2 {
    font-size: 1.05rem; text-transform: uppercase; letter-spacing: .08em;
    color: var(--muted); margin-bottom: 12px; border-bottom: 1px solid var(--border);
    padding-bottom: 6px;
  }
  .card {
    background: var(--panel); border: 1px solid var(--border); border-radius: 12px;
    padding: 18px 20px; margin-bottom: 14px; transition: border-color .15s, transform .15s;
  }
  .card:hover { border-color: var(--accent); transform: translateY(-2px); }
  .card .top { display: flex; align-items: center; gap: 12px; margin-bottom: 6px; }
  .icon { width: 34px; height: 34px; flex: 0 0 auto; }
  .card h3 { font-size: 1.1rem; }
  .card h3 a { color: var(--accent); text-decoration: none; }
  .card h3 a:hover { text-decoration: underline; }
  .tag { font-size: .75rem; color: var(--jelly); border: 1px solid var(--jelly); border-radius: 999px; padding: 1px 10px; }
  .card p { color: #c9d1d9; font-size: .95rem; }
  .meta { margin-top: 10px; display: flex; gap: 14px; flex-wrap: wrap; font-size: .82rem; color: var(--muted); }
  .meta a { color: var(--muted); text-decoration: none; }
  .meta a:hover { color: var(--accent); }
  .badges { display: flex; gap: 8px; flex-wrap: wrap; }
  .badge {
    display: inline-flex; align-items: center; gap: 6px;
    background: #21262d; border: 1px solid var(--border); border-radius: 6px;
    padding: 4px 10px; font-size: .82rem;
  }
  .badge .dot { width: 10px; height: 10px; border-radius: 50%; }
  footer { color: var(--muted); font-size: .85rem; text-align: center; margin-top: 32px; }
  .links { display: flex; gap: 16px; flex-wrap: wrap; }
  .links a { color: var(--accent); text-decoration: none; font-size: .95rem; }
  .links a:hover { text-decoration: underline; }
  pre {
    background: #010409; border: 1px solid var(--border); border-radius: 10px;
    padding: 14px; overflow-x: auto; font-size: .8rem; display: none;
  }
  pre.open { display: block; margin-top: 16px; }
</style>
</head>
<body>
<div class="wrap">

  <header>
    <div class="avatar" aria-hidden="true">
      <svg width="56" height="56" viewBox="0 0 32 32" aria-hidden="true">
        <path d="M5 16a11 11 0 0 1 22 0c0 1.2-.8 2-2 2H7c-1.2 0-2-.8-2-2Z" fill="#d2a8ff"></path>
        <path d="M9.5 20c0 4-2 5.5-2 8M14 20c0 4 1.4 5.5 0 9M18 20c0 4-1.4 5.5 0 9M22.5 20c0 4 2 5.5 2 8" stroke="#d2a8ff" stroke-width="2" stroke-linecap="round" fill="none"></path>
      </svg>
    </div>
    <div>
      <h1>Shelly Pröhl 🏳️‍🌈 <span>@thedivingshellyfish</span></h1>
      <p class="bio">From Berlin · queer ⚧️ 💞 <svg width="18" height="12" viewBox="0 0 18 12" style="vertical-align:-1px" aria-label="non-binary flag"><defs><clipPath id="nbwave"><path d="M0 0h18c-2 2 2 4 0 6s2 4 0 6H0z"/></clipPath></defs><g clip-path="url(#nbwave)"><rect width="18" height="3" fill="#FCF434"/><rect y="3" width="18" height="3" fill="#fff"/><rect y="6" width="18" height="3" fill="#9C59D1"/><rect y="9" width="18" height="3" fill="#2C2C2C"/></g></svg> · I enjoy free open source software and the culture behind it · commons (Allmende) · media education · M.A. Practical Research in Social Work and Early Education · R, LaTeX, science/research — growing, learning, getting really good. 🌱</p>
    </div>
  </header>

  <div class="toolbar">
    <button id="copyBtn">📋 Copy README markdown</button>
    <button id="rawBtn">👁 Show raw markdown</button>
    <span id="copied" style="color:var(--accent2);font-size:.85rem;align-self:center"></span>
  </div>

  <section>
    <h2>Currently thinking about</h2>
    <div class="card">
      <p><strong>The red thread: software that belongs to people.</strong></p>
      <p style="margin-top:8px">I care about the <strong>commons (Allmende)</strong> — things we build and maintain together. I work in <strong>media education</strong> and study <strong>practical research</strong>, so I keep asking: who is this software actually for, and does it fit their real life?</p>
      <p style="margin-top:8px"><strong>AI lowers the thresholds</strong> for exactly that: one person can now build low-threshold tools that used to need a whole team. But the harder question is what comes after the demo — <strong>sustainable maintaining</strong> of free open source projects over years, not weeks.</p>
      <p style="margin-top:8px">So I hold two things together: <strong>good craftsmanship</strong> for AI-built free open source software (readable, tested, honest), and an <strong>ethical stance</strong> (transparent about AI use, data stays local). That's why Glass Box and ClearFOSS exist — and why jellyqda is built the way it is.</p>
    </div>
  </section>

  <section>
    <h2>Projects close to my heart</h2>

    <div class="card">
      <div class="top">
        <svg class="icon" viewBox="0 0 34 34" aria-hidden="true"><path d="M17 3.5 29.5 10.5v13L17 30.5 4.5 23.5v-13L17 3.5z" fill="none" stroke="#d2a8ff" stroke-width="2.4" stroke-linejoin="round"/><path d="M4.5 10.5 17 17.5l12.5-7M17 17.5v13" fill="none" stroke="#d2a8ff" stroke-width="2.4" stroke-linejoin="round"/></svg>
        <h3><a href="https://thedivingshellyfish.github.io/glassbox/">Glass Box</a></h3>
        <span class="tag">transparency</span>
      </div>
      <p>Open criteria for software built with generative AI: open code, public history, honest AI disclosure. Three levels — Maxim → Plus → Excellent — with a check that fails on purpose if a project overclaims.</p>
      <div class="meta"><a href="https://github.com/thedivingshellyfish/glassbox">source</a></div>
    </div>

    <div class="card">
      <div class="top">
        <svg class="icon" viewBox="0 0 34 34" aria-hidden="true"><circle cx="14.5" cy="14.5" r="8.5" fill="none" stroke="#58a6ff" stroke-width="2.6"/><path d="M20.8 20.8 29 29" stroke="#58a6ff" stroke-width="3.2" stroke-linecap="round"/></svg>
        <h3><a href="https://thedivingshellyfish.github.io/clearfoss/de/index.html">ClearFOSS</a></h3>
        <span class="tag" style="color:var(--accent);border-color:var(--accent)">readability</span>
      </div>
      <p>Eight criteria for readable code in free software. Open code only matters if people can follow it — as guidelines, as a system prompt, as a repo check.</p>
      <div class="meta"><a href="https://github.com/thedivingshellyfish/clearfoss">source</a></div>
    </div>
  </section>

  <section>
    <h2>Research software I maintain</h2>
    <div class="card">
      <div class="top">
        <svg class="icon" viewBox="0 0 32 32" aria-hidden="true"><path d="M5 16a11 11 0 0 1 22 0c0 1.2-.8 2-2 2H7c-1.2 0-2-.8-2-2Z" fill="#58a6ff"></path><path d="M9.5 20c0 4-2 5.5-2 8M14 20c0 4 1.4 5.5 0 9M18 20c0 4-1.4 5.5 0 9M22.5 20c0 4 2 5.5 2 8" stroke="#58a6ff" stroke-width="2" stroke-linecap="round" fill="none"></path></svg>
        <h3><a href="https://github.com/thedivingshellyfish/jellyqda">jellyqda</a></h3>
        <span class="tag">QDA in R</span>
      </div>
      <p>Qualitative data analysis in <strong>R &amp; RStudio — free, fully offline, open source (MIT)</strong>. Coding with codebooks &amp; memos, Mayring-style summarising, intercoder reliability (Cohen's κ, Krippendorff's α, Brennan &amp; Prediger), REFI-QDA (.qdpx) import/export, audit trail with undo. Built with AI, openly documented — never used to analyse data.</p>
      <div class="meta">
        <a href="https://thedivingshellyfish.github.io/jellyqda-demo/">▶ live demo</a>
        <a href="https://thedivingshellyfish.r-universe.dev/jellyqda">📦 r-universe</a>
        <span>⏳ CRAN under review</span>
        <a href="https://doi.org/10.5281/zenodo.24657122">🏷️ DOI</a>
        <a href="https://thedivingshellyfish.github.io/jellyqda/">🌐 website DE/EN</a>
      </div>
    </div>
  </section>

  <section>
    <h2>Toolbox</h2>
    <div class="badges">
      <span class="badge" title="R"><svg width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="7" fill="#276DC3"/><text x="8" y="11.5" text-anchor="middle" font-size="9" font-weight="bold" fill="#fff" font-family="sans-serif">R</text></svg>R</span>
      <span class="badge" title="LaTeX"><svg width="16" height="16" viewBox="0 0 16 16"><rect x="1" y="1" width="14" height="14" rx="3" fill="#008080"/><text x="8" y="11" text-anchor="middle" font-size="7" font-weight="bold" fill="#fff" font-family="serif">TeX</text></svg>LaTeX</span>
      <span class="badge" title="Markdown"><svg width="16" height="16" viewBox="0 0 16 16"><rect x="1" y="3" width="14" height="10" rx="2" fill="#9aa4af"/><text x="8" y="10.6" text-anchor="middle" font-size="6.5" font-weight="bold" fill="#0d1117" font-family="monospace">M↓</text></svg>Markdown</span>
      <span class="badge" title="Git"><svg width="16" height="16" viewBox="0 0 16 16"><rect x="3" y="3" width="10" height="10" rx="1.5" transform="rotate(45 8 8)" fill="#F05032"/></svg>Git</span>
      <span class="badge" title="Hugo"><svg width="16" height="16" viewBox="0 0 16 16"><path d="M8 1l6 3.5v7L8 15l-6-3.5v-7L8 1z" fill="#FF4088"/><text x="8" y="11" text-anchor="middle" font-size="8" font-weight="bold" fill="#fff" font-family="sans-serif">H</text></svg>Hugo</span>
      <span class="badge" title="SQLite"><svg width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="7" fill="#0F80CC"/><text x="8" y="10.8" text-anchor="middle" font-size="6" font-weight="bold" fill="#fff" font-family="sans-serif">SQL</text></svg>SQLite</span>
    </div>
  </section>

  <section>
    <h2>Find me</h2>
    <div class="links">
      <a href="https://mastodon.social/@thedivingshellyfish"><svg width="16" height="16" viewBox="0 0 16 16" style="vertical-align:-2px"><rect x="1" y="1" width="14" height="14" rx="4" fill="#6364FF"/><text x="8" y="11.5" text-anchor="middle" font-size="9" font-weight="bold" fill="#fff" font-family="sans-serif">m</text></svg> Mastodon</a>
      <a href="https://bsky.app/profile/heyshelly.bsky.social"><svg width="16" height="16" viewBox="0 0 16 16" style="vertical-align:-2px"><path d="M8 6C6 3 2.5 2 1.5 3.5 1 6 3 8.5 6.5 9 4 9.5 3 11 3.5 12.5 4.5 14.5 7 13 8 10.5 9 13 11.5 14.5 12.5 12.5 13 11 12 9.5 9.5 9 13 8.5 15 6 14.5 3.5 13.5 2 11 6Z" fill="#0285FF"/></svg> Bluesky</a>
      <a href="https://orcid.org/0009-0007-8371-9465"><svg width="16" height="16" viewBox="0 0 16 16" style="vertical-align:-2px"><circle cx="8" cy="8" r="7" fill="#A6CE39"/><text x="8" y="11" text-anchor="middle" font-size="7" font-weight="bold" fill="#fff" font-family="sans-serif">iD</text></svg> ORCID</a>
      <a href="mailto:jellyqda@systemli.org"><svg width="16" height="16" viewBox="0 0 16 16" style="vertical-align:-2px"><rect x="1" y="3" width="14" height="10" rx="2" fill="none" stroke="#8b949e" stroke-width="1.6"/><path d="M2 4.5 8 9l6-4.5" fill="none" stroke="#8b949e" stroke-width="1.6"/></svg> jellyqda@systemli.org</a>
    </div>
  </section>

  <pre id="raw"></pre>

  <footer>🪼 built with care — free and open source, like the software I love ✨</footer>
</div>

<script>
  const readme = [
"# Hi, I'm Shelly 👋",
"",
"I'm from **Berlin** 🏳️‍🌈🏳️‍⚧️ — queer, trans & non-binary — I enjoy **free open source software and the culture behind it**.",
"I care about the **commons (Allmende)**, I work in **media education**, and I'm studying",
"**Practical Research in Social Work and Early Education (M.A.)**.",
"I love **R, LaTeX and science/research** — and I want to grow, learn and get really good at it. 🌱",
"",
"## What I'm thinking about right now",
"",
"**AI × free open source culture.** How AI lowers the thresholds for building software that fits",
"people's real lives — and how to *sustainably maintain* FOSS projects in that setting.",
"Plus: good craftsmanship for AI-built free open source software, and an ethical stance.",
"",
"## Projects close to my heart",
"",
"- 🪼 **[Glass Box](https://thedivingshellyfish.github.io/glassbox/)** — transparency: open criteria for software built with generative AI (Maxim → Plus → Excellent)",
"- 👓 **[ClearFOSS](https://thedivingshellyfish.github.io/clearfoss/de/index.html)** — readability: eight criteria for readable code in free software",
"",
"## Research software I maintain",
"",
"### 🪼 [jellyqda](https://github.com/thedivingshellyfish/jellyqda)",
"QDA in **R & RStudio — free, fully offline, MIT**. Coding, memos, Mayring summaries, intercoder reliability, REFI-QDA (.qdpx), undo. Built with AI, openly documented — never used to analyse data.",
"[▶ live demo](https://thedivingshellyfish.github.io/jellyqda-demo/) · [📦 r-universe](https://thedivingshellyfish.r-universe.dev/jellyqda) · ⏳ CRAN under review · [🏷️ DOI](https://doi.org/10.5281/zenodo.24657122)",
"",
"## Find me",
"🦣 [Mastodon](https://mastodon.social/@thedivingshellyfish) · 🦋 [Bluesky](https://bsky.app/profile/heyshelly.bsky.social) · ✉️ jellyqda@systemli.org"
  ].join("\n");

  const raw = document.getElementById("raw");
  raw.textContent = readme;

  document.getElementById("rawBtn").addEventListener("click", () => {
    raw.classList.toggle("open");
  });

  document.getElementById("copyBtn").addEventListener("click", async (e) => {
    try {
      await navigator.clipboard.writeText(readme);
      e.target.classList.add("copied");
      document.getElementById("copied").textContent = "copied ✓";
      setTimeout(() => { e.target.classList.remove("copied"); document.getElementById("copied").textContent = ""; }, 1800);
    } catch (err) {
      raw.classList.add("open");
      document.getElementById("copied").textContent = "select & copy manually";
    }
  });
</script>
</body>
</html>
