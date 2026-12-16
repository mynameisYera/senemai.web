import { motion } from 'framer-motion'
import { EASE } from '../data'

export function Reveal({ children, delay = 0, y = 40, className, as = 'div', ...rest }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </M>
  )
}

const lineVariants = {
  hidden: { y: '105%' },
  show: { y: '0%' },
}

export function MaskLine({ children, delay = 0, className = '', animate }) {
  const trigger =
    animate === undefined
      ? { whileInView: 'show', viewport: { once: true, amount: 0.5 } }
      : { animate: animate ? 'show' : 'hidden' }
  return (
    <motion.span className={`mask ${className}`} initial="hidden" {...trigger}>
      <motion.span variants={lineVariants} transition={{ duration: 1.1, delay, ease: EASE }}>
        {children}
      </motion.span>
    </motion.span>
  )
}

export function SectionHead({ num, label, title, children }) {
  return (
    <div className="sh">
      <Reveal as="span" className="sh-label" y={10}>
        ({num}) {label}
      </Reveal>
      <h2>
        {title.map((line, i) => (
          <MaskLine key={i} delay={i * 0.08}>
            {line}
          </MaskLine>
        ))}
      </h2>
      {children}
    </div>
  )
}

export function Arrow({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 17L17 7M17 7H8M17 7V16" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
    </svg>
  )
}

export function Logo({ className = '', ...rest }) {
  return <span className={`logo-mask ${className}`} role="img" aria-label="Senem AI" {...rest} />
}
