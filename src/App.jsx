import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import PageStatique from './pages/PageStatique'
import MentionsLegales from './pages/MentionsLegales'
import Cgv from './pages/Cgv'
import Confidentialite from './pages/Confidentialite'
import Thanks from './pages/Thanks'
import Simulateur from './pages/Simulateur'
import SimulateurNiche from './pages/SimulateurNiche'
import Diagnostic from './pages/Diagnostic'
import Simulation from './pages/Simulation'
import Cfa from './pages/Cfa'
import Secteur from './pages/Secteur'
import Ressources from './pages/Ressources'
import Article from './pages/Article'
import NotFound from './pages/NotFound'
import { PAGES_FORMATION } from './data/secteurs'
import { ARTICLES, BASE_RESSOURCES } from './data/ressources'
import { appliquerHead } from './seo/head'
import BandeauCookies from './components/BandeauCookies'
import { initPixel, desactiverPixel, pageVuePixel } from './lib/pixel'
import { activerAnalytics, desactiverAnalytics, pageVue } from './lib/analytics'
import { lireConsentement, surConsentement } from './lib/consentement'
import { initialiserSource, suivreClicsCalendly } from './lib/attribution'
import { Analytics } from '@vercel/analytics/react'
import { useRevealOnScroll, useCounterAnimation } from './hooks/useScrollEffects'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

// Titre, description, partage social et données structurées à jour à chaque page.
function Head() {
  const { pathname } = useLocation()
  useEffect(() => {
    appliquerHead(pathname)
    pageVue()
    pageVuePixel()
  }, [pathname])
  return null
}

// L'accueil, /publicite et /realisations sont des pages HTML autonomes : on y va par un vrai chargement de page,
// sinon le bouton « retour » du navigateur changerait l'adresse sans changer la page.
const PAGES_AUTONOMES = ['/', '/publicite', '/realisations', '/resultat']
function ouvrirPagesAutonomes(e) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
  const lien = e.target.closest?.('a[href]')
  if (!lien || lien.target === '_blank' || lien.origin !== window.location.origin) return
  if (!PAGES_AUTONOMES.includes(lien.pathname) || lien.pathname === window.location.pathname) return
  e.preventDefault()
  e.stopPropagation()
  window.location.assign(lien.href)
}

// Applique le choix du bandeau cookies : rien n'est chargé sans accord.
function appliquerConsentement(choix) {
  if (choix?.mesure) activerAnalytics({ publicite: choix.publicite })
  else desactiverAnalytics()
  if (choix?.publicite) initPixel()
  else desactiverPixel()
}

export function AppShell() {
  useRevealOnScroll()
  useCounterAnimation()

  // Source de trafic de la visite (IA, Google, réseaux…) + suivi des liens Calendly.
  useEffect(() => {
    initialiserSource()
    return suivreClicsCalendly()
  }, [])

  useEffect(() => {
    if (import.meta.env.DEV) return undefined
    document.addEventListener('click', ouvrirPagesAutonomes, true)
    return () => document.removeEventListener('click', ouvrirPagesAutonomes, true)
  }, [])

  useEffect(() => {
    const choix = lireConsentement()
    if (choix) appliquerConsentement(choix)
    return surConsentement(appliquerConsentement)
  }, [])

  return (
    <>
      <ScrollToTop />
      <Head />
      {/* Statistiques de visites sans cookie ni donnée personnelle (Vercel Web Analytics) */}
      <Analytics />
      <Routes>
        <Route path="/" element={<PageStatique />} />
        <Route path="/publicite" element={<PageStatique />} />
        <Route path="/mentions-legales" element={<MentionsLegales />} />
        <Route path="/cgv" element={<Cgv />} />
        <Route path="/confidentialite" element={<Confidentialite />} />
        <Route path="/merci" element={<Thanks />} />
        <Route path="/diagnostic" element={<Diagnostic />} />
        <Route path="/simulateur" element={<Simulateur />} />
        <Route path="/simulation" element={<Simulation />} />
        <Route path="/simulateur-toilettage" element={<SimulateurNiche key="toilettage" niche="toilettage" />} />
        <Route path="/simulateur-metiers-animaliers" element={<SimulateurNiche key="animalier" niche="animalier" />} />
        <Route path="/resultat" element={<PageStatique />} />
        <Route path="/realisations" element={<PageStatique />} />
        <Route path="/cfa" element={<Cfa />} />
        {PAGES_FORMATION.map((s) => (
          <Route key={s.slug} path={s.path} element={<Secteur secteur={s} />} />
        ))}
        <Route path={BASE_RESSOURCES} element={<Ressources />} />
        {ARTICLES.map((a) => (
          <Route key={a.slug} path={a.path} element={<Article article={a} />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
      <BandeauCookies />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}

export default App
