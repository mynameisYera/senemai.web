import { motion } from 'framer-motion'
import { EASE, INSTAGRAM, TELEGRAM } from '../data'
import { Arrow, Reveal, SectionHead } from './ui'

const LINKS = [
  { label: 'Telegram', handle: '@senemai', href: TELEGRAM },
  { label: 'Instagram', handle: '@senem.production', href: INSTAGRAM },
]

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <SectionHead num="04" label="Контакты" title={['Обсудим', 'ваш проект?']}>
          <Reveal as="p" delay={0.2}>
            Напишите нам — расскажите о бизнесе, и мы предложим, с чего начать.
          </Reveal>
        </SectionHead>
      </div>

      <div className="c-rows">
        {LINKS.map((l, i) => (
          <motion.a
            key={l.label}
            className="c-row"
            href={l.href}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.9, delay: i * 0.1, ease: EASE }}
          >
            <span className="wrap c-inner">
              <span className="c-label">{l.label}</span>
              <span className="c-handle">{l.handle}</span>
              <span className="c-arrow">
                <Arrow size={44} />
              </span>
            </span>
          </motion.a>
        ))}
      </div>
    </section>
  )
}
