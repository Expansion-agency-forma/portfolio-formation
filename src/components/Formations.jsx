import { Link } from 'react-router-dom'
import { SECTEURS } from '../data/secteurs'
import { REALISATIONS } from '../data/realisations'
import FicheVideo from './FicheVideo'
import '../styles/secteur.css'
import '../styles/realisations.css'

export const FORMATIONS = [
  { key: 'sourcils', title: 'Formation sourcils : brow lift, halal brows & épilation au fil', category: 'Beauté', youtubeId: 'PQqtxDc7v5w' },
  { key: 'headspacoulisses', title: 'Formation head spa : les coulisses du tournage', category: 'Bien-être', youtubeId: 'q73My7BUyi4' },
  { key: 'prothesie', title: 'Prothésie ongulaire', category: 'Beauté', youtubeId: 'Xb462FbfVuE' },
  { key: 'rehaussement', title: 'Rehaussement de cils', category: 'Beauté', youtubeId: 'tXZSF4mTKMQ' },
  { key: 'headspa', title: 'Head spa', category: 'Bien-être', youtubeId: 'fSL5LHJmxrk' },
  { key: 'parebrise', title: 'Remplacement de pare-brise', category: 'Automobile', youtubeId: '-hQ9Zt9OKL8' },
  { key: 'cils', title: 'Extensions de cils', category: 'Beauté', youtubeId: 'IAHEIGquzNk' },
  { key: 'browlift', title: 'Browlift', category: 'Beauté', youtubeId: 'RguqLvvj8BY' },
  { key: 'blanchiment', title: 'Blanchiment dentaire', category: 'Santé', youtubeId: 'f0bu068Hx-k' },
  { key: 'pieceauto', title: 'Magasin pièce auto', category: 'Automobile', youtubeId: 'FWXRC72DbnU' },
  { key: 'extensions', title: 'Extensions de cheveux', category: 'Beauté', youtubeId: '8womN1-nUWs' },
  { key: 'lissage', title: 'Lissage', category: 'Beauté', youtubeId: 'NbRyw0bayJY' },
]

// Sélection affichée sur l'accueil, au format « fiche formation » (voir REALISATIONS).
const SELECTION_ACCUEIL = ['PQqtxDc7v5w', 'q73My7BUyi4', 'Xb462FbfVuE', 'NbRyw0bayJY', '-hQ9Zt9OKL8', 'f0bu068Hx-k']

function Formations() {
  const selection = SELECTION_ACCUEIL.map((id) => REALISATIONS.find((r) => r.id === id)).filter(Boolean)

  return (
    <section id="formations" className="formations">
      <div className="section-head" data-reveal>
        <span className="eyebrow">Réalisations</span>
        <h2 className="section-head__title">
          Nos formations{' '}
          <span className="section-head__title-italic">digitalisées</span>
        </h2>
        <p className="section-head__subtitle">
          Quelques formations que nous avons tournées dans les centres de nos clients, puis montées et mises en ligne. Lancez une vidéo pour voir le rendu final.
        </p>
      </div>

      <div className="formations__grille" data-reveal="fade" style={{ '--reveal-delay': '100ms' }}>
        <div className="real-grille">
          {selection.map((v) => (
            <FicheVideo key={v.id} video={v} />
          ))}
        </div>
      </div>

      <div className="formations__tout-voir" data-reveal="fade">
        <Link to="/realisations" className="btn btn--primary">
          Voir tous nos extraits de formations
        </Link>
      </div>

      <nav className="secteurs-accueil" aria-label="Formations en ligne par secteur" data-reveal="fade">
        <span className="secteurs-accueil__titre">Votre secteur</span>
        <div className="secteurs-liens">
          {SECTEURS.map((s) => (
            <Link key={s.slug} to={s.path} className="secteurs-liens__lien">
              {s.nom}
            </Link>
          ))}
        </div>
      </nav>
    </section>
  )
}

export default Formations
