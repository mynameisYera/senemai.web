import { useState } from 'react'
import { motion } from 'framer-motion'
import { DELIVERABLES, EASE } from '../data'
import { SectionHead } from './ui'

export default function Deliverables() {
  const [active, setActive] = useState(null)

  return (
    <section id="deliverables" className="deliv">
      <div className="wrap">
        <SectionHead num="02" label="Что вы получите" title={['Всё, что нужно', 'для запуска']} />

        <ul className="deliv-list" onPointerLeave={() => setActive(null)}>
          {DELIVERABLES.map((d, i) => (
            <motion.li
              key={d.kind}
              className={active === i ? 'is-active' : active !== null ? 'is-dim' : ''}
              onPointerEnter={() => setActive(i)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8, delay: i * 0.05, ease: EASE }}
            >
              <span className="dl-num">0{i + 1}</span>
              <span className="dl-title">{d.title}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
