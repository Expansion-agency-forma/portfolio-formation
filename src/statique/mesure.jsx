// Bandeau cookies, mesure d'audience et suivi Calendly pour les pages autonomes (accueil, publicité).
import { createRoot } from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import BandeauCookies from '../components/BandeauCookies'
import { initPixel, desactiverPixel } from '../lib/pixel'
import { activerAnalytics, desactiverAnalytics } from '../lib/analytics'
import { lireConsentement, surConsentement, ouvrirPreferencesCookies } from '../lib/consentement'
import { initialiserSource, suivreClicsCalendly } from '../lib/attribution'
import { brancherFormulaire } from './formulaire'
import './cookies-clair.css'

function appliquer(choix) {
  if (choix?.mesure) activerAnalytics({ publicite: choix.publicite })
  else desactiverAnalytics()
  if (choix?.publicite) initPixel()
  else desactiverPixel()
}

initialiserSource()
suivreClicsCalendly()
brancherFormulaire()
const choix = lireConsentement()
if (choix) appliquer(choix)
surConsentement(appliquer)
document.querySelectorAll('[data-cookies]').forEach((b) => b.addEventListener('click', ouvrirPreferencesCookies))

const hote = document.createElement('div')
hote.id = 'mesure'
document.body.append(hote)
createRoot(hote).render(
  <>
    <Analytics />
    <BandeauCookies />
  </>,
)
