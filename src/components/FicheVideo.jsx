import { useState } from 'react'
import { LIBELLE_TYPE, pointsDe } from '../data/realisations'
import { CALENDLY_URL } from '../seo/site'
import '../styles/realisations.css'

// Fiche vidéo (format « fiche formation ») : extrait + ce qui a été filmé + appel à l'action.
function FicheVideo({ video, titreNiveau = 'h3' }) {
  const [lecture, setLecture] = useState(false)
  const Titre = titreNiveau

  return (
    <article className="real-fiche">
      <div className="real-fiche__media">
        {lecture ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
            title={video.titre}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className="real-fiche__lancer"
            onClick={() => setLecture(true)}
            aria-label={`Lire l’extrait : ${video.titre}`}
          >
            <img
              src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
              alt={`Extrait de la formation en ligne ${video.titre}`}
              loading="lazy"
              decoding="async"
              width="480"
              height="360"
            />
            <span className="real-fiche__play" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5 L19 12 L8 19 Z" />
              </svg>
            </span>
          </button>
        )}
        {!lecture && <span className="real-fiche__secteur">{video.secteur}</span>}
      </div>
      <div className="real-fiche__corps">
        <span className={`real-fiche__type real-fiche__type--${video.type}`}>{LIBELLE_TYPE[video.type]}</span>
        <Titre className="real-fiche__titre">{video.titre}</Titre>
        <ul className="real-fiche__points">
          {pointsDe(video).map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <div className="real-fiche__boutons">
          <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className="btn btn--primary real-fiche__btn">
            Créer la mienne
          </a>
          <button type="button" className="btn btn--secondary real-fiche__btn" onClick={() => setLecture(true)} disabled={lecture}>
            {lecture ? 'En lecture' : 'Voir l’extrait'}
          </button>
        </div>
      </div>
    </article>
  )
}

export default FicheVideo
