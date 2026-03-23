import { useEffect, useRef } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import FeaturedProject from './components/FeaturedProject'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import ParticleBackground from './components/ParticleBackground'

function App() {
  const ringRef = useRef(null)
  const dotRef = useRef(null)
  const mousePos = useRef({ x: -200, y: -200 })
  const ringPos = useRef({ x: -200, y: -200 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY }

      // Update dot instantly
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`
      }

      // Hover detection for interactive elements
      const target = e.target
      const isInteractive = target.closest('a, button, input, textarea, [role="button"]')
      if (ringRef.current) {
        if (isInteractive) {
          ringRef.current.classList.add('hovering')
        } else {
          ringRef.current.classList.remove('hovering')
        }
      }
    }
    window.addEventListener('mousemove', handleMouseMove)

    let animationId
    const animate = () => {
      // Ring follows with smooth lerp
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.12
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.12

      if (ringRef.current) {
        const w = ringRef.current.offsetWidth
        ringRef.current.style.transform = `translate(${ringPos.current.x - w / 2}px, ${ringPos.current.y - w / 2}px)`
      }
      animationId = requestAnimationFrame(animate)
    }
    animationId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <div className="relative min-h-screen">
      {/* Background layers */}
      <div className="bg-mesh" />
      <ParticleBackground />

      {/* Custom Cursor */}
      <div ref={ringRef} className="cursor-ring" />
      <div ref={dotRef} className="cursor-dot" />

      {/* Content */}
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <FeaturedProject />
          <Projects />
          <Contact />
        </main>
        <Footer />
        <BackToTop />
      </div>
    </div>
  )
}

export default App
