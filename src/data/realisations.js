// Extraits de formations tournées et montées par Expansion (vidéos YouTube non répertoriées).
// type : 'pratique' = gestes filmés en situation, 'theorie' = module face caméra, 'coulisses' = images de tournage.
// image : fichier de public/m/r (960 × 540). debut / fin (secondes) : ne montrer qu'un passage d'une vidéo longue.
// horsPage : gardé pour les pages métiers, mais pas montré sur /realisations.
// Ne mettre ici que des extraits, jamais un cours complet.
export const REALISATIONS = [
  { id: 'q73My7BUyi4', horsPage: true, image: 'headspa', titre: 'Le head spa, en coulisses', secteur: 'Bien-être', type: 'coulisses', duree: '43 s', iso: 'PT43S', date: '2026-12-02', texte: 'Des images d’une formation head spa japonais et coréen, filmée dans le salon.' },
  { id: 'PQqtxDc7v5w', horsPage: true, image: 'sourcils', titre: 'Brow lift, halal brows et épilation au fil', secteur: 'Beauté', type: 'coulisses', duree: '2 min 28', iso: 'PT2M28S', date: '2026-12-01', texte: 'La théorie face caméra, puis les gestes filmés de près.' },
  { id: 'NbRyw0bayJY', image: 'lissage', titre: 'Le lissage', secteur: 'Coiffure', type: 'pratique', duree: '1 min 24', iso: 'PT1M24S', date: '2026-05-26', texte: 'Le brushing et le passage du fer, filmés sous plusieurs angles.' },
  { id: '-hQ9Zt9OKL8', horsPage: true, image: 'parebrise', titre: 'Le remplacement de pare-brise', secteur: 'Automobile', type: 'pratique', duree: '31 s', iso: 'PT31S', date: '2026-04-21', texte: 'La pose filmée à l’atelier, avec les deux techniciens.' },
  { id: 'Xb462FbfVuE', image: 'onglerie', titre: 'La prothésie ongulaire', secteur: 'Onglerie', type: 'pratique', duree: '1 min 36', iso: 'PT1M36S', date: '2026-04-21', texte: 'Chaque étape du baby boomer en gros plan, avec les consignes à l’écran.' },
  { id: 'IAHEIGquzNk', image: 'cils', titre: 'Les extensions de cils', secteur: 'Beauté', type: 'pratique', duree: '1 min 58', iso: 'PT1M58S', date: '2026-04-23', texte: 'La pose filmée de très près, cil par cil.' },
  { id: '8womN1-nUWs', image: 'extensions-cheveux', titre: 'Les extensions de cheveux', secteur: 'Coiffure', type: 'theorie', duree: '48 s', iso: 'PT48S', date: '2026-05-26', texte: 'La formatrice explique face caméra, puis montre la matière.' },
  { id: 'nxySrdVvxTw', image: 'tatouage', titre: 'Le tatouage éphémère : introduction', secteur: 'Beauté', type: 'theorie', duree: '1 min 19', iso: 'PT1M19S', date: '2026-03-24', texte: 'Le premier module, où la formatrice présente son métier.' },
  { id: 'MA0ZBbgJJrA', image: 'cils-pose', titre: 'Les extensions de cils : la pose', secteur: 'Beauté', type: 'pratique', duree: '1 min 24', iso: 'PT1M24S', date: '2026-04-21', texte: 'La formatrice montre son matériel et ses gestes sur modèle.' },
  { id: 'FWXRC72DbnU', horsPage: true, image: 'pieces-auto', titre: 'Le magasin de pièces auto', secteur: 'Automobile', type: 'theorie', duree: '37 s', iso: 'PT37S', date: '2026-04-21', texte: 'Un module pour apprendre à organiser son magasin.' },
  { id: 'hjY2-OmpSY4', horsPage: true, image: 'trace', titre: 'Le tatouage éphémère : s’entraîner au tracé', secteur: 'Beauté', type: 'pratique', duree: '1 min', iso: 'PT1M', date: '2026-03-24', texte: 'Un passage du module où l’élève s’exerce sur papier.', debut: 590, fin: 650 },
  { id: 'f0bu068Hx-k', horsPage: true, image: 'blanchiment', titre: 'Le blanchiment dentaire', secteur: 'Santé', type: 'theorie', duree: '15 s', iso: 'PT15S', date: '2026-04-21', texte: 'Les points clés s’affichent pendant que la formatrice parle.' },
  { id: 'Gq7jg2S1s38', horsPage: true, image: 'peau', titre: 'Le tatouage éphémère : peau et sécurité', secteur: 'Beauté', type: 'theorie', duree: '1 min 03', iso: 'PT1M3S', date: '2026-03-24', texte: 'Le cours sur la peau, avec des photos au bon moment.' },
  { id: 'CN0Rx9H9mK0', horsPage: true, image: 'tarifs', titre: 'Le tatouage éphémère : fixer ses tarifs', secteur: 'Beauté', type: 'theorie', duree: '1 min 14', iso: 'PT1M14S', date: '2026-03-24', texte: 'Un module face caméra pour aider l’élève à fixer ses prix.' },
  { id: 'NpkzggEwxHM', horsPage: true, image: 'se-lancer', titre: 'Le tatouage éphémère : se lancer', secteur: 'Beauté', type: 'theorie', duree: '1 min 10', iso: 'PT1M10S', date: '2026-03-24', texte: 'Le dernier module, pour trouver ses premières clientes.' },
]

// Extraits hébergés sur le site (public/m/v) : <cle>.mp4 = la vidéo, p-<cle>.mp4 = l’aperçu muet, <cle>.jpg = l’image.
// son : la vidéo a une voix. Le premier s’affiche en grand.
export const EXTRAITS = [
  { cle: 'hs-rituel', titre: 'Le rituel head spa', secteur: 'Bien-être', type: 'pratique', duree: '13 s', iso: 'PT13S', date: '2026-12-30', texte: 'La vapeur, la mousse et la cascade d’eau, filmées dans le salon.' },
  { cle: 'es-fil', titre: 'L’épilation au fil', secteur: 'Beauté', type: 'pratique', duree: '10 s', iso: 'PT10S', date: '2026-12-30', texte: 'La tenue du fil, puis le geste sur modèle, sous plusieurs angles.' },
  { cle: 'll-pose', titre: 'Les extensions de cils, de la pose au résultat', secteur: 'Beauté', type: 'pratique', duree: '13 s', iso: 'PT13S', date: '2026-12-30', texte: 'Le cil pris à la pince, la pose, puis le regard terminé.' },
  { cle: 'au-botox', titre: 'Le botox capillaire', secteur: 'Coiffure', type: 'theorie', duree: '14 s', iso: 'PT14S', date: '2026-12-30', son: true, texte: 'La formatrice donne sa définition, face caméra.' },
  { cle: 'pb-pose', titre: 'Le remplacement de pare-brise', secteur: 'Automobile', type: 'pratique', duree: '30 s', iso: 'PT30S', date: '2026-12-30', son: true, texte: 'De la découpe à la pose du nouveau pare-brise, à l’atelier.' },
  { cle: 'es-brow', titre: 'Le brow lift et les halal brows', secteur: 'Beauté', type: 'pratique', duree: '12 s', iso: 'PT12S', date: '2026-12-30', texte: 'Chaque étape filmée de face, au plus près des sourcils.' },
  { cle: 'bm-gel', titre: 'Le remplissage gel', secteur: 'Onglerie', type: 'theorie', duree: '35 s', iso: 'PT35S', date: '2026-12-30', son: true, texte: 'Les points clés s’affichent pendant que la formatrice parle.' },
  { cle: 'hs-soin', titre: 'Le soin et le massage head spa', secteur: 'Bien-être', type: 'pratique', duree: '14 s', iso: 'PT14S', date: '2026-12-30', texte: 'Le massage, le brossage et le bol chantant, dans une lumière douce.' },
  { cle: 'am-nailart', titre: 'Le nail art', secteur: 'Onglerie', type: 'pratique', duree: '10 s', iso: 'PT10S', date: '2026-12-30', texte: 'Effet écaille, strass et poudre, en très gros plan.' },
  { cle: 'sd-lift', titre: 'Le lash lift coréen', secteur: 'Beauté', type: 'theorie', duree: '11 s', iso: 'PT11S', date: '2026-12-30', son: true, texte: 'La formatrice présente le matériel avant de passer à la pratique.' },
  { cle: 'll-mapping', titre: 'Les extensions de cils, le mapping', secteur: 'Beauté', type: 'pratique', duree: '8 s', iso: 'PT8S', date: '2026-12-30', texte: 'Les longueurs notées sur le patch, puis la pose cil par cil.' },
  { cle: 'am-vernis', titre: 'Le vernis semi-permanent', secteur: 'Onglerie', type: 'pratique', duree: '9 s', iso: 'PT9S', date: '2026-12-30', texte: 'La pose de la couleur et les finitions, sur modèle.' },
  { cle: 'so-film', titre: 'La pose de films solaires', secteur: 'Bâtiment', type: 'coulisses', duree: '13 s', iso: 'PT13S', date: '2026-12-30', texte: 'Le formateur explique ses outils, avec caméra, lumières et prompteur.' },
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
