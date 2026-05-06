import { useEffect, useState } from 'react'
import './App.css'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Services from './components/Services'
import SeparadorPagina from './components/SeparadorPagina'
import Particles from './components/Particles'
import CustomCursor from './components/CustomCursor'

function App() {
  const [darkMode, setDarkMode] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.body.className = darkMode ? 'dark' : 'light'
  }, [darkMode])

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            // Stagger: detecta el índice del elemento dentro de su padre
            const siblings = Array.from(
              entry.target.parentElement.querySelectorAll('.reveal')
            )
            const index = siblings.indexOf(entry.target)

            // Solo aplica stagger si hay más de 1 hermano (grids, listas)
            const delay = siblings.length > 1 ? index * 0.11 : 0
            entry.target.style.transitionDelay = `${delay}s`

            entry.target.classList.add('show')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.12,
      }
    )

    elements.forEach(element => observer.observe(element))

    return () => {
      observer.disconnect()
    }
  }, [])

  return (
    <>
      <div className="water-background"></div>

      <div className="background-blur blur-one"></div>
      <div className="background-blur blur-two"></div>

      {/* Cursor personalizado */}
      <CustomCursor />

      {/* Partículas flotantes ambientales */}
      <Particles count={30} />

      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      <main>
        <Hero />

        <SeparadorPagina />

        <About />

        <SeparadorPagina />

        <Services />

        <SeparadorPagina />

        <Skills />

        <SeparadorPagina />

        <Projects />

        <SeparadorPagina />

        <Contact />
      </main>

      <Footer />
    </>
  )
}

export default App
