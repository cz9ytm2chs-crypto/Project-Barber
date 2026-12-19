import { useRef, type ReactNode } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'

export const cut = [0.83, 0, 0.17, 1] as const
export const glide = [0.16, 1, 0.3, 1] as const

/** Heavy headline: each line slides up from under a hard mask. */
export function Lines({
  lines,
  as: Tag = 'h2',
  className,
  id,
  delay = 0,
  onLoad = false,
}: {
  lines: ReactNode[]
  as?: 'h1' | 'h2' | 'h3'
  className?: string
  id?: string
  delay?: number
  onLoad?: boolean
}) {
  const reduce = useReducedMotion()
  const trigger = onLoad ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } }
  return (
    <Tag className={className} id={id}>
      <motion.span className="lines" initial={reduce ? 'show' : 'hide'} {...trigger} transition={{ staggerChildren: 0.1, delayChildren: delay }}>
        {lines.map((line, i) => (
          <span className="line-mask" key={i}>
            <motion.span className="line" variants={{ hide: { y: '105%' }, show: { y: '0%' } }} transition={{ duration: 1, ease: cut }}>
              {line}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}

/** Opacity + short rise, for body copy. */
export function Rise({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.9, ease: glide, delay }}
    >
      {children}
    </motion.div>
  )
}

/** Photo wiped open sideways like a shutter, with optional scroll parallax. */
export function Wipe({
  children,
  className,
  from = 'left',
  delay = 0,
  parallax = 0,
}: {
  children: ReactNode
  className?: string
  from?: 'left' | 'right' | 'bottom'
  delay?: number
  parallax?: number
}) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-parallax, parallax])
  const hidden = from === 'left' ? 'inset(0% 100% 0% 0%)' : from === 'right' ? 'inset(0% 0% 0% 100%)' : 'inset(100% 0% 0% 0%)'
  return (
    <motion.div
      ref={ref}
      className={`wipe ${className ?? ''}`}
      initial={reduce ? 'show' : 'hide'}
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      variants={{ hide: { clipPath: hidden }, show: { clipPath: 'inset(0% 0% 0% 0%)' } }}
      transition={{ duration: 1.2, ease: cut, delay }}
    >
      <motion.div
        className="wipe-inner"
        style={{ y }}
        variants={{ hide: { scale: 1.25 }, show: { scale: parallax ? 1.12 : 1 } }}
        transition={{ duration: 1.6, ease: glide, delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

/** Link that leans toward the cursor while it is nearby. */
export function Magnetic({ children, className, href, strength = 0.35 }: { children: ReactNode; className?: string; href: string; strength?: number }) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLAnchorElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 })
  return (
    <motion.a
      ref={ref}
      href={href}
      className={className}
      style={reduce ? undefined : { x: sx, y: sy }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse' || !ref.current) return
        const r = ref.current.getBoundingClientRect()
        x.set((e.clientX - (r.left + r.width / 2)) * strength)
        y.set((e.clientY - (r.top + r.height / 2)) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.a>
  )
}
