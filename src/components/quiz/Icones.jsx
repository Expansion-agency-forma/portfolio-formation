// Icônes du quiz (trait fin, style « outline »), choisies d'après le texte de l'option.
const P = {
  cible: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3.5" /></>,
  agenda: <><rect x="4" y="5.5" width="16" height="14" rx="2.5" /><path d="M8 3.5v4M16 3.5v4M4 10h16" /></>,
  horloge: <><circle cx="12" cy="12" r="8" /><path d="M12 7.5V12l3 2" /></>,
  euro: <><path d="M16.5 7.2A6 6 0 1 0 16.5 16.8" /><path d="M5 10.5h8M5 13.5h8" /></>,
  courbe: <><path d="M4 16l5-5 3.5 3.5L20 7" /><path d="M15 7h5v5" /></>,
  baisse: <><path d="M4 8l5 5 3.5-3.5L20 17" /><path d="M15 17h5v-5" /></>,
  personnes: <><circle cx="9" cy="9" r="3.2" /><path d="M3.5 19a5.5 5.5 0 0 1 11 0" /><circle cx="16.5" cy="8.5" r="2.6" /><path d="M15.5 13.6A4.6 4.6 0 0 1 20.5 18" /></>,
  personne: <><circle cx="12" cy="8.5" r="3.5" /><path d="M5 19.5a7 7 0 0 1 14 0" /></>,
  batiment: <><path d="M4 20V8l8-4 8 4v12" /><path d="M9 20v-5h6v5M4 20h16" /></>,
  globe: <><circle cx="12" cy="12" r="8" /><path d="M4 12h16M12 4c2.5 2.5 2.5 13.5 0 16M12 4c-2.5 2.5-2.5 13.5 0 16" /></>,
  lecture: <><rect x="3.5" y="5.5" width="17" height="13" rx="2.5" /><path d="M10.5 9.5v5l4-2.5z" /></>,
  camera: <><rect x="3.5" y="7" width="12.5" height="10" rx="2" /><path d="M16 10.5l4.5-2.5v8L16 13.5" /></>,
  ecran: <><rect x="3.5" y="4.5" width="17" height="11.5" rx="2" /><path d="M9 20h6M12 16v4" /></>,
  megaphone: <><path d="M4 10v4h3l7 4V6L7 10z" /><path d="M17.5 9.5a3.5 3.5 0 0 1 0 5" /></>,
  document: <><path d="M7 3.5h7l4 4v13H7z" /><path d="M14 3.5v4h4M9.5 12h6M9.5 15.5h6" /></>,
  etincelle: <><path d="M12 4v4M12 16v4M4 12h4M16 12h4M6.5 6.5l2.5 2.5M15 15l2.5 2.5M17.5 6.5L15 9M9 15l-2.5 2.5" /></>,
  pile: <><path d="M12 4l8 4-8 4-8-4z" /><path d="M4 12l8 4 8-4M4 16l8 4 8-4" /></>,
  ongle: <><path d="M9 20v-9a3 3 0 0 1 6 0v9" /><path d="M9 13h6" /></>,
  oeil: <><path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z" /><circle cx="12" cy="12" r="2.6" /></>,
  ciseaux: <><circle cx="6.5" cy="7" r="2.5" /><circle cx="6.5" cy="17" r="2.5" /><path d="M8.6 8.4L20 17M8.6 15.6L20 7" /></>,
  outil: <><path d="M14.5 5.5a4 4 0 0 0 5 5L11 19a2.1 2.1 0 0 1-3-3z" /></>,
  goutte: <><path d="M12 3.5s6 6.5 6 10.5a6 6 0 0 1-12 0c0-4 6-10.5 6-10.5z" /></>,
  pinceau: <><path d="M19 4.5l-8.5 8.5" /><path d="M11 13c-2.2-.4-4.5 1-4.8 3.6-.2 1.3-.8 2.4-2.2 3 3 .9 6.7.4 7.9-2.4.5-1.2.3-2.6-.9-4.2z" /></>,
  main: <><path d="M8 12.5V6.5a1.5 1.5 0 0 1 3 0v5M11 11V5a1.5 1.5 0 0 1 3 0v6M14 11V6.5a1.5 1.5 0 0 1 3 0V14a6 6 0 0 1-6 6h-.5a5.5 5.5 0 0 1-4.6-2.5L3.8 14a1.5 1.5 0 0 1 2.4-1.8L8 14" /></>,
  patte: <><circle cx="7" cy="9.5" r="1.8" /><circle cx="10.5" cy="6.5" r="1.8" /><circle cx="14.5" cy="6.5" r="1.8" /><circle cx="17.5" cy="10" r="1.8" /><path d="M12 12c-2.8 0-5 3.2-5 5.3 0 1.6 1.4 2.2 2.6 1.8 1-.3 1.6-.6 2.4-.6s1.4.3 2.4.6c1.2.4 2.6-.2 2.6-1.8 0-2.1-2.2-5.3-5-5.3z" /></>,
  soleil: <><circle cx="12" cy="12" r="3.8" /><path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6" /></>,
  toque: <><path d="M7 14.5a4 4 0 0 1-.5-7.9 5.5 5.5 0 0 1 11 0 4 4 0 0 1-.5 7.9" /><path d="M7 14.5V20h10v-5.5M7 17h10" /></>,
  plus: <><circle cx="12" cy="12" r="8" /><path d="M12 8.5v7M8.5 12h7" /></>,
  pause: <><circle cx="12" cy="12" r="8" /><path d="M10 9v6M14 9v6" /></>,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  croix: <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />,
}

export function Icone({ nom, className = 'qz-icone' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {P[nom] || P.cible}
    </svg>
  )
}

// Barres de niveau pour les réponses ordonnées (« moins de 20 », « 20 à 50 »…)
export function Niveau({ n, total }) {
  const nb = Math.max(3, Math.min(total, 4))
  return (
    <svg className="qz-icone" viewBox="0 0 24 24" aria-hidden="true">
      {Array.from({ length: nb }).map((_, k) => {
        const h = 5 + k * (12 / (nb - 1))
        return <rect key={k} x={4 + k * (16 / nb) + 0.6} y={19 - h} width={16 / nb - 2.2} height={h} rx="1.2" fill="currentColor" opacity={k <= n ? 1 : 0.22} />
      })}
    </svg>
  )
}

const REGLES = [
  [/onglerie|ongle|prothésie/i, 'ongle'],
  [/cils|regard/i, 'oeil'],
  [/esthétique|soins/i, 'goutte'],
  [/coiffure/i, 'ciseaux'],
  [/vtc|btp|technique/i, 'outil'],
  [/autre spécialité/i, 'etincelle'],
  [/indépendant/i, 'personne'],
  [/équipe|associ/i, 'personnes'],
  [/multi|plusieurs formations|catalogue/i, 'pile'],
  [/^moi$/i, 'personne'],
  [/pleines|refuse|liste d.attente/i, 'agenda'],
  [/cpf|dossier|règles/i, 'document'],
  [/présentiel|temps|déléguer/i, 'horloge'],
  [/développer|nouvelles|nouveaux|moteur|croissance/i, 'courbe'],
  [/étranger|pays|international|france/i, 'globe'],
  [/filmer/i, 'camera'],
  [/plateforme/i, 'ecran'],
  [/réseaux|publicité|référence|notoriété/i, 'megaphone'],
  [/rien pour|pas eu le temps|sans avoir le temps|pas pour l.instant/i, 'pause'],
  [/chiffre d.affaires|revenu|payé|trésorerie|€/i, 'euro'],
  [/élèves|clientèle/i, 'personnes'],
  [/sérénité|maîtrise/i, 'cible'],
  [/ce trimestre|mois/i, 'agenda'],
]

export function nomIcone(label = '') {
  for (const [re, nom] of REGLES) if (re.test(label)) return nom
  return null
}

// Réponses « ordonnées » : tranches chiffrées ou de durée
export function estOrdonnee(options) {
  return options.length >= 3 && options.every((o) => /^(moins|plus|\d|je viens|depuis|pas de communauté|seulement|presque|la majorité|un peu|oui, nettement|pas vraiment)/i.test(o.label))
}
