// Extraits de formations tournées et montées par Expansion (vidéos YouTube non répertoriées).
// type : 'pratique' = gestes filmés en situation, 'theorie' = module face caméra, 'coulisses' = images de tournage.
// image : fichier de public/m/r (960 × 540). debut / fin (secondes) : ne montrer qu'un passage d'une vidéo longue.
// Ne mettre ici que des extraits, jamais un cours complet. Cette liste remplit la page /realisations.
export const REALISATIONS = [
  { id: 'q73My7BUyi4', image: 'headspa', titre: 'Le head spa, en coulisses', secteur: 'Bien-être', type: 'coulisses', duree: '43 s', iso: 'PT43S', date: '2026-12-02', texte: 'Des images d’une formation head spa japonais et coréen, filmée dans le salon.' },
  { id: 'PQqtxDc7v5w', image: 'sourcils', titre: 'Brow lift, halal brows et épilation au fil', secteur: 'Beauté', type: 'coulisses', duree: '2 min 28', iso: 'PT2M28S', date: '2026-12-01', texte: 'La théorie face caméra, puis les gestes filmés de près.' },
  { id: 'NbRyw0bayJY', image: 'lissage', titre: 'Le lissage', secteur: 'Coiffure', type: 'pratique', duree: '1 min 24', iso: 'PT1M24S', date: '2026-05-26', texte: 'Le brushing et le passage du fer, filmés sous plusieurs angles.' },
  { id: '-hQ9Zt9OKL8', image: 'parebrise', titre: 'Le remplacement de pare-brise', secteur: 'Automobile', type: 'pratique', duree: '31 s', iso: 'PT31S', date: '2026-04-21', texte: 'La pose filmée à l’atelier, avec les deux techniciens.' },
  { id: 'Xb462FbfVuE', image: 'onglerie', titre: 'La prothésie ongulaire', secteur: 'Beauté', type: 'pratique', duree: '1 min 36', iso: 'PT1M36S', date: '2026-04-21', texte: 'Chaque étape du baby boomer en gros plan, avec les consignes à l’écran.' },
  { id: 'IAHEIGquzNk', image: 'cils', titre: 'Les extensions de cils', secteur: 'Beauté', type: 'pratique', duree: '1 min 58', iso: 'PT1M58S', date: '2026-04-23', texte: 'La pose filmée de très près, cil par cil.' },
  { id: '8womN1-nUWs', image: 'extensions-cheveux', titre: 'Les extensions de cheveux', secteur: 'Coiffure', type: 'theorie', duree: '48 s', iso: 'PT48S', date: '2026-05-26', texte: 'La formatrice explique face caméra, puis montre la matière.' },
  { id: 'nxySrdVvxTw', image: 'tatouage', titre: 'Le tatouage éphémère : introduction', secteur: 'Beauté', type: 'theorie', duree: '1 min 19', iso: 'PT1M19S', date: '2026-03-24', texte: 'Le premier module, où la formatrice présente son métier.' },
  { id: 'MA0ZBbgJJrA', image: 'cils-pose', titre: 'Les extensions de cils : la pose', secteur: 'Beauté', type: 'pratique', duree: '1 min 24', iso: 'PT1M24S', date: '2026-04-21', texte: 'La formatrice montre son matériel et ses gestes sur modèle.' },
  { id: 'FWXRC72DbnU', image: 'pieces-auto', titre: 'Le magasin de pièces auto', secteur: 'Automobile', type: 'theorie', duree: '37 s', iso: 'PT37S', date: '2026-04-21', texte: 'Un module pour apprendre à organiser son magasin.' },
  { id: 'hjY2-OmpSY4', image: 'trace', titre: 'Le tatouage éphémère : s’entraîner au tracé', secteur: 'Beauté', type: 'pratique', duree: '1 min', iso: 'PT1M', date: '2026-03-24', texte: 'Un passage du module où l’élève s’exerce sur papier.', debut: 590, fin: 650 },
  { id: 'f0bu068Hx-k', image: 'blanchiment', titre: 'Le blanchiment dentaire', secteur: 'Santé', type: 'theorie', duree: '15 s', iso: 'PT15S', date: '2026-04-21', texte: 'Les points clés s’affichent pendant que la formatrice parle.' },
  { id: 'Gq7jg2S1s38', image: 'peau', titre: 'Le tatouage éphémère : peau et sécurité', secteur: 'Beauté', type: 'theorie', duree: '1 min 03', iso: 'PT1M3S', date: '2026-03-24', texte: 'Le cours sur la peau, avec des photos au bon moment.' },
  { id: 'CN0Rx9H9mK0', image: 'tarifs', titre: 'Le tatouage éphémère : fixer ses tarifs', secteur: 'Beauté', type: 'theorie', duree: '1 min 14', iso: 'PT1M14S', date: '2026-03-24', texte: 'Un module face caméra pour aider l’élève à fixer ses prix.' },
  { id: 'NpkzggEwxHM', image: 'se-lancer', titre: 'Le tatouage éphémère : se lancer', secteur: 'Beauté', type: 'theorie', duree: '1 min 10', iso: 'PT1M10S', date: '2026-03-24', texte: 'Le dernier module, pour trouver ses premières clientes.' },
]

export const TYPES = [
  { value: 'tous', label: 'Tout voir' },
  { value: 'pratique', label: 'Pratique' },
  { value: 'theorie', label: 'Théorie' },
  { value: 'coulisses', label: 'Coulisses' },
]

export const LIBELLE_TYPE = { pratique: 'Pratique', theorie: 'Théorie', coulisses: 'Coulisses' }

const POINTS_PAR_TYPE = {
  pratique: [
    'Gestes filmés en situation, sous plusieurs angles',
    'Conseils du formateur mis en avant à l’écran',
    'Tourné sur place, dans le centre du client',
  ],
  theorie: [
    'Module face caméra, avec prompteur',
    'Points clés affichés à l’écran',
    'Tourné sur place, dans le centre du client',
  ],
  coulisses: [
    'Les coulisses d’un tournage Expansion',
    'Plusieurs caméras et prompteur sur place',
    'Une formation en ligne prête à vendre',
  ],
}

export const pointsDe = (video) => video.points || POINTS_PAR_TYPE[video.type] || POINTS_PAR_TYPE.pratique
