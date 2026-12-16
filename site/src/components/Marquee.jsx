import { useRef } from 'react'
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion'
import { MARQUEE } from '../data'
import { Logo } from './ui'

const wrap = (min, max, v) => {
  const r = max - min
  return ((((v - min) % r) + r) % r) + min
}

function Row({ items, baseVelocity, className }) {
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useVelocity(scrollY)
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 })
  const factor = useTransform(smooth, [0, 1000], [0, 4], { clamp: false })
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`)
  const dir = useRef(1)

  useAnimationFrame((_, delta) => {
    let move = dir.current * baseVelocity * (delta / 1000)
    const f = factor.get()
    if (f < 0) dir.current = -1
    else if (f > 0) dir.current = 1
    move += dir.current * move * f
    baseX.set(baseX.get() + move)
  })

  const content = [...items, ...items]
  return (
    <div className={`marquee ${className}`}>
      <motion.div className="track" style={{ x }}>
        {[0, 1].map((k) => (
          <div className="track-half" key={k}>
            {content.map((t, i) => (
              <span key={i}>
                {t}
                <Logo className="track-sep" />
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  )
}

export default function Marquee() {
  return (
    <div className="marquees" aria-hidden="true">
      <Row items={MARQUEE} baseVelocity={-2.5} className="m1" />
      <Row items={[...MARQUEE].reverse()} baseVelocity={2.5} className="m2" />
    </div>
  )
}
