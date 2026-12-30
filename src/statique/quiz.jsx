// Le quiz complet dans les pages autonomes : questions dans le cadre de l'accueil, résultat sur /resultat.
import { createRoot } from 'react-dom/client'
import { MemoryRouter } from 'react-router-dom'
import { QuizIntegre, QuizResultat } from '../pages/Diagnostic'
import './quiz.css'

// Les liens internes sans nouvel onglet ouvrent la vraie page.
function ouvrir(e) {
  const a = e.target.closest?.('a[href^="/"]')
  if (!a || a.target === '_blank' || e.metaKey || e.ctrlKey) return
  e.preventDefault()
  e.stopPropagation()
  window.location.assign(a.href)
}
function monter(hote, contenu) {
  hote.classList.add('qz-hote')
  hote.addEventListener('click', ouvrir, true)
  createRoot(hote).render(<MemoryRouter>{contenu}</MemoryRouter>)
}

export function lancerQuiz(cadre, metier) {
  const hote = document.createElement('div')
  cadre.replaceChildren(hote)
  cadre.closest('.hero')?.classList.add('en-quiz')
  monter(hote, <QuizIntegre metier={metier} cadre={cadre} />)
}
export function afficherResultat(hote) {
  monter(hote, <QuizResultat />)
}
