import { useCallback, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Preloader from './components/Preloader'
import Header from './components/Header'
import Hero from './components/Hero'
import Ribbon from './components/Ribbon'
import Services from './components/Services'
import Deliverables from './components/Deliverables'
import Process from './components/Process'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [ready, setReady] = useState(false)
  const finishLoading = useCallback(() => setReady(true), [])

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{!ready && <Preloader key="preloader" onDone={finishLoading} />}</AnimatePresence>
      <Header />
      <main id="top">
        <Ribbon />
        <Hero ready={ready} />
        <Services />
        <Deliverables />
        <Process />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
