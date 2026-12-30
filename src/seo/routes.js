// Une entrée par page : titre, description, indexation et place dans le sitemap.
// Source unique utilisée par le pré-rendu HTML, le sitemap et la mise à jour du <head> côté navigateur.
import { SECTEURS, METIERS } from '../data/secteurs.js'
import { ARTICLES, BASE_RESSOURCES } from '../data/ressources.js'

export const PAGES = [
  {
    path: '/',
    title: 'Créer et vendre votre formation en ligne | Expansion Agency',
    description:
      'Agence marketing pour organismes de formation : on filme vos formations dans votre centre, on les monte en modules et on les vend en ligne. Simulez votre potentiel.',
    priority: 1.0,
    changefreq: 'weekly',
  },
  {
    path: '/simulation',
    title: 'Simulation de chiffre d’affaires pour centres de formation | Expansion',
    description:
      'Calculez en 2 minutes ce que votre centre de formation ou votre CFA pourrait gagner : formation en ligne, publicité, CPF ou contrats d’apprentissage. Gratuit, avec nos coûts réels par contact.',
    priority: 0.9,
    changefreq: 'monthly',
    fil: 'Simulation',
  },
  {
    path: '/simulateur',
    title: 'Simulateur gratuit : formation en ligne et publicité pour organismes de formation',
    description:
      'Estimez en 2 minutes ce que votre organisme de formation pourrait gagner : formation en ligne (France et étranger) ou publicité (CPF, CFA, formation courte), avec nos coûts réels par contact.',
    priority: 0.9,
    changefreq: 'monthly',
    fil: 'Simulateur de potentiel',
    hydrate: false,
  },
  {
    path: '/simulateur-toilettage',
    title: 'Toilettage : combien rapporterait votre formation en ligne ?',
    description:
      'Écoles et formatrices en toilettage canin et félin : estimez en 1 minute ce que votre formation pourrait rapporter en ligne, sans limite de postes ni de chiens modèles.',
    priority: 0.6,
    changefreq: 'monthly',
    fil: 'Simulateur toilettage',
    hydrate: false,
  },
  {
    path: '/simulateur-metiers-animaliers',
    title: 'Métiers animaliers : combien rapporterait votre formation en ligne ?',
    description:
      'Éducateurs canins, comportementalistes, centres de formation ASV : estimez en 1 minute ce que votre formation pourrait rapporter en ligne. Gratuit.',
    priority: 0.6,
    changefreq: 'monthly',
    fil: 'Simulateur métiers animaliers',
    hydrate: false,
  },
  {
    path: '/realisations',
    title: 'Nos réalisations : extraits de formations filmées | Expansion',
    description:
      'Extraits de formations tournées dans les centres de nos clients : pratique filmée sous plusieurs angles et modules théoriques face caméra. Beauté, coiffure, santé, automobile.',
    priority: 0.9,
    changefreq: 'weekly',
    fil: 'Nos réalisations',
  },
  ...SECTEURS.map((s) => ({
    path: s.path,
    title: s.seoTitle,
    description: s.seoDescription,
    priority: 0.8,
    changefreq: 'monthly',
    fil: s.nom,
    secteur: s.slug,
  })),
  ...METIERS.map((m) => ({
    path: m.path,
    title: m.seoTitle,
    description: m.seoDescription,
    priority: 0.7,
    changefreq: 'monthly',
    fil: m.nom,
    filParent: SECTEURS.find((s) => s.slug === m.parent),
    secteur: m.slug,
  })),
  {
    path: '/cfa',
    title: 'Publicité pour CFA : entreprises et alternants | Expansion',
    description:
      'Campagnes publicitaires pour CFA : on vous amène des entreprises prêtes à recruter vos alternants et des candidats pour remplir vos rentrées. Vidéos, formulaires et suivi inclus.',
    priority: 0.8,
    changefreq: 'monthly',
    fil: 'CFA',
  },
  {
    path: '/publicite',
    title: 'Publicité Meta Ads pour organismes de formation | Expansion',
    description:
      'Campagnes Meta, TikTok, YouTube et Snapchat pour remplir vos formations. On écrit, on tourne et on monte vos publicités, puis on suit les demandes. Devis sur mesure.',
    priority: 0.7,
    changefreq: 'monthly',
    fil: 'Publicité',
  },
  {
    path: BASE_RESSOURCES,
    title: 'Ressources : digitaliser vos formations | Expansion',
    description:
      'Délais, rentabilité, tournage, Qualiopi, pédagogie : nos conseils pour créer et vendre une formation en ligne quand on dirige un organisme de formation.',
    priority: 0.7,
    changefreq: 'weekly',
    fil: 'Ressources',
    ressources: true,
  },
  ...ARTICLES.map((a) => ({
    path: a.path,
    title: a.seoTitle,
    description: a.description,
    priority: 0.7,
    changefreq: 'monthly',
    fil: a.fil,
    filParent: { nom: 'Ressources', path: BASE_RESSOURCES },
    article: a.slug,
  })),
  {
    path: '/mentions-legales',
    title: 'Mentions légales | Expansion Agency',
    description: 'Mentions légales du site expansion-agency.com : éditeur, hébergeur et propriété intellectuelle.',
    priority: 0.2,
    changefreq: 'yearly',
    fil: 'Mentions légales',
  },
  {
    path: '/cgv',
    title: 'Conditions générales de vente | Expansion Agency',
    description: 'Conditions générales de vente des prestations d’Expansion Agency : services, prix, délais et responsabilités.',
    priority: 0.2,
    changefreq: 'yearly',
    fil: 'CGV',
  },
  {
    path: '/confidentialite',
    title: 'Politique de confidentialité | Expansion Agency',
    description: 'Comment Expansion Agency collecte, utilise et protège vos données personnelles, et comment exercer vos droits.',
    priority: 0.2,
    changefreq: 'yearly',
    fil: 'Confidentialité',
  },
  {
    path: '/resultat',
    title: 'Votre simulation | Expansion Agency',
    description: 'Le résultat de votre simulation de formation en ligne.',
    noindex: true,
  },
  {
    path: '/merci',
    title: 'Merci — Expansion Agency',
    description: 'Votre rendez-vous est confirmé.',
    noindex: true,
  },
  {
    path: '/diagnostic',
    hydrate: false,
    title: 'Combien rapporterait votre formation en ligne ? Simulation gratuite | Expansion Agency',
    description: 'Simulation gratuite pour les centres de formation : estimation chiffrée, plan adapté à votre situation et prochaines étapes pour mettre votre formation en ligne.',
  },
]

export const PAGE_404 = {
  path: '/404',
  title: 'Page introuvable | Expansion Agency',
  description: 'Cette page n’existe pas ou a été déplacée.',
  noindex: true,
}

export function pagePour(pathname) {
  const propre = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  return PAGES.find((p) => p.path === propre) || PAGE_404
}
