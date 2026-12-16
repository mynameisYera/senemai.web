import { useCallback, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Header from './components/Header'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Services from './components/Services'
import Manifesto from './components/Manifesto'
import Process from './components/Process'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [ready, setReady] = useState(false)
  const finishLoading = useCallback(() => setReady(true), [])

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{!ready && <Preloader key="preloader" onDone={finishLoading} />}</AnimatePresence>
      <Cursor />
      <Header />
      <main id="top">
        <Hero ready={ready} />
        <Marquee />
        <Services />
        <Manifesto />
        <Process />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
