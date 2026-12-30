// Pré-rendu : après `vite build`, écrit une page HTML complète par route + le sitemap.
// Google, les IA et les réseaux sociaux reçoivent ainsi le vrai contenu de chaque page.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const racine = process.cwd()
const dist = path.join(racine, 'dist')
const SITE_URL = 'https://www.expansion-agency.com'

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const serveur = path.join(racine, 'dist-ssr', 'entry-server.js')
const { render, headHtml, PAGES, PAGE_404 } = await import(pathToFileURL(serveur).href)

const ZONE_HEAD = /<!--app-head-->[\s\S]*?<!--\/app-head-->/
const ZONE_APP = '<div id="root" data-hydrate="non"><!--app-html--></div>'
if (!ZONE_HEAD.test(template) || !template.includes(ZONE_APP)) {
  throw new Error('index.html : repères <!--app-head--> ou <!--app-html--> introuvables')
}

function fichierPour(chemin) {
  if (chemin === '/') return 'index.html'
  if (chemin === '/404') return '404.html'
  return `${chemin.slice(1)}.html`
}

// Pages autonomes : HTML écrit à la main, avec le même <head> SEO et la même mesure d'audience.
const STATIQUES = { '/': 'accueil.html', '/publicite': 'publicite.html' }
const manifeste = JSON.parse(fs.readFileSync(path.join(dist, '.vite', 'manifest.json'), 'utf8'))
fs.rmSync(path.join(dist, '.vite'), { recursive: true })

function stylesDe(cle, vus = new Set()) {
  if (vus.has(cle)) return []
  vus.add(cle)
  const m = manifeste[cle]
  return [...(m.imports || []).flatMap((c) => stylesDe(c, vus)), ...(m.css || [])]
}

const texte = (html) =>
  html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;|\u00a0/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim()

function pageStatique(chemin) {
  const source = fs.readFileSync(path.join(racine, 'src', 'statique', STATIQUES[chemin]), 'utf8')
  // Les questions déclarées à Google sont celles réellement affichées sur la page.
  const questions = [...source.matchAll(/<details name="faq"[^>]*><summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)].map(
    ([, q, a]) => ({ '@type': 'Question', name: texte(q), acceptedAnswer: { '@type': 'Answer', text: texte(a) } }),
  )
  if (!questions.length) throw new Error(`${STATIQUES[chemin]} : aucune question trouvée`)
  const tete = headHtml(chemin).replace(/(<script type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/, (_, a, json, b) => {
    const d = JSON.parse(json)
    d['@graph'].find((n) => n['@type'] === 'FAQPage').mainEntity = questions
    return a + JSON.stringify(d).replace(/</g, '\\u003c') + b
  })
  const communs = template.match(/<meta name="google-site-verification"[^>]*>|<link rel="(?:icon|apple-touch-icon)"[^>]*>/g).join('\n    ')
  const polices = '<link rel="preconnect" href="https://fonts.googleapis.com" />\n    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />\n    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600;700&display=swap" />'
  const styles = stylesDe('src/statique/mesure.jsx').map((c) => `<link rel="stylesheet" href="/${c}" />`).join('\n    ')
  const script = `<script type="module" src="/${manifeste['src/statique/mesure.jsx'].file}"></script>`
  return source
    .replace('<!--entete-->', () => [communs, '<meta name="theme-color" content="#fbf6ea" />', tete, polices, styles].join('\n    '))
    .replace('<!--mesure-->', () => script)
}

for (const page of [...PAGES, PAGE_404]) {
  if (STATIQUES[page.path]) {
    fs.writeFileSync(path.join(dist, fichierPour(page.path)), pageStatique(page.path))
    console.log(`  page autonome ${page.path}`)
    continue
  }
  const { html, head } = render(page.path)
  const hydrate = page.hydrate === false || page === PAGE_404 ? 'non' : 'oui'
  const sortie = template
    .replace(ZONE_HEAD, () => head)
    .replace(ZONE_APP, () => `<div id="root" data-hydrate="${hydrate}">${html}</div>`)
  const cible = path.join(dist, fichierPour(page.path))
  fs.mkdirSync(path.dirname(cible), { recursive: true })
  fs.writeFileSync(cible, sortie)
  console.log(`  pré-rendu ${page.path.padEnd(48)} → ${path.relative(dist, cible)} (${Math.round(sortie.length / 1024)} ko)`)
}

const aujourdhui = new Date().toISOString().slice(0, 10)
const urls = PAGES.filter((p) => !p.noindex)
  .map((p) => {
    const loc = p.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${p.path}`
    return [
      '  <url>',
      `    <loc>${loc}</loc>`,
      `    <lastmod>${aujourdhui}</lastmod>`,
      `    <changefreq>${p.changefreq || 'monthly'}</changefreq>`,
      `    <priority>${(p.priority ?? 0.5).toFixed(1)}</priority>`,
      '  </url>',
    ].join('\n')
  })
  .join('\n')
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)
console.log(`  sitemap.xml : ${PAGES.filter((p) => !p.noindex).length} pages`)
