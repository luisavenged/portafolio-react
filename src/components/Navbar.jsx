function Navbar({ darkMode, setDarkMode, menuOpen, setMenuOpen }) {
  const closeMenu = () => {
    setMenuOpen(false)
  }

  return (
    <header className="header">
      <nav className="navbar">
        <a href="#inicio" className="logo">
          Mi<span>Portafolio</span>
        </a>

            <ul className={menuOpen ? 'nav-links active' : 'nav-links'}>
            <li><a href="#inicio" onClick={closeMenu}>Inicio</a></li>
            <li><a href="#sobre-mi" onClick={closeMenu}>Sobre mí</a></li>
            <li><a href="#servicios" onClick={closeMenu}>Servicios</a></li>
            <li><a href="#habilidades" onClick={closeMenu}>Habilidades</a></li>
            <li><a href="#proyectos" onClick={closeMenu}>Proyectos</a></li>
            <li><a href="#contacto" onClick={closeMenu}>Contacto</a></li>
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