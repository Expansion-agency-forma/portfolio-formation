// Quiz des pages autonomes : le code n'est chargé que sur l'accueil et sur /resultat.
const UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid']

function garderCampagne() {
  const params = new URLSearchParams(window.location.search)
  const utm = Object.fromEntries(UTM.filter((k) => params.get(k)).map((k) => [k, params.get(k)]))
  if (!Object.keys(utm).length) return
  try {
    window.sessionStorage.setItem('expansion-utm', JSON.stringify(utm))
  } catch {
    /* navigation privée */
  }
}

export function brancherQuiz() {
  garderCampagne()
  const cadre = document.querySelector('#simulateur')
  if (cadre) {
    let module = null
    const charger = () => (module ||= import('./quiz.jsx'))
    // Chargé dès que la page est au repos : le clic sur un métier répond tout de suite.
    if (window.requestIdleCallback) window.requestIdleCallback(charger, { timeout: 3000 })
    else setTimeout(charger, 1500)
    cadre.addEventListener('click', (e) => {
      const lien = e.target.closest('a[data-metier]')
      if (!lien || e.metaKey || e.ctrlKey) return
      e.preventDefault()
      lien.classList.add('ok')
      charger()
        .then((m) => m.lancerQuiz(cadre, lien.dataset.metier))
        .catch(() => window.location.assign(lien.href))
    })
  }
  const resultat = document.querySelector('#resultat')
  if (resultat && !document.documentElement.classList.contains('sans')) import('./quiz.jsx').then((m) => m.afficherResultat(resultat))
}
