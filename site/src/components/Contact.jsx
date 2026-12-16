import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { EASE, INSTAGRAM, TELEGRAM } from '../data'
import { Arrow, InstagramIcon, Logo, Magnetic, Reveal, TelegramIcon } from './ui'

const TITLE = 'Обсудим ваш проект?'

const LINKS = [
  { label: 'Telegram', handle: '@senemai', href: TELEGRAM, Icon: TelegramIcon },
  { label: 'Instagram', handle: '@senem.production', href: INSTAGRAM, Icon: InstagramIcon },
]

export default function Contact() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const rotate = useTransform(scrollYProgress, [0, 1], [-40, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [0.7, 1])

  return (
    <section id="contact" className="contact" ref={ref}>
      <motion.div className="contact-bg" style={{ rotate, scale }} aria-hidden="true">
        <Logo />
      </motion.div>
      <div className="wrap">
        <h2 className="wave" aria-label={TITLE}>
          {TITLE.split(' ').map((word, wi) => (
            <span className="wave-word" key={wi} aria-hidden="true">
              {[...word].map((ch, ci) => (
                <motion.span
                  key={ci}
                  className="wave-ch"
                  initial={{ y: '100%' }}
                  whileInView={{ y: '0%' }}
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
          Расскажите о вашем бизнесе — предложим, с чего начать.
        </Reveal>

        <div className="contact-links">
          {LINKS.map(({ label, handle, href, Icon }, i) => (
            <Reveal key={label} delay={0.3 + i * 0.1}>
              <Magnetic strength={0.15}>
                <a className="big-link" href={href} target="_blank" rel="noreferrer">
                  <span className="bl-icon">
                    <Icon size={24} />
                  </span>
                  <span className="bl-text">
                    <small>{label}</small>
                    {handle}
                  </span>
                  <span className="bl-arrow">
                    <Arrow size={20} />
                  </span>
                </a>
              </Magnetic>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
