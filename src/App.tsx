import { MotionConfig } from 'framer-motion'
import { SmoothScroll } from './components/layout/SmoothScroll'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/home/Hero'
import { LensSlider } from './components/home/LensSlider'
import { Care } from './components/home/Care'
import { Showroom } from './components/home/Showroom'
import { Faq } from './components/home/Faq'
import { Visit } from './components/home/Visit'
import { useSectionReveal } from './hooks/useSectionReveal'

export default function App() {
  useSectionReveal()

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <a href="#main" className="skip-link">
          Skip to content
        </a>

        <Header />

        <main id="main">
          <Hero />
          <LensSlider />
          <Care />
          <Showroom />
          <Faq />
          <Visit />
        </main>

        <Footer />
      </SmoothScroll>
    </MotionConfig>
  )
}
