import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Header from './components/Header'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Services from './components/Services'
import AiDemo from './components/AiDemo'
import Manifesto from './components/Manifesto'
import Process from './components/Process'
import Packages from './components/Packages'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [ready, setReady] = useState(false)
  const finishLoading = useCallback(() => setReady(true), [])

  useEffect(() => {
    const root = document.documentElement
    const onMove = (e) => {
      root.style.setProperty('--mx', `${e.clientX}px`)
      root.style.setProperty('--my', `${e.clientY}px`)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{!ready && <Preloader key="preloader" onDone={finishLoading} />}</AnimatePresence>
      <Cursor />
      <div className="grain" aria-hidden="true" />
      <div className="spotlight" aria-hidden="true" />
      <Header />
      <main id="top">
        <Hero ready={ready} />
        <Marquee />
        <Services />
        <AiDemo />
        <Manifesto />
        <Process />
        <Packages />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
