import { motion, useScroll, useSpring } from 'framer-motion'

const PATH =
  'M 92 0 C 92 60, 20 50, 18 120 C 16 190, 85 200, 82 280 C 79 360, 8 360, 10 450 C 12 540, 95 540, 90 630 C 85 720, 15 720, 20 810 C 25 900, 70 920, 50 1000'

export default function Ribbon() {
  const { scrollYProgress } = useScroll()
  const length = useSpring(scrollYProgress, { stiffness: 60, damping: 20 })

  return (
    <svg className="ribbon" viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true">
      <path d={PATH} className="ribbon-track" />
      <motion.path d={PATH} className="ribbon-line" style={{ pathLength: length }} />
    </svg>
  )
}
