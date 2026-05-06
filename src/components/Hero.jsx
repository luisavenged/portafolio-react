import { useEffect, useRef, useState } from 'react'
import { heroInfo } from '../data/portfolioData'

const TYPING_SPEED = 58
const DELETING_SPEED = 32
const PAUSE_AFTER_TYPE = 1900
const PAUSE_AFTER_DELETE = 380
const COUNTER_DURATION = 1600

// Extrae prefijo, número y sufijo: '+5' → { prefix:'+', target:5, suffix:'' }
function parseStat(value) {
  const match = String(value).match(/^([^0-9]*)(\d+)([^0-9]*)$/)
  if (match) {
    return { prefix: match[1], target: parseInt(match[2]), suffix: match[3], isNumeric: true }
  }
  return { prefix: '', target: 0, suffix: value, isNumeric: false }
}

// Easing suave (easeOutExpo)
function easeOutExpo(t) {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
}

function Hero() {
  const [isMobile, setIsMobile] = useState(false)
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [counts, setCounts] = useState(heroInfo.stats.map(() => 0))
  const statsRef = useRef(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 768px)').matches
    setIsMobile(mobile)
  }, [])

  // Typing effect
  useEffect(() => {
    if (isMobile) return

    const currentRole = heroInfo.roles[roleIndex]
    let timeout

    if (!isDeleting) {
      if (displayText.length < currentRole.length) {
        timeout = setTimeout(() => {
          setDisplayText(currentRole.slice(0, displayText.length + 1))
        }, TYPING_SPEED)
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(true)
        }, PAUSE_AFTER_TYPE)
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(prev => prev.slice(0, -1))
        }, DELETING_SPEED)
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(false)
          setRoleIndex(prev => (prev + 1) % heroInfo.roles.length)
        }, PAUSE_AFTER_DELETE)
      }
    }

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, roleIndex, isMobile])

  // Contador animado — se activa cuando el profile card entra al viewport
  useEffect(() => {
    if (!statsRef.current) return

    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          observer.disconnect()

          const parsed = heroInfo.stats.map(s => parseStat(s.value))
          const startTime = performance.now()

          const tick = now => {
            const elapsed = now - startTime
            const progress = Math.min(elapsed / COUNTER_DURATION, 1)
            const eased = easeOutExpo(progress)

            setCounts(parsed.map(p =>
              p.isNumeric ? Math.round(p.target * eased) : null
            ))

            if (progress < 1) requestAnimationFrame(tick)
          }

          requestAnimationFrame(tick)
        }
      },
      { threshold: 0.5 }
    )

    observer.observe(statsRef.current)
    return () => observer.disconnect()
  }, [])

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
          {isMobile ? heroInfo.roles[0] : displayText}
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

          <a
            href="/CV_Luis_Ortuzar.pdf"
            download="CV_Luis_Ortuzar.pdf"
            className="btn cv"
          >
            ⬇ Descargar CV
          </a>
        </div>
      </div>

      <div className="profile-card reveal" ref={statsRef}>
        <div className="avatar">{heroInfo.avatar}</div>
        <h3>{heroInfo.profileName}</h3>
        <p>{heroInfo.profileText}</p>

        <div className="stats">
          {heroInfo.stats.map((stat, i) => {
            const parsed = parseStat(stat.value)
            const display = parsed.isNumeric
              ? `${parsed.prefix}${counts[i]}${parsed.suffix}`
              : stat.value

            return (
              <div key={stat.label}>
                <strong className="stat-number">{display}</strong>
                <span>{stat.label}</span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Hero
