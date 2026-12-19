import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import { MotionConfig } from 'motion/react'
import { scroller } from './lenis'
import { Nav } from './components/Nav'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Services } from './sections/Services'
import { Barbers } from './sections/Barbers'
import { Gallery } from './sections/Gallery'
import { Booking } from './sections/Booking'
import { Contacts } from './sections/Contacts'

export default function App() {
  const [service, setService] = useState('cut')
  const [barber, setBarber] = useState('')

  useEffect(() => {
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.085 })
    scroller.current = lenis
    return () => {
      lenis.destroy()
      scroller.current = null
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip">Перейти к содержимому</a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Services onPick={setService} />
        <Barbers onPick={setBarber} />
        <Gallery />
        <Booking service={service} setService={setService} barber={barber} setBarber={setBarber} />
      </main>
      <Contacts />
    </MotionConfig>
  )
}
