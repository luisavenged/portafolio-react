import { services } from '../data/portfolioData'

function Services() {
  return (
    <section className="section" id="servicios">
      <h2 className="section-title reveal">
        Mis <span>servicios</span>
      </h2>

      <div className="grid">
        {services.map(service => (
          <article className="service-card reveal" key={service.title}>
            <div className="icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Services