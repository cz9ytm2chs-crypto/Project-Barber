import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Img } from '../components/Img'
import { Magnetic, cut, glide } from '../components/Motion'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '22%'])
  const dim = useTransform(scrollYProgress, [0, 1], [0, 0.6])

  return (
    <section className="hero" id="top" ref={ref}>
      {/* Letterbox opening: the photo starts as a thin horizontal slit and opens to full frame */}
      <motion.div
        className="hero__media"
        initial={reduce ? false : { clipPath: 'inset(49.5% 0% 49.5% 0%)' }}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        transition={{ duration: 1.5, ease: cut, delay: 0.25 }}
      >
        <motion.div
          className="hero__img"
          style={{ y: imgY }}
          initial={reduce ? false : { scale: 1.3 }}
          animate={{ scale: 1.06 }}
          transition={{ duration: 2.4, ease: glide, delay: 0.25 }}
        >
          <Img name="hero" eager alt="A barber shaving a client's beard with a straight razor in a dim shop" sizes="100vw" />
        </motion.div>
        <motion.div className="hero__dim" style={{ opacity: dim }} />
      </motion.div>

      <h1 className="hero__title">
        {['Your style.', 'Your rules.'].map((t, i) => (
          <span className="line-mask" key={t}>
            <motion.span
              className="line"
              initial={reduce ? false : { y: '102%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 1.1, ease: cut, delay: 1.05 + i * 0.12 }}
            >
              {t}
            </motion.span>
          </span>
        ))}
      </h1>

      <motion.div
        className="hero__bar"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.7 }}
      >
        <p className="hero__lede">
          A members-style barber club in the Warehouse District. Six chairs, no rush, a straight razor and a coffee while you wait.
        </p>
        <div className="hero__ctas">
          <Magnetic href="#booking" className="btn btn--light">
            Book an appointment
          </Magnetic>
          <a href="#services" className="btn btn--ghost">
            Explore services
          </a>
        </div>
      </motion.div>
    </section>
  )
}
