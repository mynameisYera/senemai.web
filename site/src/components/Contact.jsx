import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { EASE, INSTAGRAM, TELEGRAM } from '../data'
import { Arrow, InstagramIcon, Magnetic, Reveal, TelegramIcon } from './ui'

const TITLE = 'Обсудим ваш проект?'

export default function Contact() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const rotate = useTransform(scrollYProgress, [0, 1], [-40, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [0.6, 1])

  return (
    <section id="contact" className="contact" ref={ref}>
      <motion.img src="/logo.png" alt="" className="contact-bg" style={{ rotate, scale }} aria-hidden="true" />
      <div className="wrap">
        <h2 className="wave" aria-label={TITLE}>
          {TITLE.split(' ').map((word, wi) => (
            <span className="wave-word" key={wi} aria-hidden="true">
              {[...word].map((ch, ci) => (
                <motion.span
                  key={ci}
                  className="wave-ch"
                  initial={{ y: '100%', opacity: 0 }}
                  whileInView={{ y: '0%', opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: (wi * 6 + ci) * 0.025, duration: 0.7, ease: EASE }}
                >
                  {ch}
                </motion.span>
              ))}
            </span>
          ))}
        </h2>
        <Reveal as="p" delay={0.2}>
          Напишите нам — подберём пакет под ваш бизнес и бюджет.
        </Reveal>

        <div className="contact-links">
          <Reveal delay={0.3}>
            <Magnetic strength={0.2}>
              <a className="big-link tg" href={TELEGRAM} target="_blank" rel="noreferrer" data-cursor="Открыть">
                <span className="bl-icon">
                  <TelegramIcon size={28} />
                </span>
                <span className="bl-text">
                  <small>Telegram</small>
                  @senemai
                </span>
                <span className="bl-arrow">
                  <Arrow size={22} />
                </span>
              </a>
            </Magnetic>
          </Reveal>
          <Reveal delay={0.4}>
            <Magnetic strength={0.2}>
              <a className="big-link ig" href={INSTAGRAM} target="_blank" rel="noreferrer" data-cursor="Открыть">
                <span className="bl-icon">
                  <InstagramIcon size={28} />
                </span>
                <span className="bl-text">
                  <small>Instagram</small>
                  @senem.production
                </span>
                <span className="bl-arrow">
                  <Arrow size={22} />
                </span>
              </a>
            </Magnetic>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
