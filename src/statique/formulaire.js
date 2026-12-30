// Simulateur de l'accueil : envoi des coordonnées (feuille « Leads » + alerte Telegram via Make),
// puis ouverture de la page /resultat. Sur /resultat : agenda Calendly prérempli.
import { WEBHOOK_URL, CALENDLY_URL, normaliserEmail, normaliserTelephone } from '../lib/simulateur'
import { ajouterSourceCalendly, lireSource } from '../lib/attribution'
import { evenementGA, rdvReserve } from '../lib/analytics'
import { track } from '../lib/pixel'

const CLE = 'expansion-simulation'
const UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid']

function lire(cle) {
  try {
    return JSON.parse(window.sessionStorage.getItem(cle)) || null
  } catch {
    return null
  }
}
function garder(cle, valeur) {
  try {
    window.sessionStorage.setItem(cle, JSON.stringify(valeur))
    return true
  } catch {
    return false
  }
}

async function poster(donnees) {
  const corps = new URLSearchParams(Object.entries(donnees).map(([k, v]) => [k, String(v ?? '')]))
  try {
    await fetch(WEBHOOK_URL, { method: 'POST', mode: 'no-cors', keepalive: true, body: corps })
  } catch {
    navigator.sendBeacon?.(WEBHOOK_URL, corps)
  }
}

function brancherSimulateur() {
  const params = new URLSearchParams(window.location.search)
  const utm = Object.fromEntries(UTM.filter((k) => params.get(k)).map((k) => [k, params.get(k)]))
  if (Object.keys(utm).length) garder('expansion-utm', utm)

  document.addEventListener('submit', async (e) => {
    const f = e.target
    if (!f.matches?.('.qfm') || f.dataset.envoi) return
    e.preventDefault()
    const v = Object.fromEntries(new FormData(f))
    const email = normaliserEmail(v.email)
    const telephone = normaliserTelephone(v.telephone)
    const erreurs = {
      prenom: v.prenom.trim() ? '' : 'Indiquez votre prénom',
      email: email ? '' : 'Vérifiez votre adresse e-mail',
      telephone: telephone ? '' : 'Vérifiez votre numéro (ex. 06 12 34 56 78)',
      accord: v.accord ? '' : 'Cochez cette case pour continuer',
    }
    Object.entries(erreurs).forEach(([nom, texte]) => {
      f.querySelector(`[data-e="${nom}"]`).textContent = texte
      f.elements[nom].setAttribute('aria-invalid', texte ? 'true' : 'false')
    })
    const faux = Object.keys(erreurs).find((k) => erreurs[k])
    if (faux) return f.elements[faux].focus()
    if (v.site) return
    f.dataset.envoi = '1'
    const bouton = f.querySelector('button')
    bouton.disabled = true
    bouton.textContent = 'Un instant…'

    const { metier, prix, eleves } = f.dataset
    const mois = prix * eleves
    const prenom = v.prenom.trim()
    const campagne = lire('expansion-utm') || {}
    const envoi = poster({
      date: new Date().toISOString(),
      mode: 'Accueil (3 questions)',
      prenom,
      email,
      telephone,
      centre: 'Non demandé',
      ville: '-',
      chaleur: 'tiede',
      score: '-',
      domaine: metier,
      type_offre: 'Formation en ligne',
      prix_en_ligne: prix,
      freins: `Imagine ${eleves} élèves par mois à ${prix} €`,
      mensuel_min: mois,
      mensuel_max: mois,
      lancement_min: mois * 3,
      lancement_max: mois * 3,
      annee1_min: mois * 12,
      annee1_max: mois * 12,
      ...Object.fromEntries(UTM.map((k) => [k, campagne[k] || ''])),
      source_trafic: lireSource()?.libelle || '',
      canal_trafic: lireSource()?.canal || '',
      consentement: 'oui',
    })
    track('Lead', { content_name: 'Simulateur accueil' })
    evenementGA('generate_lead', { source: 'simulateur_accueil' })
    garder(CLE, { metier, prix: Number(prix), eleves: Number(eleves), prenom, email })
    // On attend la confirmation d'envoi, 2,5 s au plus : la requête continue même après le changement de page.
    await Promise.race([envoi, new Promise((ok) => setTimeout(ok, 2500))])
    window.location.assign('/resultat')
  })
}

function brancherAgenda(zone) {
  const s = lire(CLE)
  if (!s) return
  const params = new URLSearchParams({ hide_gdpr_banner: '1', background_color: 'ffffff', text_color: '14110d', primary_color: '8c6212' })
  const script = document.createElement('script')
  script.src = 'https://assets.calendly.com/assets/external/widget.js'
  script.async = true
  script.onload = () => {
    zone.innerHTML = ''
    window.Calendly.initInlineWidget({
      url: ajouterSourceCalendly(`${CALENDLY_URL}?${params}`),
      parentElement: zone,
      prefill: { name: s.prenom, email: s.email },
      resize: true,
    })
  }
  document.body.append(script)
  window.addEventListener('message', (e) => {
    if (e.origin !== 'https://calendly.com' || e.data?.event !== 'calendly.event_scheduled') return
    track('Schedule')
    rdvReserve('simulateur_accueil')
    poster({ evenement: 'rdv', email: s.email })
  })
}

export function brancherFormulaire() {
  if (document.querySelector('#simulateur')) brancherSimulateur()
  const zone = document.querySelector('#agenda')
  if (zone) brancherAgenda(zone)
}
