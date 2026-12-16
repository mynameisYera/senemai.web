import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { EASE, PACKAGES, TELEGRAM } from '../data'
import { Arrow, CountUp, Reveal, Scramble, TiltCard } from './ui'

const KEYS = Object.keys(PACKAGES)

export default function Packages() {
  const [tab, setTab] = useState('brand')
  const line = PACKAGES[tab]

  return (
    <section id="packages" className="packages">
      <div className="wrap">
        <Reveal className="head">
          <span className="eyebrow">
            <Scramble text="Пакеты" />
          </span>
          <h2>Цены в тенге</h2>
          <p>Каждая линия делится на три уровня. В комбо вы платите меньше, чем за те же услуги по отдельности.</p>
        </Reveal>

        <Reveal className="tabs" delay={0.1} role="tablist">
          {KEYS.map((k) => (
            <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'is-active' : ''} onClick={() => setTab(k)}>
              {tab === k && <motion.span layoutId="pkg-pill" className="pill" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
              <span className="label">
                {PACKAGES[k].label}
                {PACKAGES[k].badge && <em>−20%</em>}
              </span>
            </button>
          ))}
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.p
            key={tab + '-note'}
            className="pkg-note"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            {line.note}
            {line.badge && <span className="tag inline">{line.badge}</span>}
          </motion.p>
        </AnimatePresence>

        <div className="cards tiers">
          {line.tiers.map((t, i) => (
            <AnimatePresence mode="wait" key={i}>
              <motion.div
                key={tab}
                initial={{ opacity: 0, y: 30, rotateX: -15 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
              >
                <TiltCard className={`card tier${i === 2 ? ' top' : ''}`} max={8}>
                  <div className="tier-level">
                    {[0, 1, 2].map((d) => (
                      <span key={d} className={d <= i ? 'on' : ''} />
                    ))}
                    <small>Уровень {i + 1}</small>
                  </div>
                  <h3>{t.name}</h3>
                  <div className="price">
                    <small>{line.label}</small>
                    <CountUp value={t.price} /> ₸
                  </div>
                  <a className="tier-cta" href={TELEGRAM} target="_blank" rel="noreferrer">
                    Обсудить пакет
                    <Arrow />
                  </a>
                </TiltCard>
              </motion.div>
            </AnimatePresence>
          ))}
        </div>
      </div>
    </section>
  )
}
