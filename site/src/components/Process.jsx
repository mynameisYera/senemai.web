import { motion } from 'framer-motion'
import { EASE, STEPS } from '../data'
import { SectionHead } from './ui'

export default function Process() {
  return (
    <section id="process" className="process">
      <div className="wrap">
        <SectionHead num="03" label="Процесс" title={['От брифа', 'до результата']} />

        <ol className="rows">
          {STEPS.map((s, i) => (
            <motion.li
              key={s.title}
              className="row"
              initial="off"
              whileInView="on"
              viewport={{ once: true, amount: 0.6 }}
            >
              <motion.span
                className="row-rule"
                variants={{ off: { scaleX: 0 }, on: { scaleX: 1 } }}
                transition={{ duration: 1.2, delay: i * 0.08, ease: EASE }}
              />
              <motion.div
                className="row-inner"
                variants={{ off: { opacity: 0, y: 24 }, on: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.9, delay: 0.15 + i * 0.08, ease: EASE }}
              >
                <span className="row-num">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </motion.div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
