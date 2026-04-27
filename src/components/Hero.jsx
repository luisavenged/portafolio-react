import { useEffect, useState } from 'react'
import { heroInfo } from '../data/portfolioData'

function Hero() {
  const [isMobile, setIsMobile] = useState(false)
  const [textIndex, setTextIndex] = useState(0)

  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 768px)').matches
    setIsMobile(mobile)
  }, [])

  useEffect(() => {
    if (isMobile) return

    const interval = setInterval(() => {
      setTextIndex(prev => (prev + 1) % heroInfo.roles.length)
    }, 2500)

    return () => clearInterval(interval)
  }, [isMobile])

  const textToShow = isMobile
    ? heroInfo.roles[0]
    : heroInfo.roles[textIndex]

  return (
    <section className="section hero" id="inicio">
      <div className="hero-content reveal">
        <span className="badge">
          <span></span>
          {heroInfo.badge}
        </span>

        <h1>
          {heroInfo.title} <strong>{heroInfo.name}</strong>
        </h1>

        <h2>
          {textToShow}
          {!isMobile && <span className="cursor">|</span>}
        </h2>

        <p>{heroInfo.description}</p>

        <div className="hero-buttons">
          <a href="#proyectos" className="btn primary">
            Ver proyectos
          </a>

          <a href="#contacto" className="btn secondary">
            Contacto
          </a>
        </div>
      </div>

      <div className="profile-card reveal">
        <div className="avatar">{heroInfo.avatar}</div>
        <h3>{heroInfo.profileName}</h3>
        <p>{heroInfo.profileText}</p>

        <div className="stats">
          {heroInfo.stats.map(stat => (
            <div key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero