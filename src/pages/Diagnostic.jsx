// Quiz « diagnostic formation en ligne » — version de test (/diagnostic, non indexée).
// Tous les textes sont dans src/data/quiz.js ; le calcul dans src/lib/quizCalcul.js.
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/simulateur.css'
import '../styles/quiz.css'
import '../styles/quiz-clair.css'
import { Icone, Niveau, nomIcone, estOrdonnee } from '../components/quiz/Icones'
import {
  CALENDLY_QUIZ,
  COMMUNAUTE,
  CONTENU_GRATUIT,
  DECISION,
  DEJA_ESSAYE,
  DEPUIS,
  DOULEURS,
  ELEVES,
  FORMATIONS,
  INVESTIR,
  LEVIER_MANQUANT,
  LOOMS,
  MICRO_OUI,
  NB_CENTRES_ACCOMPAGNES,
  OBJECTIFS,
  PERSONAS,
  QUESTION_OUI,
  SPECIALITES,
  STRUCTURES,
  TEMOIGNAGES,
} from '../data/quiz'
import { calculerPotentiel, horsCible, scoreLead, scorePersonas } from '../lib/quizCalcul'
import { WEBHOOK_URL, normaliserEmail, normaliserTelephone } from '../lib/simulateur'
import { track, trackCustom } from '../lib/pixel'
import { evenementGA, rdvReserve } from '../lib/analytics'
import { lireSource, ajouterSourceCalendly } from '../lib/attribution'

const STOCKAGE = 'expansion-diagnostic-v2'
const euros = (x) => `${Math.round(x).toLocaleString('fr-FR')} €`

function Fleche() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// ------------------------------------------------------------- Parcours ---
// La liste des écrans dépend des réponses (persona, hors cible…).
function etapes(r) {
  const liste = ['specialite', 'structure', 'douleur', 'secondaires', 'preuve', 'oui', 'notes', 'depuis']
  const p = r.douleur && PERSONAS[r.douleur]
  if (p) p.questions.forEach((q) => liste.push(`pq:${q.id}`))
  liste.push('resultatVoulu', 'adapte', 'eleves', 'communaute')
  if (horsCible(r)) return [...liste, 'formulaire', 'resultat']
  liste.push('formations', 'prixPresentiel', 'international', 'prixEnLigne', 'objectif', 'essaye', 'essayeReponse', 'investir', 'decision', 'diagnostic', 'plan', 'microOui', 'formulaire', 'resultat')
  return liste
}

function lire() {
  try {
    return JSON.parse(window.localStorage.getItem(STOCKAGE)) || null
  } catch {
    return null
  }
}

// Phrases personnalisées à partir des réponses ------------------------------
const STRUCTURE_VOUS = {
  independant: 'Vous formez en indépendant',
  centre: 'Vous avez un centre avec une équipe',
  multi: 'Vous dirigez un organisme multi-formations',
}
// « Onglerie » → « onglerie », mais « BTP et bâtiment » reste tel quel.
function minuscule(t = '') {
  return /^[A-ZÀ-Ý]{2}/.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1)
}
function enListe(mots) {
  return mots.length > 1 ? `${mots.slice(0, -1).join(', ')} et ${mots[mots.length - 1]}` : mots[0] || ''
}
function resumeSituation(r) {
  const spe = SPECIALITES.find((s) => s.value === r.specialite)
  const qui = STRUCTURE_VOUS[r.structure] || 'Vous formez'
  const domaine = spe && spe.value !== 'autre' ? ` en ${minuscule(spe.label)}` : ''
  const eleves = ELEVES.find((e) => e.value === r.eleves)
  const volume = eleves ? `, avec ${minuscule(eleves.label)} élèves par an en présentiel` : ''
  const douleur = DOULEURS.find((d) => d.value === r.douleur)?.vous
  return `${qui}${domaine}${volume}${douleur ? `, et vous nous avez dit que ${douleur}` : ''}.`
}
function introEssais(essaye = []) {
  const faits = essaye.map((v) => DEJA_ESSAYE.find((x) => x.value === v)?.essai).filter(Boolean)
  if (faits.length) {
    return `Vous avez déjà essayé de ${enListe(faits.map((f, k) => (k ? `de ${f}` : f)))}. Ce sont de bons réflexes, mais visiblement, ça n’a pas encore suffi à vendre votre formation en ligne.`
  }
  return 'Vous n’avez pas encore franchi le pas : c’est le cas de la plupart des centres que nous accompagnons, souvent faute de temps.'
}

// Surlignage : les mots entre ** sont mis en valeur (ex. « ce qui **vous pèse** le plus »).
function surligner(texte) {
  if (typeof texte !== 'string' || !texte.includes('**')) return texte
  return texte.split('**').map((m, k) => (k % 2 ? <mark className="qz-surligne" key={k}>{m}</mark> : m))
}

// ------------------------------------------------------------- Écrans ---
function Cadre({ index, total, onRetour, children, etiquette }) {
  const titreRef = useRef(null)
  useEffect(() => {
    titreRef.current?.querySelector('h2')?.focus({ preventScroll: true })
  }, [index])
  return (
    <div className="simu-question" ref={titreRef}>
      {index > 0 && (
        <button type="button" className="qz-retour" onClick={onRetour} aria-label="Question précédente">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M14.5 6l-6 6 6 6" />
          </svg>
        </button>
      )}
      <div className="qz-progression" role="progressbar" aria-label={etiquette} aria-valuenow={index} aria-valuemin={0} aria-valuemax={total}>
        <span style={{ width: `${Math.max(4, Math.round((index / total) * 100))}%` }} />
      </div>
      {children}
    </div>
  )
}

function IconeOption({ o, k, options }) {
  if (estOrdonnee(options)) return <span className="qz-pastille"><Niveau n={k} total={options.length} /></span>
  const nom = o.icone || nomIcone(o.label)
  return <span className="qz-pastille"><Icone nom={nom || 'cible'} /></span>
}

function Choix({ titre, aide, options, onChoisir, valeur, compact = false }) {
  const ouiNon = options.length === 2 && options[0].value === 'oui'
  return (
    <>
      <h2 className="simu-question__titre" tabIndex={-1}>{surligner(titre)}</h2>
      {aide && <p className="simu-question__aide">{aide}</p>}
      {ouiNon ? (
        <div className="qz-tuiles">
          {options.map((o, k) => (
            <button key={o.value} type="button" className={`qz-tuile${valeur === o.value ? ' is-actif' : ''}`} onClick={() => onChoisir(o.value)}>
              <span className="qz-pastille qz-pastille--grande"><Icone nom={k === 0 ? 'check' : 'croix'} /></span>
              {o.label}
            </button>
          ))}
        </div>
      ) : (
        <div className={`simu-options${compact ? ' qz-options--grille' : ''}`}>
          {options.map((o, k) => (
            <button
              key={o.value}
              type="button"
              className={`simu-option${valeur === o.value ? ' is-actif' : ''}`}
              onClick={() => onChoisir(o.value)}
            >
              <IconeOption o={o} k={k} options={options} />
              <span className="qz-option__texte">{o.label}</span>
            </button>
          ))}
        </div>
      )}
    </>
  )
}

function Multi({ titre, aide, options, valeur = [], onValider, libelle = 'Continuer', vide }) {
  const [sel, setSel] = useState(valeur)
  return (
    <>
      <h2 className="simu-question__titre" tabIndex={-1}>{surligner(titre)}</h2>
      {aide && <p className="simu-question__aide">{aide}</p>}
      <div className="simu-options simu-options--multi">
        {options.map((o) => {
          const actif = sel.includes(o.value)
          return (
            <button
              key={o.value}
              type="button"
              className={`simu-option${actif ? ' is-actif' : ''}`}
              aria-pressed={actif}
              onClick={() => setSel((m) => (m.includes(o.value) ? m.filter((v) => v !== o.value) : [...m, o.value]))}
            >
              <IconeOption o={o} k={0} options={[o]} />
              <span className="qz-option__texte">{o.label}</span>
              <span className="simu-option__case" aria-hidden="true">{actif ? '✓' : ''}</span>
            </button>
          )
        })}
      </div>
      <div className="simu-actions">
        <button type="button" className="btn btn--primary" disabled={!sel.length && !vide} onClick={() => onValider(sel)}>
          {sel.length || !vide ? libelle : vide}
          <Fleche />
        </button>
      </div>
    </>
  )
}

function Notes({ phrases, valeur = {}, onValider }) {
  const [notes, setNotes] = useState(valeur)
  const complet = phrases.every((_, i) => notes[i])
  return (
    <>
      <h2 className="simu-question__titre" tabIndex={-1}>{surligner('Ces phrases vous **ressemblent**-elles ?')}</h2>
      <p className="simu-question__aide">1 = pas du tout, 5 = tout à fait.</p>
      <div className="quiz-notes">
        {phrases.map((ph, i) => (
          <div className="quiz-note" key={ph}>
            <p>« {ph} »</p>
            <div className="quiz-note__echelle" role="radiogroup" aria-label={ph}>
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  role="radio"
                  aria-checked={notes[i] === n}
                  className={notes[i] === n ? 'is-actif' : ''}
                  onClick={() => setNotes((x) => ({ ...x, [i]: n }))}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="simu-actions">
        <button type="button" className="btn btn--primary" disabled={!complet} onClick={() => onValider(notes)}>
          Continuer
          <Fleche />
        </button>
      </div>
    </>
  )
}

function CarteTemoignage({ t }) {
  const spe = SPECIALITES.find((x) => x.value === t.specialite)?.label
  const legende = (
    <figcaption className="qz-carte__legende">
      <strong>{t.prenom}{t.centre ? ` · ${t.centre}` : ''}</strong>
      {spe && <span>{spe}{t.ville ? ` · ${t.ville}` : ''}</span>}
    </figcaption>
  )
  if (t.video || t.photo) {
    return (
      <figure className="qz-carte qz-carte--media">
        {t.video ? (
          <video src={t.video} poster={t.affiche || t.photo || undefined} controls playsInline preload="none" />
        ) : (
          <img src={t.photo} alt="" loading="lazy" />
        )}
        {legende}
        {(t.citation || t.apres) && <p className="qz-carte__phrase">{t.citation ? `«\u00a0${t.citation}\u00a0»` : t.apres}</p>}
      </figure>
    )
  }
  return (
    <figure className="qz-carte qz-carte--texte">
      <blockquote>{`«\u00a0${t.citation}\u00a0»`}</blockquote>
      {t.apres && <p className="qz-carte__phrase">{t.apres}</p>}
      {legende}
    </figure>
  )
}

function Temoignages({ persona, specialite }) {
  const reels = TEMOIGNAGES.filter((t) => t.prenom && (t.citation || t.video || t.photo))
  const tri = [...reels].sort((a, b) => {
    const s = (t) => (t.persona === persona ? 2 : 0) + (t.specialite === specialite ? 1 : 0) + (t.video ? 0.5 : 0)
    return s(b) - s(a)
  })
  const choisis = tri.slice(0, 6)
  if (!choisis.length) return null
  return (
    <div className="qz-carrousel" tabIndex={0} aria-label="Témoignages de centres accompagnés">
      {choisis.map((t) => (
        <CarteTemoignage t={t} key={`${t.prenom}-${t.centre}`} />
      ))}
    </div>
  )
}

function TemoignageFormulaire() {
  const t = TEMOIGNAGES.find((x) => x.formulaire && x.video && x.prenom)
  if (!t) return null
  return (
    <div className="qz-formulaire-temoignage">
      <p className="qz-formulaire-temoignage__titre">Ce qu’en disent les centres accompagnés</p>
      <CarteTemoignage t={t} />
    </div>
  )
}

// Curseur sur une échelle logarithmique : précis entre 100 et 1 000 €, et jusqu'à 10 000 € et plus.
const PRIX_MIN = 97
const PRIX_MAX = 10000
function prixDepuisCurseur(pos) {
  const brut = PRIX_MIN * (PRIX_MAX / PRIX_MIN) ** (pos / 1000)
  const pas = brut < 1000 ? 10 : brut < 3000 ? 50 : 100
  return pos <= 0 ? PRIX_MIN : Math.round(brut / pas) * pas
}
function curseurDepuisPrix(prix) {
  const p = Math.min(PRIX_MAX, Math.max(PRIX_MIN, prix || PRIX_MIN))
  return Math.round((Math.log(p / PRIX_MIN) / Math.log(PRIX_MAX / PRIX_MIN)) * 1000)
}

function PrixEnLigne({ valeur = 400, onValider }) {
  const [prix, setPrix] = useState(valeur)
  const pos = curseurDepuisPrix(prix)
  return (
    <>
      <h2 className="simu-question__titre" tabIndex={-1}>{surligner('À quel prix aimeriez-vous vendre votre **formation en ligne** ?')}</h2>
      <p className="simu-question__aide">
        C’est votre choix : il n’y a pas de bon ou de mauvais prix. Glissez le curseur ou tapez directement votre prix.
      </p>
      <div className="simu-slider">
        <div className="simu-slider__valeur">
          <input
            className="quiz-prix"
            type="number"
            inputMode="numeric"
            min={1}
            value={prix}
            onChange={(e) => setPrix(Number(e.target.value))}
            aria-label="Prix en ligne en euros"
          />{' '}
          <span>€</span>
        </div>
        <input
          type="range"
          min={0}
          max={1000}
          step={1}
          value={pos}
          onChange={(e) => setPrix(prixDepuisCurseur(Number(e.target.value)))}
          aria-label="Prix en ligne"
          aria-valuetext={`${prix} €`}
          style={{ '--progress': `${pos / 10}%` }}
        />
        <div className="simu-slider__bornes" aria-hidden="true">
          <span>97 €</span>
          <span>10 000 € et +</span>
        </div>
      </div>
      <div className="simu-actions">
        <button type="button" className="btn btn--primary" disabled={!prix || prix < 1} onClick={() => onValider(Math.round(prix))}>
          Continuer
          <Fleche />
        </button>
      </div>
    </>
  )
}

function PrixPresentiel({ valeur = 1200, onValider }) {
  const [prix, setPrix] = useState(valeur)
  return (
    <>
      <h2 className="simu-question__titre" tabIndex={-1}>{surligner('Quel est le **prix moyen** de votre formation en présentiel ?')}</h2>
      <div className="simu-slider">
        <div className="simu-slider__valeur">
          {prix.toLocaleString('fr-FR')} <span>€</span>
        </div>
        <input
          type="range"
          min={100}
          max={5000}
          step={50}
          value={prix}
          onChange={(e) => setPrix(Number(e.target.value))}
          aria-label="Prix moyen en présentiel"
          style={{ '--progress': `${((prix - 100) / 4900) * 100}%` }}
        />
        <div className="simu-slider__bornes" aria-hidden="true">
          <span>100 €</span>
          <span>5 000 € et +</span>
        </div>
      </div>
      <div className="simu-actions">
        <button type="button" className="btn btn--primary" onClick={() => onValider(prix)}>
          Continuer
          <Fleche />
        </button>
      </div>
    </>
  )
}

function MicroOui({ onValider }) {
  const [i, setI] = useState(0)
  return (
    <>
      <p className="simu-compteur">
        {i + 1} / {MICRO_OUI.length}
      </p>
      <h2 className="simu-question__titre" tabIndex={-1}>{surligner(MICRO_OUI[i])}</h2>
      <div className="qz-tuiles" key={i}>
        <button type="button" className="qz-tuile" onClick={() => (i + 1 < MICRO_OUI.length ? setI(i + 1) : onValider())}>
          <span className="qz-pastille qz-pastille--grande"><Icone nom="check" /></span>
          Oui
        </button>
        <button type="button" className="qz-tuile" onClick={() => (i + 1 < MICRO_OUI.length ? setI(i + 1) : onValider())}>
          <span className="qz-pastille qz-pastille--grande"><Icone nom="croix" /></span>
          Pas forcément
        </button>
      </div>
    </>
  )
}

function Formulaire({ onEnvoyer, envoi }) {
  const [c, setC] = useState({ prenom: '', email: '', telephone: '' })
  const [ok, setOk] = useState(false)
  const [pot, setPot] = useState('')
  const [err, setErr] = useState({})
  const maj = (k) => (e) => setC((x) => ({ ...x, [k]: e.target.value }))
  const valider = (e) => {
    e.preventDefault()
    const er = {}
    if (!c.prenom.trim()) er.prenom = 'Indiquez votre prénom'
    const email = normaliserEmail(c.email)
    if (!email) er.email = 'Adresse e-mail invalide'
    const telephone = normaliserTelephone(c.telephone)
    if (!telephone) er.telephone = 'Numéro invalide (ex : 06 12 34 56 78)'
    if (!ok) er.ok = 'Merci de cocher cette case pour recevoir votre plan'
    setErr(er)
    if (Object.keys(er).length) return
    onEnvoyer({ prenom: c.prenom.trim(), email, telephone, robot: pot })
  }
  return (
    <form className="simu-contact" onSubmit={valider} noValidate>
      <h2 className="simu-question__titre" tabIndex={-1}>{surligner('Votre **plan** est prêt.')}</h2>
      <p className="simu-question__aide">Où vous l’envoyer ? Votre résultat chiffré s’affiche juste après.</p>
      <div className="simu-champs">
        {[
          ['prenom', 'Prénom', 'text', 'given-name'],
          ['email', 'E-mail', 'email', 'email'],
          ['telephone', 'Téléphone', 'tel', 'tel'],
        ].map(([k, label, type, auto]) => (
          <label key={k} className={`simu-champ${err[k] ? ' has-erreur' : ''}`}>
            <span>{label}</span>
            <input type={type} value={c[k]} onChange={maj(k)} autoComplete={auto} inputMode={type === 'tel' ? 'tel' : undefined} />
            {err[k] && <em>{err[k]}</em>}
          </label>
        ))}
        <label className="simu-champ simu-champ--cache" aria-hidden="true">
          <span>Site web</span>
          <input type="text" tabIndex={-1} autoComplete="off" value={pot} onChange={(e) => setPot(e.target.value)} />
        </label>
      </div>
      <label className={`simu-consentement${err.ok ? ' has-erreur' : ''}`}>
        <input type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} />
        <span>
          J’accepte qu’Expansion Agency m’envoie mon plan et me recontacte au sujet de mon projet.{' '}
          <Link to="/confidentialite" target="_blank">Politique de confidentialité</Link>
        </span>
      </label>
      {err.ok && <em className="simu-erreur">{err.ok}</em>}
      <div className="simu-actions">
        <button type="submit" className="btn btn--primary" disabled={envoi}>
          Voir mon résultat
          <Fleche />
        </button>
      </div>
      <p className="simu-confiance">Vos données restent confidentielles.</p>
    </form>
  )
}

function Calendly({ prenom, email }) {
  const ref = useRef(null)
  useEffect(() => {
    const params = new URLSearchParams({ hide_gdpr_banner: '1', background_color: 'ffffff', text_color: '14110d', primary_color: '8c6212' })
    const url = ajouterSourceCalendly(`${CALENDLY_QUIZ}?${params}`)
    const lancer = () => {
      if (!ref.current || !window.Calendly) return
      ref.current.innerHTML = ''
      window.Calendly.initInlineWidget({ url, parentElement: ref.current, prefill: { name: prenom || '', email: email || '' }, resize: true })
    }
    if (window.Calendly) return lancer()
    let s = document.querySelector('script[data-calendly]')
    if (!s) {
      s = document.createElement('script')
      s.src = 'https://assets.calendly.com/assets/external/widget.js'
      s.async = true
      s.dataset.calendly = '1'
      document.body.appendChild(s)
    }
    s.addEventListener('load', lancer)
    return () => s.removeEventListener('load', lancer)
  }, [prenom, email])
  return (
    <>
      <div className="simu-calendly" ref={ref}>
        <a className="btn btn--primary" href={CALENDLY_QUIZ} target="_blank" rel="noreferrer">
          Réserver mon appel gratuit <Fleche />
        </a>
      </div>
      <p className="simu-calendly__secours">
        L’agenda ne s’affiche pas ? <a href={CALENDLY_QUIZ} target="_blank" rel="noreferrer">Ouvrir l’agenda</a>
      </p>
    </>
  )
}

function Resultat({ r, contact }) {
  const spe = SPECIALITES.find((s) => s.value === r.specialite) || SPECIALITES.find((s) => s.value === 'autre')
  const loom = LOOMS[r.specialite]
  const [rdvOuvert, setRdvOuvert] = useState(false)

  if (horsCible(r)) {
    return (
      <div className="quiz-resultat">
        <h2 className="simu-question__titre" tabIndex={-1}>Merci {contact?.prenom}, voici par où commencer.</h2>
        <p className="simu-question__aide">
          Pour une activité en indépendant, la priorité est souvent de faire grandir sa communauté avant de lancer une formation en
          ligne. Voici de quoi avancer dès maintenant.
        </p>
        {loom && (
          <a className="btn btn--primary" href={loom} target="_blank" rel="noreferrer">
            Voir la vidéo pour votre spécialité <Fleche />
          </a>
        )}
        <ul className="quiz-liens">
          {CONTENU_GRATUIT.map((c) => (
            <li key={c.lien}>
              <Link to={c.lien}>{c.titre}</Link>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  const { principal, secondaire } = scorePersonas(r)
  const P = PERSONAS[principal]
  const res = calculerPotentiel(r)
  const { niveau } = scoreLead(r)

  return (
    <div className="quiz-resultat">
      <p className="simu-etape">Votre simulation · {P.diagnostic.titre}</p>
      <h2 className="simu-question__titre" tabIndex={-1}>
        {contact?.prenom ? `${contact.prenom}, voici` : 'Voici'} le potentiel de votre formation en ligne.
      </h2>
      <div className="quiz-chiffre">
        <span className="quiz-chiffre__label">Chiffre d’affaires en ligne estimé</span>
        <strong>
          {euros(res.annuel[0])} à {euros(res.annuel[1])}
        </strong>
        <span>par an, soit {euros(res.mensuel[0])} à {euros(res.mensuel[1])} par mois</span>
      </div>
      <div className="quiz-grille">
        <div className="quiz-bloc">
          <span>Ventes estimées</span>
          <strong>
            {res.ventes[0]} à {res.ventes[1]} par an
          </strong>
          <small>à {euros(res.prix)}, le prix que vous avez choisi</small>
        </div>
        {principal === 'C' && res.heuresLiberees > 0 && (
          <div className="quiz-bloc">
            <span>Heures libérées</span>
            <strong>environ {res.heuresLiberees.toLocaleString('fr-FR')} h par an</strong>
            <small>une partie des sessions passe en vidéo</small>
          </div>
        )}
        {res.objectif > 0 && (
          <div className="quiz-bloc">
            <span>Votre objectif : {euros(res.objectif)} par mois</span>
            <strong>environ {res.ventesMoisObjectif} ventes par mois</strong>
            <small>
              {res.objectifAtteignable
                ? 'Atteignable avec votre audience actuelle.'
                : 'Atteignable avec de la publicité ou une audience plus grande.'}
            </small>
          </div>
        )}
      </div>
      <p className="quiz-hypotheses">
        Estimation prudente basée sur vos réponses, sans publicité{res.plafonne ? ', plafonnée à notre meilleur résultat client réel' : ''}. Ce n’est ni une
        promesse ni une garantie de revenus.
      </p>
      <div className="quiz-encart">
        <strong>Ce qu’on a vu pour {spe.eleves}</strong>
        <p>{P.diagnostic.angleMort}</p>
        {secondaire && <p>{PERSONAS[secondaire].secondaire}</p>}
      </div>

      {niveau === 'haut' && (
        <>
          <h3 className="quiz-sous-titre">Parlons de votre plan, en 20 minutes</h3>
          <Calendly prenom={contact?.prenom} email={contact?.email} />
        </>
      )}
      {niveau === 'moyen' && (
        <>
          <h3 className="quiz-sous-titre">{loom ? 'Voyez concrètement comment ça se passe' : 'On regarde votre projet ensemble'}</h3>
          {loom ? (
            <a className="btn btn--ghost" href={loom} target="_blank" rel="noreferrer">
              Voir la vidéo pour votre spécialité
            </a>
          ) : null}
          {rdvOuvert ? (
            <Calendly prenom={contact?.prenom} email={contact?.email} />
          ) : (
            <button type="button" className="btn btn--primary" onClick={() => setRdvOuvert(true)}>
              Réserver un appel gratuit <Fleche />
            </button>
          )}
        </>
      )}
    </div>
  )
}

// ------------------------------------------------------------- Envoi ---
function lireUtm() {
  try {
    return JSON.parse(window.sessionStorage.getItem('expansion-utm')) || {}
  } catch {
    return {}
  }
}

const lib = (liste, v) => liste.find((o) => o.value === v)?.label || ''

function donneesLead(r, contact) {
  const { principal, secondaire } = scorePersonas(r)
  const { score, niveau } = scoreLead(r)
  const hc = horsCible(r)
  const res = hc ? null : calculerPotentiel(r)
  const P = PERSONAS[principal]
  const utm = lireUtm()
  const questionsPersona = (PERSONAS[r.douleur]?.questions || [])
    .map((q) => `${q.titre.replace(/\*\*/g, '')} ${lib(q.options, r[`pq_${q.id}`])}`)
    .join(' | ')
  return {
    date: new Date().toISOString(),
    mode: 'Diagnostic',
    prenom: contact.prenom,
    email: contact.email,
    telephone: contact.telephone,
    // Valeurs attendues par le scénario Make (Sheet « Chaleur » + alerte Telegram) : chaud / tiede / froid
    chaleur: { haut: 'chaud', moyen: 'tiede' }[niveau] || 'froid',
    score,
    qualifie: niveau === 'haut' ? 'oui' : 'non',
    domaine: lib(SPECIALITES, r.specialite),
    structure: lib(STRUCTURES, r.structure),
    // Colonnes déjà présentes dans la feuille Leads et dans l'alerte Telegram
    role: lib(STRUCTURES, r.structure),
    type_offre: 'Formation en ligne (diagnostic)',
    delai: lib(INVESTIR, r.investir),
    freins: [
      `Profil : ${P.diagnostic.titre}`,
      secondaire ? `aussi : ${PERSONAS[secondaire].diagnostic.titre}` : '',
      `Angle d’appel : ${P.angleAppel}`,
      res?.heuresLiberees && principal === 'C' ? `${res.heuresLiberees} h libérées/an` : '',
      hc ? 'Hors cible' : '',
    ]
      .filter(Boolean)
      .join(' · '),
    persona_principal: P.diagnostic.titre,
    persona_secondaire: secondaire ? PERSONAS[secondaire].diagnostic.titre : '',
    angle_appel: P.angleAppel,
    douleur: lib(DOULEURS, r.douleur),
    douleurs_secondaires: (r.secondaires || []).map((v) => lib(DOULEURS, v)).join(', '),
    notes: (PERSONAS[r.douleur]?.phrases || []).map((ph, i) => `${ph} : ${r.notes?.[i] ?? '-'}/5`).join(' | '),
    depuis: lib(DEPUIS, r.depuis),
    questions_persona: questionsPersona,
    resultat_voulu: lib(PERSONAS[r.douleur]?.resultat.options || [], r.resultatVoulu),
    eleves_par_an: lib(ELEVES, r.eleves),
    abonnes: lib(COMMUNAUTE, r.communaute),
    nb_formations: lib(FORMATIONS, r.formations),
    prix_presentiel: r.prixPresentiel || '',
    etranger: r.international === 'oui' ? 'Oui' : r.international ? 'Non' : '',
    prix_en_ligne: r.prixEnLigne || '',
    objectif_mensuel: r.objectif || '',
    deja_essaye: (r.essaye || []).map((v) => lib(DEJA_ESSAYE, v)).join(', '),
    investir: lib(INVESTIR, r.investir),
    decision: lib(DECISION, r.decision),
    annee1_min: res ? res.annuel[0] : '',
    annee1_max: res ? res.annuel[1] : '',
    mensuel_min: res ? res.mensuel[0] : '',
    mensuel_max: res ? res.mensuel[1] : '',
    heures_liberees: res?.heuresLiberees || '',
    utm_source: utm.utm_source || '',
    utm_medium: utm.utm_medium || '',
    utm_campaign: utm.utm_campaign || '',
    utm_content: utm.utm_content || '',
    fbclid: utm.fbclid || '',
    gclid: utm.gclid || '',
    source_trafic: lireSource()?.libelle || '',
    consentement: 'oui',
  }
}

async function poster(donnees) {
  if (!WEBHOOK_URL) return
  const corps = new URLSearchParams(Object.entries(donnees).map(([k, v]) => [k, String(v ?? '')]))
  try {
    await fetch(WEBHOOK_URL, { method: 'POST', mode: 'no-cors', keepalive: true, body: corps })
  } catch {
    try {
      navigator.sendBeacon?.(WEBHOOK_URL, corps)
    } catch {
      /* le résultat s'affiche quand même */
    }
  }
}

function signalerRdv(email) {
  if (!email || !WEBHOOK_URL) return
  const corps = new URLSearchParams({ evenement: 'rdv', email })
  try {
    navigator.sendBeacon?.(WEBHOOK_URL, corps) || fetch(WEBHOOK_URL, { method: 'POST', mode: 'no-cors', keepalive: true, body: corps })
  } catch {
    /* le rendez-vous reste dans Calendly */
  }
}

// ------------------------------------------------------------- Application ---
const VIDE = { i: -1, r: {}, contact: null }

function garderEtat(etat) {
  try {
    window.localStorage.setItem(STOCKAGE, JSON.stringify(etat))
  } catch {
    /* navigation privée */
  }
}

// Depuis l'accueil, le métier est déjà choisi. Un quiz commencé pour ce métier reprend où il s'était arrêté.
function depart(metier) {
  const avant = lire()
  if (avant && avant.i > 0 && !avant.contact && (!metier || avant.r?.specialite === metier)) return avant
  return metier ? { i: 1, r: { specialite: metier }, contact: null } : { i: 0, r: {}, contact: null }
}

// Rendez-vous pris dans l'agenda du résultat.
function useRdv(email) {
  const ref = useRef(null)
  ref.current = email
  useEffect(() => {
    const ecoute = (e) => {
      if (e.origin === 'https://calendly.com' && e.data?.event === 'calendly.event_scheduled') {
        track('Schedule')
        rdvReserve('diagnostic')
        signalerRdv(ref.current)
      }
    }
    window.addEventListener('message', ecoute)
    return () => window.removeEventListener('message', ecoute)
  }, [])
}

export function QuizResultat() {
  const etat = lire()
  useRdv(etat?.contact?.email || null)
  if (!etat?.contact) return null
  return (
    <div className="quiz-clair">
      <Resultat r={etat.r} contact={etat.contact} />
    </div>
  )
}

export function QuizIntegre({ metier, cadre }) {
  return <Diagnostic integre metier={metier} conteneur={cadre} />
}

export default function Diagnostic({ integre = false, metier = '', conteneur = null }) {
  const [etat, setEtat] = useState(() => (typeof window !== 'undefined' && (integre ? depart(metier) : lire())) || VIDE)
  const [envoi, setEnvoi] = useState(false)
  const haut = useRef(null)
  const { i, r, contact } = etat
  const liste = useMemo(() => etapes(r), [r])
  const id = i >= 0 ? liste[i] : 'intro'
  const spe = SPECIALITES.find((s) => s.value === r.specialite) || SPECIALITES.find((s) => s.value === 'autre')
  const P = r.douleur ? PERSONAS[r.douleur] : null
  useRdv(contact?.email || null)

  useEffect(() => {
    garderEtat(etat)
  }, [etat])

  useEffect(() => {
    if (integre) {
      // Le cadre ne remonte que si son début n'est plus visible.
      const y = conteneur?.getBoundingClientRect().top ?? 100
      if (y < 60 || y > window.innerHeight * 0.6) conteneur?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else haut.current?.scrollIntoView({ behavior: 'instant', block: 'start' })
    if (i >= 0) {
      trackCustom('QuizEtape', { etape: id, numero: i + 1 })
      evenementGA('quiz_etape', { etape: id, numero: i + 1 })
    }
  }, [i, id, integre, conteneur])

  const suivant = (patch = {}) =>
    setEtat((e) => {
      const r2 = { ...e.r, ...patch }
      return { ...e, r: r2, i: Math.min(e.i + 1, etapes(r2).length - 1) }
    })
  const retour = () => setEtat((e) => ({ ...e, i: Math.max(-1, e.i - 1) }))
  const recommencer = () => setEtat(VIDE)

  const envoyer = async (c) => {
    if (c.robot) return
    setEnvoi(true)
    const donnees = donneesLead(r, c)
    track('Lead', { content_name: 'Diagnostic formation en ligne' })
    trackCustom(donnees.qualifie === 'oui' ? 'LeadQualifie' : 'LeadNonQualifie')
    evenementGA('generate_lead', { source: 'diagnostic' })
    await poster(donnees)
    // Le contact est envoyé : le résultat s'ouvre sur sa propre page.
    garderEtat({ ...etat, contact: c, i: i + 1 })
    window.location.assign('/resultat')
  }

  const cadre = (contenu, etiquette = 'Votre simulation') => (
    <Cadre index={i} total={liste.length - 1} onRetour={retour} etiquette={etiquette}>
      {contenu}
    </Cadre>
  )

  let ecran = null
  if (id === 'intro') {
    ecran = (
      <div className="simu-intro">
        <p className="simu-etape">Simulation gratuite</p>
        <h1 className="simu-question__titre quiz-intro__titre">{surligner('Combien **rapporterait votre formation**, une fois en ligne ?')}</h1>
        <p className="simu-question__aide">
          Répondez à quelques questions sur votre activité : vous obtenez une estimation chiffrée et un plan adapté
          à votre situation.
        </p>
        <div className="simu-actions">
          <button type="button" className="btn btn--primary" onClick={() => setEtat((e) => ({ ...e, i: 0 }))}>
            Commencer la simulation <Fleche />
          </button>
        </div>
      </div>
    )
  } else if (id === 'structure') {
    ecran = cadre(<Choix titre="Quelle est **votre situation** ?" options={STRUCTURES} valeur={r.structure} onChoisir={(v) => suivant({ structure: v })} />)
  } else if (id === 'specialite') {
    ecran = cadre(<Choix compact titre="Dans quelle **spécialité** formez-vous ?" options={SPECIALITES} valeur={r.specialite} onChoisir={(v) => suivant({ specialite: v })} />)
  } else if (id === 'douleur') {
    ecran = cadre(
      <Choix
        titre="Qu’est-ce qui **vous pèse le plus** aujourd’hui ?"
        aide="Choisissez la réponse principale. Vous pourrez en ajouter d’autres juste après."
        options={DOULEURS}
        valeur={r.douleur}
        onChoisir={(v) => suivant({ douleur: v, secondaires: (r.secondaires || []).filter((x) => x !== v), notes: {} })}
      />,
    )
  } else if (id === 'secondaires') {
    ecran = cadre(
      <Multi
        titre="D’autres situations **vous concernent-elles** aussi ?"
        aide="Facultatif : cochez celles qui vous concernent aussi, ou passez directement à la suite."
        options={DOULEURS.filter((d) => d.value !== r.douleur)}
        valeur={r.secondaires}
        vide="Aucune autre, continuer"
        onValider={(v) => suivant({ secondaires: v })}
      />,
    )
  } else if (id === 'preuve') {
    ecran = cadre(
      <>
        <h2 className="simu-question__titre" tabIndex={-1}>{surligner('Vous n’êtes **pas le premier centre** dans ce cas.')}</h2>
        <p className="simu-question__aide">
          {NB_CENTRES_ACCOMPAGNES
            ? `Nous avons déjà accompagné ${NB_CENTRES_ACCOMPAGNES} centres de formation, dont beaucoup partaient de la même situation.`
            : 'Beaucoup de centres que nous accompagnons partaient exactement de la même situation.'}
        </p>
        <Temoignages persona={r.douleur} specialite={r.specialite} />
        <div className="simu-actions">
          <button type="button" className="btn btn--primary" onClick={() => suivant()}>
            Continuer <Fleche />
          </button>
        </div>
      </>,
    )
  } else if (id === 'oui') {
    ecran = cadre(
      <>
        <Choix
          titre={QUESTION_OUI.titre}
          options={QUESTION_OUI.options}
          valeur={r.oui}
          onChoisir={(v) => suivant({ oui: v })}
        />
      </>,
    )
  } else if (id === 'notes' && P) {
    ecran = cadre(<Notes phrases={P.phrases} valeur={r.notes} onValider={(n) => suivant({ notes: n })} />)
  } else if (id === 'depuis') {
    ecran = cadre(
      <>
        {QUESTION_OUI.apres[r.oui] && <p className="quiz-rappel">{QUESTION_OUI.apres[r.oui]}</p>}
        <Choix titre="Depuis combien de temps avez-vous le projet de créer une **formation en ligne** ?" options={DEPUIS} valeur={r.depuis} onChoisir={(v) => suivant({ depuis: v })} />
      </>,
    )
  } else if (id.startsWith('pq:') && P) {
    const q = P.questions.find((x) => `pq:${x.id}` === id)
    ecran = cadre(<Choix titre={q.titre} options={q.options} valeur={r[`pq_${q.id}`]} onChoisir={(v) => suivant({ [`pq_${q.id}`]: v, ...(q.id === 'jours' ? { jours: v } : {}) })} />)
  } else if (id === 'resultatVoulu' && P) {
    ecran = cadre(<Choix titre={P.resultat.titre} options={P.resultat.options} valeur={r.resultatVoulu} onChoisir={(v) => suivant({ resultatVoulu: v })} />)
  } else if (id === 'adapte') {
    ecran = cadre(
      <>
        <h2 className="simu-question__titre" tabIndex={-1}>{surligner('On adapte maintenant votre plan à **votre situation**.')}</h2>
        <p className="simu-question__aide">
          Quelques questions sur votre activité, pour que l’estimation corresponde vraiment à {spe.eleves} et à votre centre.
        </p>
        <div className="simu-actions">
          <button type="button" className="btn btn--primary" onClick={() => suivant()}>
            C’est parti <Fleche />
          </button>
        </div>
      </>,
      'Votre situation',
    )
  } else if (id === 'eleves') {
    ecran = cadre(<Choix titre="Combien d’**élèves** formez-vous par an, en présentiel ?" options={ELEVES} valeur={r.eleves} onChoisir={(v) => suivant({ eleves: v })} />, 'Votre situation')
  } else if (id === 'communaute') {
    ecran = cadre(
      <Choix titre="Quelle est la taille de **votre communauté** (Instagram, TikTok, Facebook…) ?" options={COMMUNAUTE} valeur={r.communaute} onChoisir={(v) => suivant({ communaute: v })} />,
      'Votre situation',
    )
  } else if (id === 'formations') {
    ecran = cadre(<Choix titre="Combien de **formations** proposez-vous ?" options={FORMATIONS} valeur={r.formations} onChoisir={(v) => suivant({ formations: v })} />, 'Votre situation')
  } else if (id === 'prixPresentiel') {
    ecran = cadre(<PrixPresentiel valeur={r.prixPresentiel} onValider={(v) => suivant({ prixPresentiel: v })} />, 'Votre situation')
  } else if (id === 'international') {
    ecran = cadre(
      <Choix
        titre="Vendre votre formation **à l’étranger**, est-ce dans votre projet ?"
        aide="Pour toucher un autre marché, votre formation est doublée dans une autre langue. C’est une option, en plus de la création de votre formation : si ce n’est pas prévu, aucun souci."
        options={[
          { value: 'non', label: 'Non, pas pour l’instant' },
          { value: 'oui', label: 'Oui, c’est dans mon projet' },
        ]}
        valeur={r.international}
        onChoisir={(v) => suivant({ international: v })}
      />,
      'Votre situation',
    )
  } else if (id === 'prixEnLigne') {
    ecran = cadre(<PrixEnLigne valeur={r.prixEnLigne} onValider={(v) => suivant({ prixEnLigne: v })} />, 'Votre objectif')
  } else if (id === 'objectif') {
    ecran = cadre(<Choix titre="Combien aimeriez-vous **générer par mois** avec votre formation en ligne ?" options={OBJECTIFS} valeur={r.objectif} onChoisir={(v) => suivant({ objectif: v })} />, 'Votre objectif')
  } else if (id === 'essaye') {
    ecran = cadre(
      <Multi titre="Qu’avez-vous **déjà essayé** ?" aide="Plusieurs réponses possibles." options={DEJA_ESSAYE} valeur={r.essaye} onValider={(v) => suivant({ essaye: v })} />,
      'Votre objectif',
    )
  } else if (id === 'essayeReponse') {
    ecran = cadre(
      <>
        <h2 className="simu-question__titre" tabIndex={-1}>{surligner('D’après **ce que vous nous dites**')}</h2>
        <p className="simu-question__aide">{introEssais(r.essaye)}</p>
        <div className="quiz-reponses">
          {(r.essaye || []).map((v) => {
            const o = DEJA_ESSAYE.find((x) => x.value === v)
            return o ? (
              <div className="quiz-bloc" key={v}>
                <span>{o.label}</span>
                <p>{o.reponse}</p>
              </div>
            ) : null
          })}
        </div>
        <p className="quiz-levier">{LEVIER_MANQUANT}</p>
        <div className="simu-actions">
          <button type="button" className="btn btn--primary" onClick={() => suivant()}>
            Continuer <Fleche />
          </button>
        </div>
      </>,
      'Votre objectif',
    )
  } else if (id === 'investir') {
    ecran = cadre(
      <Choix
        titre="Quand aimeriez-vous **lancer votre formation en ligne** ?"
        aide="Pour vous proposer un plan réaliste, adapté à votre calendrier."
        options={INVESTIR}
        valeur={r.investir}
        onChoisir={(v) => suivant({ investir: v })}
      />,
      'Votre projet',
    )
  } else if (id === 'decision') {
    ecran = cadre(<Choix titre="Qui prend **la décision** ?" options={DECISION} valeur={r.decision} onChoisir={(v) => suivant({ decision: v })} />, 'Votre projet')
  } else if (id === 'diagnostic') {
    const { principal, secondaire } = scorePersonas(r)
    const D = PERSONAS[principal].diagnostic
    ecran = cadre(
      <>
        <p className="simu-etape">Résumé de votre situation</p>
        <h2 className="simu-question__titre" tabIndex={-1}>{surligner(D.titre)}</h2>
        <p className="quiz-resume">{resumeSituation(r)}</p>
        <p className="simu-question__aide">{D.texte}</p>
        <div className="quiz-encart">
          <strong>Ce que vous ne voyez peut-être pas encore</strong>
          <p>{D.angleMort}</p>
        </div>
        {secondaire && (
          <div className="quiz-encart quiz-encart--doux">
            <strong>
              {(r.secondaires || []).includes(secondaire)
                ? `Vous nous avez aussi dit que ${DOULEURS.find((d) => d.value === secondaire)?.vous}`
                : 'Une autre piste pour vous'}
            </strong>
            <p>{PERSONAS[secondaire].secondaire}</p>
          </div>
        )}
        <div className="simu-actions">
          <button type="button" className="btn btn--primary" onClick={() => suivant()}>
            Voir le plan <Fleche />
          </button>
        </div>
      </>,
      'Résumé de votre situation',
    )
  } else if (id === 'plan') {
    const { principal } = scorePersonas(r)
    ecran = cadre(
      <>
        <h2 className="simu-question__titre" tabIndex={-1}>{surligner('Le **plan type** pour votre situation')}</h2>
        <ol className="quiz-plan">
          {PERSONAS[principal].plan.map((e) => (
            <li key={e.titre}>
              <strong>{e.titre}</strong>
              <span>{e.texte}</span>
            </li>
          ))}
        </ol>
        <div className="simu-actions">
          <button type="button" className="btn btn--primary" onClick={() => suivant()}>
            Continuer <Fleche />
          </button>
        </div>
      </>,
      'Votre plan',
    )
  } else if (id === 'microOui') {
    ecran = cadre(<MicroOui onValider={() => suivant()} />, 'Votre plan')
  } else if (id === 'formulaire') {
    ecran = cadre(
      <>
        <Formulaire onEnvoyer={envoyer} envoi={envoi} />
        <TemoignageFormulaire />
      </>,
      'Dernière étape',
    )
  } else if (id === 'resultat') {
    ecran = (
      <>
        <Resultat r={r} contact={contact} />
        <p className="quiz-recommencer">
          <button type="button" className="simu-lien" onClick={recommencer}>
            Refaire la simulation
          </button>
        </p>
      </>
    )
  }

  if (integre) {
    return (
      <div className="quiz-clair qz-integre" ref={haut}>
        <div className="simu-main">{ecran}</div>
      </div>
    )
  }

  return (
    <div className="simu-page quiz-clair" ref={haut}>
      <header className="qz-entete">
        <Link to="/" className="qz-logo" aria-label="Expansion, retour à l’accueil">
          Expansion<span className="qz-logo__point" aria-hidden="true" />
        </Link>
      </header>
      <main className={`simu-main${id === 'resultat' ? ' simu-main--large' : ''}`}>{ecran}</main>
    </div>
  )
}
