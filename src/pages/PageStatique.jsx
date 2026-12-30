import { useEffect } from 'react'

// L'accueil et /publicite sont des pages HTML autonomes (src/statique/*.html).
// Quand on y arrive par un lien interne, on demande la vraie page au serveur.
function PageStatique() {
  useEffect(() => {
    if (!import.meta.env.DEV) window.location.reload()
  }, [])
  return import.meta.env.DEV ? <p>Page autonome : voir src/statique, puis « npm run build ».</p> : null
}

export default PageStatique
