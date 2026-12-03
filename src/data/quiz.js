// ============================================================================
// QUIZ « DIAGNOSTIC FORMATION EN LIGNE » — FICHIER DE CONTENU
// ----------------------------------------------------------------------------
// Tous les textes du quiz sont ici. Vous pouvez les modifier sans toucher au code.
// Règles : vouvoiement, tournures neutres (pas de point médian), « en présentiel »,
// aucun concurrent cité, aucun prix de nos prestations, aucun chiffre inventé.
// Les emplacements à remplir sont marqués  À REMPLIR  : tant qu'ils sont vides,
// le bloc correspondant ne s'affiche pas (rien de faux n'apparaît en ligne).
// ============================================================================

// ---------------------------------------------------------------- Réglages ---

// Nombre réel de centres accompagnés (affiché sur l'écran « Vous n'êtes pas le premier »).
// À REMPLIR — laisser '' pour ne rien afficher.
export const NB_CENTRES_ACCOMPAGNES = ''

// Lien Calendly (réservation pour les scores hauts) : le même que le simulateur actuel.
export { CALENDLY_URL as CALENDLY_QUIZ } from '../lib/simulateur'

// Taux de closing constaté sur les formations éligibles au CPF (ex. '60 %').
// À REMPLIR — laisser '' : l'encart CPF s'affiche alors sans pourcentage.
export const CPF_TAUX_CLOSING = ''

// Vidéos Loom par spécialité (score moyen et hors cible). À REMPLIR : URL de partage Loom.
export const LOOMS = {
  onglerie: '',
  cils: '',
  esthetique: '',
  maquillage: '',
  coiffure: '',
  'bien-etre': '',
  animalier: '',
  btp: '',
  energie: '',
  mecanique: '',
  cuisine: '',
  autre: '',
}

// Contenu gratuit proposé aux profils hors cible.
export const CONTENU_GRATUIT = [
  { titre: 'Combien de temps pour créer une formation en ligne ?', lien: '/ressources/combien-de-temps-creer-formation-en-ligne' },
  { titre: 'Une formation en ligne est-elle rentable ?', lien: '/ressources/formation-en-ligne-rentable' },
  { titre: 'Vendre sa formation en ligne : les stratégies qui marchent', lien: '/ressources/vendre-formation-en-ligne-strategies' },
]

// -------------------------------------------------------------- Spécialités ---
// « eleves » sert à personnaliser les phrases : « vos élèves en prothésie ongulaire ».
export const SPECIALITES = [
  // Beauté d'abord, puis les autres métiers manuels.
  { value: 'onglerie', label: 'Onglerie', icone: 'ongle', eleves: 'vos élèves en prothésie ongulaire', geste: 'la pose' },
  { value: 'cils', label: 'Cils et regard', icone: 'oeil', eleves: 'vos élèves en extension de cils', geste: 'la pose de cils' },
  { value: 'esthetique', label: 'Esthétique et soins', icone: 'goutte', eleves: 'vos élèves en esthétique', geste: 'le soin' },
  { value: 'maquillage', label: 'Maquillage', icone: 'pinceau', eleves: 'vos élèves en maquillage', geste: 'la technique' },
  { value: 'coiffure', label: 'Coiffure', icone: 'ciseaux', eleves: 'vos élèves en coiffure', geste: 'la technique' },
  { value: 'bien-etre', label: 'Massage et bien-être', icone: 'main', eleves: 'vos élèves en massage', geste: 'le protocole' },
  { value: 'animalier', label: 'Toilettage et animaux', icone: 'patte', eleves: 'vos élèves en toilettage', geste: 'la technique' },
  { value: 'btp', label: 'BTP et bâtiment', icone: 'batiment', eleves: 'vos stagiaires', geste: 'la pratique sur chantier' },
  { value: 'energie', label: 'Solaire et énergie', icone: 'soleil', eleves: 'vos stagiaires', geste: 'l’installation' },
  { value: 'mecanique', label: 'Mécanique et auto', icone: 'outil', eleves: 'vos stagiaires en mécanique', geste: 'la pratique' },
  { value: 'cuisine', label: 'Cuisine et pâtisserie', icone: 'toque', eleves: 'vos élèves en cuisine', geste: 'la recette' },
  { value: 'autre', label: 'Autre métier', icone: 'etincelle', eleves: 'vos élèves', geste: 'la pratique' },
]

export const STRUCTURES = [
  { value: 'independant', label: 'Je forme en indépendant' },
  { value: 'centre', label: 'J’ai un centre avec une équipe' },
  { value: 'multi', label: 'J’ai un organisme multi-formations' },
]

// ----------------------------------------------------------------- Douleurs ---
// Chaque douleur pointe vers un persona (A, B, C, D). Les noms ne s'affichent jamais.
export const DOULEURS = [
  // « vous » : la même idée, reformulée pour le diagnostic (« vous nous avez dit que… »).
  { value: 'A', label: 'Mes sessions sont pleines, je refuse des élèves', vous: 'vos sessions sont pleines et vous devez refuser des élèves' },
  { value: 'B', label: 'Mon chiffre d’affaires dépend trop du CPF', vous: 'votre chiffre d’affaires dépend beaucoup du CPF' },
  { value: 'C', label: 'Je passe trop de temps en présentiel', vous: 'vous passez trop de temps en présentiel' },
  { value: 'D', label: 'Je veux développer mon activité : nouvelles formations, nouveaux marchés', vous: 'vous voulez développer votre activité vers de nouvelles formations ou de nouveaux marchés' },
]

// ------------------------------------------------------------- Témoignages ---
// Clients réels uniquement. Un bloc vide (citation '') ne s'affiche pas.
// persona : A, B, C ou D (celui qui lui ressemble le plus) ; specialite : voir SPECIALITES.
// photo : chemin d'une image dans /public (ex. '/temoignages/prenom.jpg').
// video : lien direct vers un .mp4 (vertical de préférence, 30 à 90 s, sous-titré).
// affiche : image affichée avant la lecture. apres : ce qui a changé, en une phrase (facultatif).
// Un témoignage s'affiche dès qu'il a un prénom ET une citation ou une vidéo.
// formulaire: true → cette vidéo s'affiche aussi sous le formulaire (une seule).
export const TEMOIGNAGES = [
  { persona: 'A', specialite: 'onglerie', prenom: '', centre: '', ville: '', photo: '', citation: '', video: '', affiche: '', apres: '' }, // À REMPLIR
  { persona: 'B', specialite: 'btp', prenom: '', centre: '', ville: '', photo: '', citation: '', video: '', affiche: '', apres: '' }, // À REMPLIR
  { persona: 'C', specialite: 'cils', prenom: '', centre: '', ville: '', photo: '', citation: '', video: '', affiche: '', apres: '' }, // À REMPLIR (client qui a récupéré du temps)
  { persona: 'D', specialite: 'esthetique', prenom: '', centre: '', ville: '', photo: '', citation: '', video: '', affiche: '', apres: '' }, // À REMPLIR
  { persona: 'A', specialite: 'coiffure', prenom: '', centre: '', ville: '', photo: '', citation: '', video: '', affiche: '', apres: '' }, // À REMPLIR
]

// ------------------------------------------------------- Question « oui » ---
export const QUESTION_OUI = {
  titre: 'Une formation que vos élèves peuvent suivre **depuis chez eux, à leur rythme** : pensez-vous que ça vous apporterait plus d’inscriptions ?',
  options: [
    { value: 'oui', label: 'Oui, sûrement', icone: 'courbe' },
    { value: 'peut-etre', label: 'Peut-être, ça dépend des élèves', icone: 'personnes' },
    { value: 'non', label: 'Je ne pense pas', icone: 'pause' },
  ],
  apres: {
    oui: 'C’est ce que cherchent beaucoup d’élèves aujourd’hui : apprendre quand ils le peuvent, sans attendre la prochaine session.',
    'peut-etre': 'C’est juste, tout dépend du public. Pour une bonne partie des élèves, pouvoir apprendre à son rythme fait la différence.',
    non: 'C’est vrai pour certains publics. Pour d’autres, la souplesse est justement ce qui déclenche l’inscription.',
  },
}

export const DEPUIS = [
  { value: 'recent', label: 'Je viens d’y penser' },
  { value: 'mois', label: 'Depuis quelques mois' },
  { value: 'an', label: 'Depuis plus d’un an' },
  { value: 'annees', label: 'Depuis plusieurs années' },
]

// ------------------------------------------------------------------ Personas ---
// Pour chaque persona : phrases à noter, questions propres, résultat voulu,
// diagnostic, angle mort, plan, bloc secondaire, angle d'appel (interne).
export const PERSONAS = {
  A: {
    phrases: [
      'Je dois refuser des élèves faute de places',
      'Mes sessions se remplissent plusieurs mois à l’avance',
      'Pour gagner plus, je n’ai pas d’autre solution que d’ajouter des sessions',
    ],
    questions: [
      {
        id: 'refus',
        titre: 'Combien de demandes devez-vous **refuser ou reporter** chaque mois ?',
        options: [
          { value: 'peu', label: 'Moins de 5' },
          { value: 'moyen', label: '5 à 15' },
          { value: 'beaucoup', label: 'Plus de 15' },
        ],
      },
      {
        id: 'attente',
        titre: 'Quel est le **délai d’attente** pour une place en présentiel ?',
        options: [
          { value: 'court', label: 'Moins d’un mois' },
          { value: 'moyen', label: '1 à 3 mois' },
          { value: 'long', label: 'Plus de 3 mois' },
        ],
      },
    ],
    resultat: {
      titre: 'Dans 12 mois, qu’est-ce qui **changerait tout** ?',
      options: [
        { value: 'plus_eleves', label: 'Former beaucoup plus d’élèves sans ajouter de sessions' },
        { value: 'ca_stable', label: 'Un chiffre d’affaires qui ne dépend plus du planning' },
        { value: 'liste_attente', label: 'Ne plus perdre les personnes sur liste d’attente' },
      ],
    },
    diagnostic: {
      titre: 'Votre centre est déjà plein',
      texte: 'Votre activité a déjà prouvé sa valeur : la demande est là. Ce qui vous limite, c’est le nombre de places. Chaque demande refusée est un chiffre d’affaires qui part ailleurs.',
      angleMort: 'Les personnes que vous refusez aujourd’hui pourraient déjà suivre votre formation en ligne, en attendant une place ou à la place du présentiel.',
      chiffreCle: 'Chiffre d’affaires en ligne en plus, sans ajouter une seule session',
    },
    secondaire: 'La formation en ligne peut absorber cette demande, sans toucher à votre planning.',
    plan: [
      { titre: 'On filme votre formation dans votre centre', texte: 'Théorie et pratique, en 2 à 3 jours, avec notre équipe.' },
      { titre: 'Elle devient un produit en ligne', texte: 'Montage, habillage, mise en ligne : vos élèves l’achètent sans attendre une place.' },
      { titre: 'Votre liste d’attente devient vos premières ventes', texte: 'Les personnes déjà intéressées sont les premières à acheter.' },
    ],
    angleAppel: 'Plafond du présentiel : vendre en ligne sans ajouter de sessions',
  },

  B: {
    phrases: [
      'Mon chiffre d’affaires baisse dès que les règles du CPF changent',
      'Le suivi Qualiopi me prend beaucoup de temps',
      'J’attends parfois longtemps le paiement des dossiers',
    ],
    questions: [
      {
        id: 'partCpf',
        titre: 'Quelle part de votre chiffre d’affaires **vient du CPF** ?',
        options: [
          { value: 'moitie', label: 'Moins de la moitié' },
          { value: 'majorite', label: 'La majorité' },
          { value: 'presque_tout', label: 'Presque tout' },
        ],
      },
      {
        id: 'baisse',
        titre: 'Avez-vous ressenti **une baisse** depuis les derniers changements du CPF ?',
        options: [
          { value: 'oui_forte', label: 'Oui, nettement' },
          { value: 'oui_legere', label: 'Un peu' },
          { value: 'non', label: 'Pas vraiment' },
        ],
      },
    ],
    resultat: {
      titre: 'Dans 12 mois, qu’est-ce qui **changerait tout** ?',
      options: [
        { value: 'second_moteur', label: 'Un deuxième moteur de chiffre d’affaires, en direct' },
        { value: 'tresorerie', label: 'Être payé tout de suite, sans dossier' },
        { value: 'serenite', label: 'Moins dépendre de règles que je ne maîtrise pas' },
      ],
    },
    diagnostic: {
      titre: 'Votre chiffre d’affaires repose sur le CPF',
      texte: 'Le CPF reste un excellent levier, et il n’est pas question de l’abandonner. Mais quand il représente l’essentiel de votre chiffre d’affaires, chaque changement de règle vous touche directement.',
      angleMort: 'Une formation en ligne vendue en direct est encaissée tout de suite, sans dossier : c’est un deuxième moteur, à côté du CPF.',
      chiffreCle: 'Chiffre d’affaires encaissé en direct, sans dossier',
    },
    secondaire: 'Une formation vendue en direct vous apporte un deuxième moteur, à côté du CPF.',
    plan: [
      { titre: 'On filme votre formation dans votre centre', texte: 'Théorie et pratique : votre contenu existe déjà, on le transforme en produit en ligne.' },
      { titre: 'Une offre en vente directe', texte: 'Un format accessible, payé directement par l’élève, à côté de votre offre CPF.' },
      { titre: 'Deux moteurs au lieu d’un', texte: 'Le CPF continue, la vente directe sécurise votre trésorerie.' },
    ],
    angleAppel: 'Dépendance au CPF : un deuxième moteur en vente directe, sans attaquer le CPF',
  },

  C: {
    phrases: [
      'Je répète la même théorie à chaque session',
      'En fin de semaine, la fatigue physique se fait vraiment sentir',
      'Si je m’arrête une semaine, mon chiffre d’affaires s’arrête aussi',
    ],
    questions: [
      {
        id: 'jours',
        titre: 'Combien de **jours par semaine** passez-vous en présentiel ?',
        options: [
          { value: '1-2', label: '1 à 2 jours' },
          { value: '3-4', label: '3 à 4 jours' },
          { value: '5+', label: '5 jours ou plus' },
        ],
      },
      {
        id: 'tempsLibre',
        titre: 'Si vous vous **libériez du temps**, vous en feriez quoi ?',
        options: [
          { value: 'developper', label: 'Développer l’activité' },
          { value: 'nouvelles', label: 'Créer de nouvelles formations' },
          { value: 'perso', label: 'Retrouver du temps personnel' },
          { value: 'clientes', label: 'Me consacrer à la clientèle' },
        ],
      },
      {
        id: 'garder',
        titre: 'Voulez-vous **garder du présentiel** ?',
        options: [
          { value: 'moins', label: 'Oui, mais moins' },
          { value: 'avance', label: 'Seulement pour les cours avancés' },
          { value: 'non', label: 'Non, à terme' },
        ],
      },
    ],
    resultat: {
      titre: 'Dans 12 mois, qu’est-ce qui **changerait tout** ?',
      options: [
        { value: 'moins_presentiel', label: 'Travailler moins en présentiel, en gagnant autant' },
        { value: 'deleguer', label: 'Pouvoir déléguer une partie de la formation' },
        { value: 'revenu_continu', label: 'Un revenu qui continue même quand je m’arrête' },
      ],
    },
    diagnostic: {
      titre: 'Votre activité repose sur vos épaules',
      texte: 'Le présentiel est très physique, et tout passe par vous. Votre chiffre d’affaires dépend directement de votre présence : c’est épuisant, et fragile.',
      angleMort: 'Ce que vous répétez à chaque session, la théorie comme les gestes, peut être filmé une fois et appris en vidéo.',
      chiffreCle: 'Heures libérées chaque année, en plus du chiffre d’affaires en ligne',
    },
    secondaire: 'Une formation filmée, théorie et pratique, peut vous libérer des heures chaque semaine.',
    plan: [
      { titre: 'On filme votre formation complète', texte: 'Théorie et pratique, dans votre centre, en 2 à 3 jours avec notre équipe.' },
      { titre: 'Vos élèves apprennent à leur rythme', texte: 'Les gestes sont filmés sous plusieurs angles : ils les revoient autant de fois que nécessaire.' },
      { titre: 'La formation en ligne se vend sans vous', texte: 'Un revenu qui continue même quand vous faites une pause, avec moins de jours en présentiel si vous le souhaitez.' },
    ],
    angleAppel: 'Présentiel épuisant : travailler moins, autant gagner',
  },

  D: {
    phrases: [
      'J’ai plusieurs formations qui pourraient toucher bien plus de monde',
      'Je sens que mon activité pourrait aller beaucoup plus loin',
      'Je pense à l’étranger, mais je ne sais pas par où commencer',
    ],
    questions: [
      {
        id: 'ambition',
        titre: 'Quelle est votre **priorité** de développement ?',
        options: [
          { value: 'catalogue', label: 'Mettre plusieurs formations en ligne' },
          { value: 'france', label: 'Toucher toute la France' },
          { value: 'etranger', label: 'Vendre à l’étranger' },
        ],
      },
    ],
    resultat: {
      titre: 'Dans 12 mois, qu’est-ce qui **changerait tout** ?',
      options: [
        { value: 'catalogue', label: 'Un catalogue de formations en ligne qui se vend toute l’année' },
        { value: 'notoriete', label: 'Devenir une référence dans ma spécialité' },
        { value: 'international', label: 'Des élèves dans d’autres pays' },
      ],
    },
    diagnostic: {
      titre: 'Votre savoir-faire peut aller beaucoup plus loin',
      texte: 'Votre savoir-faire peut toucher bien plus de monde que vos sessions actuelles. Aujourd’hui, il reste limité à votre ville et à votre agenda.',
      angleMort: 'Une seule formation bien filmée peut être vendue partout, et doublée dans d’autres langues si c’est dans votre projet.',
      chiffreCle: 'Chiffre d’affaires en ligne, avec le bonus de vos autres formations',
    },
    secondaire: 'Chaque formation filmée devient un produit de plus à proposer, partout en France.',
    plan: [
      { titre: 'On commence par votre formation phare', texte: 'Celle qui se vend le mieux en présentiel, filmée en entier : théorie et pratique.' },
      { titre: 'On construit votre catalogue', texte: 'Chaque nouvelle formation filmée s’ajoute à votre offre.' },
      { titre: 'On ouvre de nouveaux marchés', texte: 'Toute la France, puis d’autres langues en option, si c’est dans votre projet.' },
    ],
    angleAppel: 'Ambition : catalogue et nouveaux marchés',
  },
}

// ---------------------------------------------- « Qu'avez-vous déjà essayé ? » ---
export const DEJA_ESSAYE = [
  { value: 'rien', label: 'Rien pour l’instant', essai: '', reponse: 'C’est souvent le cas : on ne sait pas par où commencer. Bonne nouvelle, vous partez sans mauvaise habitude à corriger.' },
  { value: 'filme_seul', label: 'Filmer moi-même', essai: 'filmer vous-même', reponse: 'Filmer seul, c’est long et le rendu ne reflète pas toujours la qualité de votre formation. Le son, la lumière et le montage font la différence aux yeux de l’élève.' },
  { value: 'plateforme', label: 'Une plateforme en ligne', essai: 'passer par une plateforme en ligne', reponse: 'La plateforme héberge la formation, mais elle ne la crée pas. Sans un contenu bien filmé et structuré, elle reste vide.' },
  { value: 'reseaux', label: 'Publier sur les réseaux', essai: 'publier sur les réseaux', reponse: 'Les réseaux attirent l’attention, mais sans produit à vendre en ligne, cette attention ne se transforme pas en chiffre d’affaires.' },
  { value: 'pub', label: 'De la publicité', essai: 'faire de la publicité', reponse: 'La publicité amplifie ce qui existe déjà. Avec un produit en ligne, chaque euro dépensé peut être rentabilisé sans session en plus.' },
  { value: 'pas_temps', label: 'J’y ai pensé, sans avoir le temps', essai: '', reponse: 'C’est la raison la plus fréquente. C’est justement pour ça qu’on s’occupe de tout : tournage, montage, mise en ligne.' },
]
export const LEVIER_MANQUANT = 'À notre avis, il vous manque surtout un levier : un produit en ligne, filmé et structuré, prêt à être vendu.'

// ---------------------------------------------------------- Qualification ---
export const ELEVES = [
  { value: 'moins20', label: 'Moins de 20', n: 10 },
  { value: '20-50', label: '20 à 50', n: 35 },
  { value: '50-150', label: '50 à 150', n: 100 },
  { value: 'plus150', label: 'Plus de 150', n: 200 },
]
export const COMMUNAUTE = [
  { value: '0', label: 'Pas de communauté', n: 0 },
  { value: 'moins2000', label: 'Moins de 2 000 abonnés', n: 1000 },
  { value: '2000-10000', label: '2 000 à 10 000 abonnés', n: 5000 },
  { value: 'plus10000', label: 'Plus de 10 000 abonnés', n: 15000 },
]
export const FORMATIONS = [
  { value: '1', label: '1 formation', n: 1 },
  { value: '2-3', label: '2 à 3 formations', n: 2 },
  { value: '4+', label: '4 formations ou plus', n: 3 },
]
export const OBJECTIFS = [
  { value: 1000, label: '1 000 € par mois' },
  { value: 3000, label: '3 000 € par mois' },
  { value: 5000, label: '5 000 € par mois' },
  { value: 10000, label: '10 000 € ou plus par mois' },
]
export const INVESTIR = [
  { value: 'trimestre', label: 'Dans les 3 prochains mois', icone: 'agenda' },
  { value: '3-6mois', label: 'D’ici 3 à 6 mois', icone: 'agenda' },
  { value: 'pas_maintenant', label: 'Plus tard, je me renseigne', icone: 'pause' },
]
export const DECISION = [
  { value: 'moi', label: 'Moi' },
  { value: 'associe', label: 'Avec un associé ou une associée' },
  { value: 'direction', label: 'La direction' },
]

// Repères affichés sous le curseur du prix (aucun jugement sur le prix choisi).
export const REPERES_PRIX = 'En général : 200 à 600 € en vente directe · jusqu’à environ 1 000 € avec un coaching business · environ 1 500 € pour une formation éligible au CPF.'
export const INFO_PRIX_HAUT = 'Au-delà de 1 000 €, c’est en général avec un coaching ou via le CPF (le CPF demande une certification Qualiopi et une formation inscrite à un répertoire national).'
export const ENCART_CPF = 'Avec une formation éligible au CPF, l’élève n’avance pas les frais : la décision d’achat est en général beaucoup plus rapide, et le taux de closing nettement plus élevé.'

// Micro-oui avant le formulaire.
export const MICRO_OUI = [
  'Avoir une formation en ligne qui **se vend sans ajouter de sessions**, ça vous intéresse ?',
  'Qu’une équipe s’occupe du **tournage, du montage et de la mise en ligne**, ce serait un vrai plus ?',
  'Recevoir votre **plan détaillé** avec vos chiffres, ça vous serait utile ?',
]
