import { Footer } from '../landing/Footer'
import { Header } from '../landing/Header'
import { Hero } from '../landing/Hero'
import { Questions } from '../landing/Questions'
import { Steps } from '../landing/Steps'
import { Templates } from '../landing/Templates'
import { ScrollTop } from './ScrollTop'
import { usePage } from './usePage'

export function LandingPage() {
  usePage('Rendora, template video lirik siap render')
  return (
    <>
      <a href="#isi" className="btn-pine sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-4 focus:z-20 focus:px-6 focus:py-2.5">Lewati ke isi</a>
      <Header />
      <main id="isi" tabIndex={-1} className="wrap grid grid-cols-1 gap-3 sm:gap-6 focus-visible:shadow-none focus-visible:outline-none">
        <Hero />
        <Templates />
        <Steps />
        <Questions />
      </main>
      <Footer />
      <ScrollTop className="bottom-24 lg:bottom-6" />
    </>
  )
}
