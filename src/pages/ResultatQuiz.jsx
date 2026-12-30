// Page de résultat du quiz : le chiffre, ce qui peut le faire monter, puis l'appel.
import { useEffect, useRef, useState } from 'react'
import { DOULEURS, PERSONAS, SPECIALITES } from '../data/quiz'
import { calculerPotentiel, quatreMois, scorePersonas } from '../lib/quizCalcul'
import '../styles/resultat.css'

const euros = (x) => `${Math.round(x).toLocaleString('fr-FR').replace(/\s/g, '\u00a0')}\u00a0€`
const plage = ([a, b]) => (a === b ? euros(b) : `${euros(a)} à ${euros(b)}`)
const minuscule = (t = '') => t.charAt(0).toLowerCase() + t.slice(1)

const APPEL = [
  ['Votre chiffre, affiné', 'On reprend cette simulation avec votre vrai programme et votre public.'],
  ['Le bon prix de vente', 'On regarde ce qui se tient pour votre formation. C’est vous qui décidez.'],
  ['Votre plan de tournage', 'Ce qu’on filme, combien de jours, et une idée du budget.'],
  ['Vos premières ventes', 'À qui la proposer en premier, et comment.'],
]

const AVIS = [
  { cle: 'melanie', nom: 'Mélanie, L’Atypique Headspa', texte: 'Quatre formations filmées en deux jours.', duree: '2 min 30' },
  { cle: 'nadia', nom: 'Nadia, NDA Beauty', texte: 'Juste après sa dernière prise.', duree: '32 s' },
  { cle: 'johanna', nom: 'Johanna, Beauty Mood', texte: '« Il faut se faire confiance et il faut se lancer. »', duree: '1 min 14' },
]

function Avis({ a }) {
  const video = useRef(null)
  const [lu, setLu] = useState(false)
  const lire = () => {
    document.querySelectorAll('video').forEach((v) => v.pause())
    setLu(true)
    video.current.play().catch(() => {})
    video.current.focus()
  }
  return (
    <figure className={lu ? 'lu' : ''}>
      <div>
        <video ref={video} className={`rz-v-${a.cle}`} preload="none" playsInline controls={lu} poster={`/m/p_${a.cle}.jpg`} src={`/m/t_${a.cle}.mp4`} onEnded={() => { setLu(false); video.current.load() }} />
        {!lu && (
          <button type="button" onClick={lire} aria-label={`Lire le témoignage de ${a.nom}, ${a.duree}`}>
            <i aria-hidden="true" />
            <span>{a.duree}</span>
          </button>
        )}
      </div>
      <figcaption>
        <b>{a.nom}</b>
        {a.texte}
      </figcaption>
    </figure>
  )
}

function leviers(r, res) {
  const actuel = quatreMois(res).ca[1]
  const essai = (patch) => {
    const q = quatreMois(calculerPotentiel({ ...r, ...patch })).ca
    return q[1] > actuel ? q : null
  }
  const liste = []
  const plus = Math.round((res.prix * 1.5) / 10) * 10
  const prix = plus <= 1000 ? essai({ prixEnLigne: plus }) : null
  liste.push({
    titre: 'Votre prix',
    texte: prix ? `À ${euros(plus)} au lieu de ${euros(res.prix)}, vous gagnez plus même avec un peu moins de ventes\u00a0:` : 'Un accompagnement ou un suivi en plus permet de vendre plus cher, à moins d’élèves.',
    ca: prix,
  })
  if (r.formations !== '4+') {
    const une = r.formations !== '2-3'
    liste.push({
      titre: une ? 'Une deuxième formation' : 'Une formation de plus',
      texte: 'Une partie de vos élèves achète aussi la suivante\u00a0:',
      ca: essai({ formations: une ? '2-3' : '4+' }),
    })
  } else {
    liste.push({ titre: 'Votre catalogue', texte: 'Plusieurs formations vendues ensemble augmentent ce que dépense chaque élève.', ca: null })
  }
  liste.push({
    titre: 'Votre stratégie de vente',
    texte: 'La publicité et les lancements touchent des personnes qui ne vous connaissent pas encore. Rien de tout ça n’est compté dans votre chiffre.',
    ca: null,
  })
  return liste
}

export default function ResultatQuiz({ r, contact, Agenda }) {
  const agenda = useRef(null)
  const bouton = useRef(null)
  const [charger, setCharger] = useState(false)
  const [barre, setBarre] = useState(false)

  useEffect(() => {
    // L'agenda se charge quand on s'en approche ; la barre du bas s'affiche dès qu'aucun bouton n'est visible.
    const pres = new IntersectionObserver(([e]) => e.isIntersecting && setCharger(true), { rootMargin: '700px 0px' })
    pres.observe(agenda.current)
    const suivre = () => {
      const b = bouton.current?.getBoundingClientRect()
      const a = agenda.current?.getBoundingClientRect()
      if (b && a) setBarre((b.bottom < 0 || b.top > window.innerHeight - 30) && (a.top > window.innerHeight * 0.8 || a.bottom < 0))
    }
    suivre()
    window.addEventListener('scroll', suivre, { passive: true })
    return () => {
      pres.disconnect()
      window.removeEventListener('scroll', suivre)
    }
  }, [])

  const [reserve, setReserve] = useState(false)
  const merci = useRef(null)
  useEffect(() => {
    const ecoute = (e) => e.origin === 'https://calendly.com' && e.data?.event === 'calendly.event_scheduled' && setReserve(true)
    window.addEventListener('message', ecoute)
    return () => window.removeEventListener('message', ecoute)
  }, [])
  useEffect(() => {
    if (!reserve) return
    merci.current.focus({ preventScroll: true })
    merci.current.scrollIntoView({ block: 'start' })
  }, [reserve])

  const reserver = (e) => {
    e.preventDefault()
    setCharger(true)
    const doux = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    agenda.current.scrollIntoView({ behavior: doux ? 'smooth' : 'auto', block: 'start' })
  }

  const res = calculerPotentiel(r)
  const q = quatreMois(res)
  const petit = q.ca[1] < 1000 && res.objectif > 0
  const spe = SPECIALITES.find((s) => s.value === r.specialite)
  const { principal } = scorePersonas(r)
  const P = PERSONAS[principal]
  // Onglerie et cils : Nadia en premier ; les autres métiers : Mélanie.
  const avis = ['onglerie', 'cils'].includes(r.specialite) ? [AVIS[1], AVIS[0], AVIS[2]] : AVIS
  const douleur = DOULEURS.find((d) => d.value === r.douleur)
  const semaine = Math.ceil(res.ventesMoisObjectif / 4.33)
  const s = (n) => (n > 1 ? 's' : '')
  const ventes = q.ventes[0] > 0 && q.ventes[0] !== q.ventes[1] ? `${q.ventes[0]} à ${q.ventes[1]} ventes` : `environ ${Math.max(1, q.ventes[1])} vente${s(q.ventes[1])}`

  return (
    <div className="rz">
      <div className="rz-haut">
        <div>
          <p className="rz-sur">{contact?.prenom ? `${contact.prenom}, votre` : 'Votre'} simulation est prête</p>
          {petit ? (
            <>
              <h1>
                Pour atteindre votre objectif, il vous faut
                <strong>
                  {res.ventesMoisObjectif} vente{s(res.ventesMoisObjectif)} <i>par mois</i>
                </strong>
              </h1>
              <p className="rz-sous">
                À {euros(res.prix)} la formation, c’est au moins {euros(res.objectif)} par mois. Avec votre audience actuelle seule, on estime {plage(q.ca)} sur les 4
                premiers mois : c’est la visibilité qui fera la différence.
              </p>
            </>
          ) : (
            <>
              <h1>
                Votre formation en ligne pourrait générer
                <strong>
                  {euros(q.ca[0]).replace('\u00a0€', '')} <i>à</i> {euros(q.ca[1])}
                </strong>
                sur ses 4 premiers mois
              </h1>
              <p className="rz-sous">
                Soit {ventes} à {euros(res.prix)}, uniquement avec les élèves et la communauté que vous avez déjà. Sur un an : {plage(res.annuel)}.
              </p>
            </>
          )}
          <p className="rz-note">
            Chiffre d’affaires estimé d’après vos réponses, sans publicité{res.plafonne ? ', plafonné à notre meilleur résultat client' : ''}. Ce n’est pas une
            garantie de revenus.
          </p>
        </div>
        <div className="rz-appel">
          <p className="rz-appel__sur">30 minutes, offertes</p>
          <h2>Voyons ensemble comment y arriver</h2>
          <ul>
            {APPEL.map(([t]) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <a ref={bouton} className="rz-bt" href="#agenda-appel" onClick={reserver}>
            Réserver mon appel gratuit
          </a>
          <p className="rz-appel__bas">Sans engagement. Si votre projet ne s’y prête pas, on vous le dit.</p>
        </div>
      </div>

      <section className="rz-bloc rz-avis" id="avis-clients">
        <h2>Elles l’ont fait avant vous</h2>
        <div>
          {avis.map((a) => (
            <Avis key={a.cle} a={a} />
          ))}
        </div>
      </section>

      <section className="rz-bloc">
        <h2>Et vous pouvez aller beaucoup plus loin</h2>
        <p className="rz-in">Ce chiffre part de ce que vous nous avez dit. Votre prix et la stratégie que vous mettez en place peuvent le faire monter.</p>
        <div className="rz-leviers">
          {leviers(r, res).map((l) => (petit ? { ...l, ca: null, texte: l.texte.replace(/\s:$/, '.') } : l)).map((l) => (
            <div key={l.titre}>
              <h3>{l.titre}</h3>
              <p>{l.texte}</p>
              {l.ca && (
                <strong>
                  {plage(l.ca)}
                  <small>sur 4 mois</small>
                </strong>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="rz-bloc rz-preuve">
        <div>
          <strong>
            5 000 <i>à</i> 10 000 €
          </strong>
          <p>encaissés en moyenne par nos clients, 90 jours après la mise en ligne de leur formation</p>
        </div>
        <div>
          <strong>150 000 €</strong>
          <p>en 8 mois, notre meilleur résultat client</p>
        </div>
        <p className="rz-note">Résultats constatés chez des clients d’Expansion. Les vôtres dépendent de votre formation, de votre prix et de votre public.</p>
      </section>

      <section className="rz-bloc rz-vous">
        <div>
          <h2>Votre situation</h2>
          <p>
            {douleur ? `Vous nous avez dit que ${douleur.vous}. ` : ''}
            {P.diagnostic.angleMort}
          </p>
          {!petit && res.objectif > 0 && (
            <p>
              <b>Votre objectif, {euros(res.objectif)} par mois,</b> c’est {res.ventesMoisObjectif} vente{s(res.ventesMoisObjectif)} par mois
              {res.ventesMoisObjectif > 4 ? `, soit environ ${semaine} par semaine` : ''}.{' '}
              {res.objectifAtteignable ? 'Votre audience actuelle peut suffire.' : 'Pour y arriver, il faudra toucher plus de monde que votre audience actuelle. On regarde comment pendant l’appel.'}
            </p>
          )}
          {principal === 'C' && res.heuresLiberees > 0 && (
            <p>
              <b>Environ {res.heuresLiberees.toLocaleString('fr-FR')} heures par an</b> pourraient se libérer si la théorie passe en vidéo.
            </p>
          )}
        </div>
        <ol>
          {P.plan.map((e) => (
            <li key={e.titre}>
              <h3>{e.titre}</h3>
              <p>{e.texte}</p>
            </li>
          ))}
        </ol>
      </section>

      {reserve && (
        <section className="rz-bloc rz-merci" ref={merci} tabIndex={-1} aria-label="Rendez-vous réservé">
          <div>
            <h2>C’est réservé, à très vite{contact?.prenom ? `, ${contact.prenom}` : ''} !</h2>
            <p>Pour bien profiter de l’appel, gardez sous la main votre programme, votre prix actuel et vos questions.</p>
          </div>
          <a className="rz-bt" href="/">
            Revenir sur le site
          </a>
        </section>
      )}

      <section className="rz-agenda" id="agenda-appel" ref={agenda}>
        <div className="rz-agenda__txt">
          <h2>{reserve ? 'Votre rendez-vous' : 'Choisissez votre créneau'}</h2>
          <p className="rz-in">
            Un appel gratuit de 30 minutes sur votre formation{spe && spe.value !== 'autre' ? ` en ${minuscule(spe.label)}` : ''}. On a déjà vos réponses, vous n’aurez pas à tout
            répéter.
          </p>
          <dl>
            {APPEL.map(([t, d]) => (
              <div key={t}>
                <dt>{t}</dt>
                <dd>{d}</dd>
              </div>
            ))}
          </dl>
          <p className="rz-refaire" hidden={reserve}>
            <a href="/#simulateur">Refaire la simulation</a>
          </p>
        </div>
        <div className="rz-cal">{charger ? <Agenda prenom={contact?.prenom} email={contact?.email} /> : <p className="rz-in">L’agenda se charge…</p>}</div>
      </section>

      {!reserve && (
        <p className="rz-fin">
          Vous préférez réfléchir ? <a href="/realisations">Voir nos réalisations</a>
        </p>
      )}

      <div className={`rz-barre${barre && !reserve ? ' on' : ''}`} inert={barre && !reserve ? undefined : ''}>
        <span>{petit ? '30 minutes, sans engagement' : `${plage(q.ca)} sur 4 mois`}</span>
        <a className="rz-bt" href="#agenda-appel" onClick={reserver}>
          Réserver mon appel gratuit
        </a>
      </div>
    </div>
  )
}
