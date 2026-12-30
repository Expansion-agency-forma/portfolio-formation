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
const { render, headHtml, PAGES, PAGE_404, REALISATIONS, EXTRAITS, TYPES, LIBELLE_TYPE } = await import(pathToFileURL(serveur).href)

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
const STATIQUES = { '/': 'accueil.html', '/publicite': 'publicite.html', '/realisations': 'realisations.html', '/resultat': 'resultat.html' }
const manifeste = JSON.parse(fs.readFileSync(path.join(dist, '.vite', 'manifest.json'), 'utf8'))
fs.rmSync(path.join(dist, '.vite'), { recursive: true })

function stylesDe(cle, vus = new Set()) {
  if (vus.has(cle)) return []
  vus.add(cle)
  const m = manifeste[cle]
  return [...(m.imports || []).flatMap((c) => stylesDe(c, vus)), ...(m.css || [])]
}

// Vidéos de l'accueil, décrites pour Google : [fichier, image, durée, titre, description].
const VIDEOS = [
  ['t_melanie', 'p_melanie', 'PT2M30S', 'Témoignage de Mélanie, L’Atypique Headspa', 'Mélanie raconte le tournage de ses quatre formations en ligne en soins du cheveu et head spa, filmées en deux jours.'],
  ['t_johanna', 'p_johanna', 'PT1M14S', 'Témoignage de Johanna, Beauty Mood', 'Johanna, organisme de formation en onglerie à Beaumont-lès-Valence, pendant le tournage de sa formation en ligne.'],
  ['t_nadia', 'p_nadia', 'PT32S', 'Témoignage de Nadia, NDA Beauty', 'Nadia parle juste après le tournage de sa formation en ligne en prothésie ongulaire.'],
  ['x_headspa', 'pb_headspa', 'PT34S', 'Extrait de formation en ligne : le rituel head spa', 'Extrait d’une formation head spa filmée par Expansion Agency.'],
  ['x_sourcils', 'pb_sourcils', 'PT28S', 'Extrait de formation en ligne : brow lift et épilation au fil', 'Extrait d’une formation sourcils filmée par Expansion Agency.'],
  ['x_cils', 'pb_cils', 'PT26S', 'Extrait de formation en ligne : les extensions de cils', 'Extrait d’une formation en extensions de cils filmée par Expansion Agency.'],
  ['x_ongles', 'pb_ongles', 'PT34S', 'Extrait de formation en ligne : le vernis semi-permanent', 'Extrait d’une formation en onglerie filmée par Expansion Agency.'],
].map(([video, image, duration, name, description]) => ({
  '@type': 'VideoObject',
  '@id': `${SITE_URL}/#video-${video}`,
  name,
  description,
  duration,
  uploadDate: '2026-12-30T15:00:00+01:00',
  thumbnailUrl: `${SITE_URL}/m/${image}.jpg`,
  contentUrl: `${SITE_URL}/m/${video}.mp4`,
  inLanguage: 'fr-FR',
  publisher: { '@id': `${SITE_URL}/#organisation` },
}))

// Liens vers toutes les pages métiers, tirés de la liste des pages du site.
const lienMetier = (p) => `<a href="${p.path}">${p.fil.replace(/&/g, '&amp;')}</a>`
const METIERS_HTML = `<h2>Créer sa formation en ligne en…</h2><nav class="mt" aria-label="Créer sa formation en ligne par métier">${PAGES.filter((p) => p.secteur && p.filParent).map(lienMetier).join('')}</nav>`

// Page /realisations : cartes et filtres tirés de src/data/realisations.js.
const sur = (t) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const RESERVER = 'https://calendly.com/expansionagency/appel-decouverte-formation-en-ligne-clone'
const passage = (r) => (r.fin ? `&start=${r.debut}&end=${r.fin}` : '')
const SUR_PAGE = REALISATIONS.filter((r) => !r.horsPage)
function extraitsHtml() {
  const tous = [...EXTRAITS, ...SUR_PAGE]
  const bouton = (cle, valeur, nom) =>
    `<button type="button" data-k="${cle}" data-x="${valeur}" aria-pressed="${!valeur}">${nom}</button>`
  const formats = TYPES.map((t) => bouton('t', t.value === 'tous' ? '' : t.value, t.label)).join('')
  const secteurs = ['', ...new Set(tous.map((r) => r.secteur))].map((s) => bouton('s', s, s || 'Tous les métiers')).join('')
  const carte = (r, i) => {
    const image = r.cle ? `/m/v/${r.cle}.jpg` : `/m/r/${r.image}.jpg`
    const source = r.cle ? ` data-m="/m/v/${r.cle}.mp4"${r.son ? '' : ' data-muet'}` : ` data-v="${r.id}"${r.fin ? ` data-p="${sur(passage(r))}"` : ''}`
    const [l, h] = r.cle ? [1280, 720] : [960, 540]
    const apercu = r.cle ? `<video class="ap" muted loop playsinline preload="none" src="/m/v/p-${r.cle}.mp4" aria-hidden="true" tabindex="-1"></video>` : ''
    return `<article data-t="${r.type}" data-s="${r.secteur}"><div class="vi2"><button type="button"${source} aria-label="Lire l’extrait : ${sur(r.titre)}"><img src="${image}" alt="Extrait de la formation en ligne : ${sur(r.titre)}" width="${l}" height="${h}"${r.cle && i < 2 ? '' : ' loading="lazy"'} decoding="async">${apercu}<i></i><span>${r.duree}${r.son || r.id ? '' : ', sans le son'}</span></button></div><small>${r.secteur} · ${LIBELLE_TYPE[r.type]}</small><h3>${sur(r.titre)}</h3><p>${sur(r.texte)}</p><a class="li" href="${RESERVER}" target="_blank" rel="noopener">Créer la mienne</a></article>`
  }
  return `<div class="fl"><div role="group" aria-label="Format">${formats}</div><div role="group" aria-label="Métier">${secteurs}</div></div><h2 class="cache">Extraits de formations en ligne</h2><div class="gr gg">${EXTRAITS.map(carte).join('\n')}</div><div class="suite"><h2>D’autres extraits</h2><div class="gr">${SUR_PAGE.map(carte).join('\n')}</div></div><p class="vd" hidden>Pas encore d’extrait pour ce choix. Essayez un autre métier.</p>`
}
const VIDEOS_REALISATIONS = [...EXTRAITS, ...SUR_PAGE].map((r) => ({
  '@type': 'VideoObject',
  '@id': `${SITE_URL}/realisations#video-${r.cle || r.image}`,
  name: `Extrait de formation en ligne : ${r.titre}`,
  description: r.texte,
  duration: r.iso,
  uploadDate: `${r.date}T12:00:00+01:00`,
  thumbnailUrl: r.cle ? `${SITE_URL}/m/v/${r.cle}.jpg` : `${SITE_URL}/m/r/${r.image}.jpg`,
  ...(r.cle
    ? { contentUrl: `${SITE_URL}/m/v/${r.cle}.mp4` }
    : { embedUrl: `https://www.youtube-nocookie.com/embed/${r.id}${r.fin ? `?start=${r.debut}&end=${r.fin}` : ''}` }),
  inLanguage: 'fr-FR',
  publisher: { '@id': `${SITE_URL}/#organisation` },
}))
const STYLE_ACCUEIL = fs
  .readFileSync(path.join(racine, 'src', 'statique', 'accueil.html'), 'utf8')
  .match(/<style[\s\S]*?<\/style>/g)
  .join('\n')

const texte = (html) =>
  html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;|\u00a0/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim()

function pageStatique(chemin) {
  const source = fs.readFileSync(path.join(racine, 'src', 'statique', STATIQUES[chemin]), 'utf8')
  // Les questions déclarées à Google sont celles réellement affichées sur la page.
  const questions = [...source.matchAll(/<details name="faq"[^>]*><summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)].map(
    ([, q, a]) => ({ '@type': 'Question', name: texte(q), acceptedAnswer: { '@type': 'Answer', text: texte(a) } }),
  )
  const tete = headHtml(chemin).replace(/(<script type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/, (_, a, json, b) => {
    const d = JSON.parse(json)
    const faq = d['@graph'].find((n) => n['@type'] === 'FAQPage')
    if (faq && !questions.length) throw new Error(`${STATIQUES[chemin]} : aucune question trouvée`)
    if (faq) faq.mainEntity = questions
    if (chemin === '/realisations') d['@graph'].push(...VIDEOS_REALISATIONS)
    if (chemin === '/') d['@graph'].push(...VIDEOS)
    return a + JSON.stringify(d).replace(/</g, '\\u003c') + b
  })
  const communs = template.match(/<meta name="google-site-verification"[^>]*>|<link rel="(?:icon|apple-touch-icon)"[^>]*>/g).join('\n    ')
  const polices = '<link rel="preconnect" href="https://fonts.googleapis.com" />\n    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />\n    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600;700&display=swap" />'
  const styles = stylesDe('src/statique/mesure.jsx').map((c) => `<link rel="stylesheet" href="/${c}" />`).join('\n    ')
  const script = `<script type="module" src="/${manifeste['src/statique/mesure.jsx'].file}"></script>`
  return source
    .replace('<!--entete-->', () => [communs, '<meta name="theme-color" content="#fbf6ea" />', tete, polices, styles].join('\n    '))
    .replace('<!--style-accueil-->', () => STYLE_ACCUEIL)
    .replace('<!--extraits-->', extraitsHtml)
    .replace('<!--metiers-->', () => METIERS_HTML)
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
