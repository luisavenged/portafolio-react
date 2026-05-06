import { contactInfo } from '../data/portfolioData'

function Contact() {
  const handleSubmit = e => {
    e.preventDefault()

    const form = e.target
    const nombre = form.nombre.value.trim()
    const email = form.email.value.trim()
    const mensaje = form.mensaje.value.trim()

    if (!nombre || !email || !mensaje) {
      alert('Por favor completa todos los campos.')
      return
    }

    const numeroWhatsApp = '56974739234'

    const texto = `
Hola Luis, te contacto desde tu portafolio.

Nombre: ${nombre}
Correo: ${email}

Mensaje:
${mensaje}
    `.trim()

    const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(texto)}`

    window.open(url, '_blank', 'noopener,noreferrer')

    form.reset()
  }

  return (
    <section className="section contact-section" id="contacto">
      <h2 className="section-title reveal">
        {contactInfo.title}
      </h2>

      <p className="contact-description reveal">
        {contactInfo.description}
      </p>

      <div className="contact-layout">
        <div className="contact-links reveal">
          {contactInfo.links.map(link => (
            <a
              href={link.href}
              className="contact-link"
              key={link.label}
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-icon">{link.icon}</span>

              <div>
                <strong>{link.label}</strong>
                <small>{link.value}</small>
              </div>
            </a>
          ))}
        </div>

        <form className="contact-card reveal" onSubmit={handleSubmit}>
          <input
            type="text"
            name="nombre"
            placeholder="Tu nombre"
            autoComplete="name"
          />

          <input
            type="email"
            name="email"
            placeholder="Tu correo"
            autoComplete="email"
          />

          <textarea
            name="mensaje"
            placeholder="Tu mensaje"
          ></textarea>

          <button className="btn primary" type="submit">
            Enviar mensaje
          </button>
        </form>
      </div>
    </section>
  )
}

export default Contact