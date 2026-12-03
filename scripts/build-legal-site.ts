/**
 * Builds the public web pages for the privacy policy and the EULA from the same text the app uses.
 * Run:  npx tsx scripts/build-legal-site.ts site
 * Then publish the folder (the "Publish privacy policy and EULA" workflow does this for you).
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { EULA, EULA_EFFECTIVE } from '../src/components/eula'
import { PRIVACY, type LegalSection } from '../src/components/privacy'
import { splitBold } from '../src/lib/inline'

const out = process.argv[2] ?? 'site'
const REPO = 'https://github.com/HlakiDlams/Moi-Procrast-Manager'
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const rich = (s: string) => splitBold(s).map((p) => (p.bold ? `<strong>${esc(p.text)}</strong>` : esc(p.text))).join('')

function sections(list: { title: string; body: (string | string[])[] }[]) {
  return list
    .map(
      (sec) =>
        `<section>\n<h2>${esc(sec.title)}</h2>\n` +
        sec.body.map((b) => (typeof b === 'string' ? `<p>${rich(b)}</p>` : `<ul>\n${b.map((li) => `<li>${rich(li)}</li>`).join('\n')}\n</ul>`)).join('\n') +
        `\n</section>`,
    )
    .join('\n')
}

const css = `
:root{--bg:#f7f1f2;--card:#fff;--text:#1d1a17;--muted:#6b5f63;--accent:#b0245e;--line:#e6d6db}
@media (prefers-color-scheme:dark){:root{--bg:#161214;--card:#211a1d;--text:#f4f2ef;--muted:#b3a7ac;--accent:#f08bb4;--line:#3a2d33}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font:1rem/1.65 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
main{max-width:46rem;margin:0 auto;padding:1.5rem 1rem 4rem}
header{padding:1rem 0 1.25rem;border-bottom:1px solid var(--line);margin-bottom:1.5rem}
header .brand{font-weight:700;font-size:1.05rem;letter-spacing:.01em}
nav{display:flex;gap:1rem;flex-wrap:wrap;margin-top:.5rem}
a{color:var(--accent)}
h1{font-size:1.75rem;line-height:1.2;margin:.25rem 0 .25rem}
h2{font-size:1.15rem;margin:2rem 0 .25rem}
.meta{color:var(--muted);margin:0 0 1.25rem}
ul{padding-left:1.25rem}li{margin:.5rem 0}
footer{margin-top:3rem;padding-top:1rem;border-top:1px solid var(--line);color:var(--muted);font-size:.9rem}
.card{background:var(--card);border:1px solid var(--line);border-radius:1rem;padding:1rem 1.25rem;margin:1rem 0}
`

function page(file: string, title: string, intro: string, body: string) {
  const nav = `<nav aria-label="Pages"><a href="./">Home</a><a href="privacy.html">Privacy policy</a><a href="eula.html">End User License Agreement</a></nav>`
  const html = `<!doctype html>
<html lang="en-ZA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} · Un-procrast-inator</title>
<meta name="description" content="${esc(intro)}">
<style>${css}</style>
</head>
<body>
<main>
<header><div class="brand">Un-procrast-inator</div><div class="meta" style="margin:0">by HFactor543 Studios</div>${nav}</header>
<h1>${esc(title)}</h1>
<p class="meta">${esc(intro)}</p>
${body}
<footer>© 2026 HFactor543 Studios. Questions: open an issue at <a href="${REPO}/issues">${REPO.replace('https://', '')}</a>.</footer>
</main>
</body>
</html>
`
  writeFileSync(join(out, file), html)
}

mkdirSync(out, { recursive: true })
const effective = `Effective ${EULA_EFFECTIVE}`

page('privacy.html', 'Privacy Policy', `HFactor543 Studios · ${effective}`, sections(PRIVACY as LegalSection[]))
page('eula.html', 'End User License Agreement', `HFactor543 Studios · ${effective}`, sections(EULA))
page(
  'index.html',
  'Legal information',
  `HFactor543 Studios · ${effective}`,
  `<div class="card"><p>Un-procrast-inator is a free study and life planner for phone and Windows. Your data stays on your device.</p><ul><li><a href="privacy.html">Privacy policy</a></li><li><a href="eula.html">End User License Agreement</a></li></ul></div>`,
)
console.log(`Wrote privacy.html, eula.html and index.html to ${out}/ (${effective})`)
