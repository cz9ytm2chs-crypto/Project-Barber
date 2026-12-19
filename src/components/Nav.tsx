import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { scroller } from '../lenis'
import { Magnetic, cut } from './Motion'

const links = [
  { href: '#about', label: 'Club' },
  { href: '#services', label: 'Services' },
  { href: '#barbers', label: 'Barbers' },
  { href: '#gallery', label: 'Work' },
  { href: '#contacts', label: 'Contacts' },
]

export function Nav() {
  const { scrollY } = useScroll()
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (y) => setSolid(y > window.innerHeight * 0.6))

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open)
    if (open) scroller.current?.stop()
    else scroller.current?.start()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <motion.header
        className={`nav ${solid ? 'nav--solid' : ''}`}
        initial={{ y: '-100%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 1, ease: cut, delay: 1.5 }}
      >
        <a href="#top" className="nav__logo" aria-label="Obsidian Barber Club, back to top">
          <svg viewBox="0 0 20 24" width="16" height="19" aria-hidden="true">
            <path d="M10 0l10 12-10 12L0 12z" fill="currentColor" />
          </svg>
          Obsidian
        </a>
        <nav aria-label="Main">
          <ul className="nav__links">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="nav__link">
                  <span data-text={l.label}>{l.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <Magnetic href="#booking" className="nav__book">
          Book a chair
        </Magnetic>
        <button className="nav__toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu"
            className="menu"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.8, ease: cut }}
          >
            <motion.ul initial="hide" animate="show" variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.35 } } }}>
              {[...links, { href: '#booking', label: 'Book a chair' }].map((l) => (
                <li key={l.label} className="menu__item">
                  <motion.a href={l.href} onClick={() => setOpen(false)} variants={{ hide: { y: '105%' }, show: { y: '0%' } }} transition={{ duration: 0.8, ease: cut }}>
                    {l.label}
                  </motion.a>
                </li>
              ))}
            </motion.ul>
            <div className="menu__foot">
              <a href="tel:+15550190417">+1 (555) 019-0417</a>
              <span>Mon–Sat 10–21</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
