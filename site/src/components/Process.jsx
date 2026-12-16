import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { EASE, STEPS } from '../data'
import { Reveal } from './ui'

export default function Process() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 65%', 'end 65%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

  return (
    <section id="process" className="process">
      <div className="wrap process-grid">
        <div className="process-side">
          <Reveal className="head">
            <span className="eyebrow">Как мы работаем</span>
            <h2>От брифа до результата</h2>
            <p>Четыре шага. Вы всегда знаете, на каком этапе проект и что будет дальше.</p>
          </Reveal>
        </div>

        <div className="timeline" ref={ref}>
          <div className="tl-line">
            <motion.span style={{ scaleY: fill }} />
          </div>
          {STEPS.map((s, i) => (
            <motion.div
              className="tl-step"
              key={s.title}
              initial="off"
              whileInView="on"
              viewport={{ amount: 0.8, margin: '0px 0px -25% 0px' }}
            >
              <motion.span
                className="tl-dot"
                variants={{
                  off: { scale: 0.6, backgroundColor: 'rgba(0, 20, 39, 1)' },
                  on: { scale: 1, backgroundColor: 'rgba(172, 255, 247, 1)' },
                }}
                transition={{ duration: 0.5, ease: EASE }}
              />
              <motion.div
                variants={{ off: { opacity: 0.35, x: 20 }, on: { opacity: 1, x: 0 } }}
                transition={{ duration: 0.7, ease: EASE }}
              >
                <span className="tl-num">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
