import { useNavigate } from 'react-router-dom'
import '../styles/simulateur.css'
import '../styles/quiz-clair.css'
import { STRUCTURES } from '../data/quiz'
import { Icone, nomIcone } from './quiz/Icones'

// Accueil : la première question du diagnostic, directement dans la page.
// Un clic enregistre la réponse et ouvre la suite sur /diagnostic.
const STOCKAGE = 'expansion-diagnostic-v1'

function Roi() {
  const navigate = useNavigate()
  const choisir = (v) => {
    try {
      window.localStorage.setItem(STOCKAGE, JSON.stringify({ i: 1, r: { structure: v }, contact: null }))
    } catch {
      /* navigation privée : le diagnostic repartira de la première question */
    }
    navigate('/diagnostic')
  }
  return (
    <section id="simulateur" className="simu-teaser">
      <div className="section-head" data-reveal>
        <span className="eyebrow">Diagnostic gratuit</span>
        <h2 className="section-head__title">
          Combien votre formation pourrait-elle{' '}
          <span className="section-head__title-italic">vous rapporter en ligne&nbsp;?</span>
        </h2>
        <p className="section-head__subtitle">
          Quelques questions sur votre activité : vous obtenez un diagnostic personnalisé, un plan et une estimation
          chiffrée de votre formation en ligne.
        </p>
      </div>
      <div className="quiz-clair qz-accueil" data-reveal="fade" style={{ '--reveal-delay': '120ms' }}>
        <p className="qz-accueil__etape">Question 1 · environ 2 minutes</p>
        <h3 className="simu-question__titre">
          Quelle est <mark className="qz-surligne">votre situation</mark> ?
        </h3>
        <div className="simu-options">
          {STRUCTURES.map((o) => (
            <button key={o.value} type="button" className="simu-option" onClick={() => choisir(o.value)}>
              <span className="qz-pastille">
                <Icone nom={nomIcone(o.label) || 'cible'} />
              </span>
              <span className="qz-option__texte">{o.label}</span>
            </button>
          ))}
        </div>
        <p className="qz-accueil__confiance">Gratuit · sans engagement · résultat immédiat</p>
      </div>
    </section>
  )
}

export default Roi
