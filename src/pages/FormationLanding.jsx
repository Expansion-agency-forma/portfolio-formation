import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import HeroVideo from '../components/HeroVideo'
import KpiBand from '../components/KpiBand'
import Process from '../components/Process'
import Formations from '../components/Formations'
import CrossLinkPub from '../components/CrossLinkPub'
import Testimonials from '../components/Testimonials'
import AvisClients from '../components/AvisClients'
import Roi from '../components/Roi'
import Compare from '../components/Compare'
import Faq from '../components/Faq'
import Cta from '../components/Cta'
import Footer from '../components/Footer'

const NAV_ITEMS = [
  { href: '/realisations', label: 'Nos réalisations' },
  { href: '#services', label: 'Comment ça marche' },
  { href: '/diagnostic', label: 'Combien rapporte ma formation en ligne ?', className: 'navbar__simu' },
  { href: '#temoignages', label: 'Avis' },
  { href: '#faq', label: 'FAQ' },
  { href: 'https://expansion-formation.com', label: 'Entreprises' },
]

function FormationLanding() {
  return (
    <>
      <Navbar
        items={NAV_ITEMS}
        crossLink={{ to: '/publicite', label: 'Publicité' }}
        cta={{
          href: 'https://calendly.com/expansionagency/appel-decouverte-formation-en-ligne-clone',
          label: 'Réserver un appel',
        }}
      />
      <Hero />
      <HeroVideo />
      <KpiBand />
      <Process />
      <Formations />
      <CrossLinkPub />
      <Testimonials />
      <AvisClients />
      <Roi />
      <Compare />
      <Faq />
      <Cta />
      <Footer />
    </>
  )
}

export default FormationLanding
