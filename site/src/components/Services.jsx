import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { SERVICES } from '../data'
import { Logo, SectionHead } from './ui'

function useDesktop() {
  const query = '(min-width: 861px)'
  const [desktop, setDesktop] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const m = window.matchMedia(query)
    const onChange = () => setDesktop(m.matches)
    m.addEventListener('change', onChange)
    return () => m.removeEventListener('change', onChange)
  }, [])
  return desktop
}

export default function Services() {
  const ref = useRef(null)
  const desktop = useDesktop()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], ['0vw', '-130vw'])

  return (
    <section id="services" className="hs" ref={ref}>
      <div className="hs-sticky">
        <motion.div className="hs-track" style={desktop ? { x } : undefined}>
          <div className="hs-intro">
            <SectionHead num="01" label="Услуги" title={['Три направления,', 'один стиль']}>
              <p>Берите только нужное или соберите бренд и видео вместе — всё будет выглядеть как единое целое.</p>
            </SectionHead>
          </div>

          {SERVICES.map((s) => (
            <article key={s.num} className={`hs-panel${s.inverted ? ' is-inverted' : ''}`}>
              <span className="hs-big" aria-hidden="true">
                {s.num}
              </span>
              <div className="hs-content">
                <span className="hs-num">{s.num} / 03</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul>
                  {s.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
              {s.inverted && <Logo className="hs-logo" />}
            </article>
          ))}
        </motion.div>

        {desktop && (
          <div className="hs-bar">
            <motion.span style={{ scaleX: scrollYProgress }} />
          </div>
        )}
      </div>
    </section>
  )
}
