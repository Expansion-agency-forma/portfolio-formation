// Extraits de formations tournées et montées par Expansion (vidéos YouTube non répertoriées).
// type : 'pratique' = gestes filmés en situation, 'theorie' = module face caméra.
// type 'coulisses' = vidéo des coulisses d'un tournage Expansion.
// points (facultatif) : ce qui a été filmé, affiché sur la fiche. Sinon, points par défaut selon le type.
// Pour ajouter un extrait : une ligne de plus, avec l'identifiant YouTube de la vidéo.
export const REALISATIONS = [
  {
    id: 'PQqtxDc7v5w',
    titre: 'Formation sourcils : brow lift, halal brows & épilation au fil',
    secteur: 'Beauté',
    type: 'coulisses',
    points: [
      'Brow lift, halal brows et épilation au fil',
      'Théorie face caméra et gestes en pratique',
      'Habillage : conseils et points clés à l’écran',
    ],
  },
  {
    id: 'q73My7BUyi4',
    titre: 'Formation head spa : les coulisses du tournage',
    secteur: 'Bien-être',
    type: 'coulisses',
    points: [
      'Coulisses du tournage dans le salon',
      'Gestes filmés sous plusieurs angles',
      'Une formation en ligne prête à vendre',
    ],
  },
  { id: 'Xb462FbfVuE', titre: 'Prothésie ongulaire', secteur: 'Beauté', type: 'pratique' },
  { id: 'tXZSF4mTKMQ', titre: 'Rehaussement de cils', secteur: 'Beauté', type: 'pratique' },
  { id: 'IAHEIGquzNk', titre: 'Extensions de cils', secteur: 'Beauté', type: 'pratique' },
  { id: 'RguqLvvj8BY', titre: 'Browlift', secteur: 'Beauté', type: 'pratique' },
  { id: 'NbRyw0bayJY', titre: 'Lissage', secteur: 'Coiffure', type: 'pratique' },
  { id: 'fSL5LHJmxrk', titre: 'Head spa', secteur: 'Bien-être', type: 'pratique' },
  { id: '-hQ9Zt9OKL8', titre: 'Remplacement de pare-brise', secteur: 'Automobile', type: 'pratique' },
  { id: 'MA0ZBbgJJrA', titre: 'Extensions de cils : la pose', secteur: 'Beauté', type: 'pratique' },
  { id: 'hjY2-OmpSY4', titre: 'Entraînement au tracé sur support', secteur: 'Beauté', type: 'pratique' },
  { id: 'HXZaxVdcPPI', titre: 'Extensions de cils : séance complète', secteur: 'Beauté', type: 'pratique' },
  { id: 'f0bu068Hx-k', titre: 'Blanchiment dentaire', secteur: 'Santé', type: 'theorie' },
  { id: '8womN1-nUWs', titre: 'Extensions de cheveux', secteur: 'Coiffure', type: 'theorie' },
  { id: 'FWXRC72DbnU', titre: 'Magasin de pièces auto', secteur: 'Automobile', type: 'theorie' },
  { id: 'nxySrdVvxTw', titre: 'Tatouage éphémère : introduction', secteur: 'Beauté', type: 'theorie' },
  { id: 'Gq7jg2S1s38', titre: 'Tatouage éphémère : peau et sécurité', secteur: 'Beauté', type: 'theorie' },
  { id: 'CN0Rx9H9mK0', titre: 'Tatouage éphémère : fixer ses tarifs', secteur: 'Beauté', type: 'theorie' },
  { id: 'NpkzggEwxHM', titre: 'Tatouage éphémère : se lancer après la formation', secteur: 'Beauté', type: 'theorie' },
  { id: 'H7TrFtPshEw', titre: 'Extensions de cils : le matériel', secteur: 'Beauté', type: 'theorie' },
  { id: '6E4vsKAzjKA', titre: 'Présentation de la formatrice', secteur: 'Beauté', type: 'theorie' },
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
