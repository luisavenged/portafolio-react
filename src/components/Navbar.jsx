import { useEffect, useState } from 'react'

const navLinks = [
  { label: 'Inicio',       href: '#inicio' },
  { label: 'Sobre mí',     href: '#sobre-mi' },
  { label: 'Servicios',    href: '#servicios' },
  { label: 'Habilidades',  href: '#habilidades' },
  { label: 'Proyectos',    href: '#proyectos' },
  { label: 'Contacto',     href: '#contacto' },
]

const NAVBAR_HEIGHT = 76

function Navbar({ darkMode, setDarkMode, menuOpen, setMenuOpen }) {
  const [activeSection, setActiveSection] = useState('inicio')

  useEffect(() => {
    const sectionIds = navLinks.map(link => link.href.replace('#', ''))

    const handleScroll = () => {
      // Si el usuario llegó al fondo, marcar la última sección
      const atBottom =
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 60

      if (atBottom) {
        setActiveSection(sectionIds[sectionIds.length - 1])
        return
      }

      // Recorre todas las secciones y marca la última
      // cuyo tope ya pasó el navbar
      let current = sectionIds[0]

      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        const top = el.getBoundingClientRect().top
        if (top <= NAVBAR_HEIGHT + 80) {
          current = id
        }
      }

      setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // marcar sección inicial al montar

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="header">
      <nav className="navbar">
        <a href="#inicio" className="logo">
          Mi<span>Portafolio</span>
        </a>

        <ul className={menuOpen ? 'nav-links active' : 'nav-links'}>
          {navLinks.map(link => {
            const sectionId = link.href.replace('#', '')
            const isActive = activeSection === sectionId

            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={isActive ? 'nav-link active' : 'nav-link'}
                  onClick={closeMenu}
                >
                  {link.label}
                  {isActive && <span className="nav-indicator" />}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="nav-actions">
          <button
            className="theme-btn"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? 'Modo claro' : 'Modo oscuro'}
          </button>

          <button
            className="menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
