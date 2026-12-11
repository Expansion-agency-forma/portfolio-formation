import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Cta from '../components/Cta'
import AvisClients from '../components/AvisClients'
import Footer from '../components/Footer'
import FicheVideo from '../components/FicheVideo'
import { REALISATIONS, TYPES } from '../data/realisations'
import { CALENDLY_URL } from '../seo/site'
import '../styles/secteur.css'
import '../styles/realisations.css'

const SECTEURS_DISPO = ['Tous', ...Array.from(new Set(REALISATIONS.map((r) => r.secteur)))]

function Realisations() {
  const [type, setType] = useState('tous')
  const [secteur, setSecteur] = useState('Tous')

  const liste = useMemo(
    () =>
      REALISATIONS.filter(
        (r) => (type === 'tous' || r.type === type) && (secteur === 'Tous' || r.secteur === secteur),
      ),
    [type, secteur],
  )

  const nbPratique = REALISATIONS.filter((r) => r.type === 'pratique').length
  const nbTheorie = REALISATIONS.filter((r) => r.type === 'theorie').length
  const nbCoulisses = REALISATIONS.filter((r) => r.type === 'coulisses').length

  return (
    <>
      <Navbar
        items={[
          { href: '/#services', label: 'Comment ça marche' },
          { href: '/diagnostic', label: 'Combien rapporte ma formation en ligne ?', className: 'navbar__simu' },
          { href: '/#temoignages', label: 'Avis' },
          { href: '/#faq', label: 'FAQ' },
          { href: 'https://expansion-formation.com', label: 'Entreprises' },
        ]}
        crossLink={{ to: '/', label: 'Accueil' }}
        cta={{ href: CALENDLY_URL, label: 'Réserver un appel' }}
      />

      <main className="realisations">
        <section className="secteur-hero real-hero">
          <nav className="secteur-fil" aria-label="Fil d’Ariane">
            <Link to="/">Accueil</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Nos réalisations</span>
          </nav>
          <span className="eyebrow">Nos réalisations</span>
          <h1 className="secteur-hero__titre">
            Des formations filmées <span className="secteur-hero__italique">dans les centres de nos clients</span>
          </h1>
          <p className="secteur-hero__intro">
            Voici des extraits de formations que nous avons tournées, montées et mises en ligne. Deux formats se
            complètent : la <strong>pratique</strong>, où l’on filme les gestes en situation sous plusieurs angles,
            et la <strong>théorie</strong>, où le formateur explique face caméra. Lancez un extrait pour voir le
            rendu final, tel que vos élèves le verront.
          </p>
          <ul className="real-chiffres">
            <li>
              <strong>{REALISATIONS.length}</strong> extraits
            </li>
            <li>
              <strong>{nbPratique}</strong> en pratique
            </li>
            <li>
              <strong>{nbTheorie}</strong> en théorie
            </li>
            {nbCoulisses > 0 && (
              <li>
                <strong>{nbCoulisses}</strong> en coulisses
              </li>
            )}
          </ul>
        </section>

        <section className="real-liste" aria-label="Extraits de formations">
          <div className="real-filtres">
            <div className="real-filtres__groupe" role="group" aria-label="Format">
              {TYPES.map((t) => (
                <button
                  key={t.value}
                  type="button"
                  className={`real-filtre${type === t.value ? ' is-actif' : ''}`}
                  aria-pressed={type === t.value}
                  onClick={() => setType(t.value)}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="real-filtres__groupe" role="group" aria-label="Secteur">
              {SECTEURS_DISPO.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`real-filtre real-filtre--secteur${secteur === s ? ' is-actif' : ''}`}
                  aria-pressed={secteur === s}
                  onClick={() => setSecteur(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {liste.length > 0 ? (
            <div className="real-grille">
              {liste.map((v) => (
                <FicheVideo key={v.id} video={v} />
              ))}
            </div>
          ) : (
            <p className="real-vide">Pas encore d’extrait pour ce choix. Essayez un autre secteur.</p>
          )}
        </section>
        <AvisClients />
      </main>

      <Cta />
      <Footer />
    </>
  )
}

export default Realisations
