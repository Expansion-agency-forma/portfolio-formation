// Calcul du potentiel du quiz « diagnostic » : règles fixes, aucune improvisation.
import { COMMUNAUTE, ELEVES, FORMATIONS } from '../data/quiz'

export const PLAFOND_AFFICHAGE = 150000 // meilleur résultat client réel, par an
const PRIX_REFERENCE = 400 // prix auquel le taux de vente de base s'applique
const SEMAINES_PAR_AN = 44
const HEURES_PAR_JOUR = 7
const PART_THEORIE = 0.4
const JOURS = { '1-2': 1.5, '3-4': 3.5, '5+': 5 }

const n = (liste, v) => liste.find((x) => x.value === v)?.n ?? 0
const centaine = (x) => Math.round(x / 100) * 100

// Plus le prix monte, plus le taux de vente baisse (et inversement), dans des bornes raisonnables.
export function coefficientPrix(prix) {
  const p = Math.max(1, Number(prix) || PRIX_REFERENCE)
  return Math.min(1.6, Math.max(0.12, Math.sqrt(PRIX_REFERENCE / p)))
}

export function horsCible(r) {
  return r.structure === 'independant' && r.eleves === 'moins20' && (r.communaute === '0' || r.communaute === 'moins2000')
}

export function calculerPotentiel(r) {
  const prix = Math.max(1, Number(r.prixEnLigne) || PRIX_REFERENCE)
  const eleves = n(ELEVES, r.eleves)
  const communaute = n(COMMUNAUTE, r.communaute)
  const nbFormations = n(FORMATIONS, r.formations) || 1
  const k = coefficientPrix(prix)
  const bonus = 1 + Math.min(0.3 * (nbFormations - 1), 0.6)

  let ventesBas = (0.1 * eleves + 0.003 * communaute) * k * bonus
  let ventesHaut = (0.25 * eleves + 0.008 * communaute) * k * bonus
  if (r.international === 'oui') ventesHaut *= 1.2

  let bas = prix * ventesBas
  let haut = prix * ventesHaut
  let plafonne = false
  if (haut > PLAFOND_AFFICHAGE) {
    const ratio = PLAFOND_AFFICHAGE / haut
    bas *= ratio
    haut = PLAFOND_AFFICHAGE
    ventesBas *= ratio
    ventesHaut *= ratio
    plafonne = true
  }

  const objectif = Number(r.objectif) || 0
  const ventesMoisObjectif = objectif ? Math.ceil(objectif / prix) : 0
  const ventesMois = [ventesBas / 12, ventesHaut / 12]
  const objectifAtteignable = objectif ? ventesMoisObjectif <= Math.ceil(ventesMois[1]) : null

  const jours = JOURS[r.jours] || 0
  const heuresLiberees = jours ? Math.round((jours * HEURES_PAR_JOUR * SEMAINES_PAR_AN * PART_THEORIE) / 10) * 10 : 0

  return {
    prix,
    coefficient: k,
    ventes: [Math.round(ventesBas), Math.round(ventesHaut)],
    annuel: [centaine(bas), centaine(haut)],
    mensuel: [centaine(bas / 12), centaine(haut / 12)],
    plafonne,
    objectif,
    ventesMoisObjectif,
    objectifAtteignable,
    heuresLiberees,
  }
}

// Les 4 premiers mois : la part correspondante de l'estimation annuelle, sans effet de lancement ajouté.
export function quatreMois(res) {
  return { ca: res.annuel.map((x) => centaine(x / 3)), ventes: res.ventes.map((x) => Math.round(x / 3)) }
}

// Score par persona : douleur principale +3, secondaires +1, signaux des réponses +1.
export function scorePersonas(r) {
  const s = { A: 0, B: 0, C: 0, D: 0 }
  if (r.douleur) s[r.douleur] += 3
  ;(r.secondaires || []).forEach((p) => { s[p] += 1 })
  if (r.eleves === '50-150' || r.eleves === 'plus150') s.A += 0.5
  if (r.formations === '4+' || r.international === 'oui') s.D += 0.5
  if (r.jours === '3-4' || r.jours === '5+') s.C += 0.5
  const tri = Object.entries(s).sort((a, b) => b[1] - a[1])
  return { principal: tri[0][0], secondaire: tri[1][1] > 0 ? tri[1][0] : null, scores: s }
}

// Score de qualification sur 100 → haut (rendez-vous), moyen (vidéo puis rendez-vous), hors cible.
export function scoreLead(r) {
  if (horsCible(r)) return { score: 0, niveau: 'hors_cible' }
  let s = 0
  s += { independant: 5, centre: 15, multi: 20 }[r.structure] || 0
  s += { moins20: 0, '20-50': 10, '50-150': 15, plus150: 20 }[r.eleves] || 0
  s += { 0: 0, moins2000: 5, '2000-10000': 10, plus10000: 15 }[r.communaute] || 0
  s += { trimestre: 25, '3-6mois': 12, pas_maintenant: 0 }[r.investir] || 0
  s += { moi: 10, associe: 6, direction: 4 }[r.decision] || 0
  const notes = Object.values(r.notes || {})
  if (notes.length) s += Math.round((notes.reduce((a, b) => a + b, 0) / notes.length / 5) * 10)
  s = Math.min(100, s)
  return { score: s, niveau: s >= 60 ? 'haut' : 'moyen' }
}
