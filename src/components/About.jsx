import { aboutInfo } from '../data/portfolioData'

function About() {
  return (
    <section className="section" id="sobre-mi">
      <h2 className="section-title reveal">
        Sobre <span>mí</span>
      </h2>

      <div className="about-card reveal">
        <p>{aboutInfo.description}</p>
      </div>

      <div className="about-points">
        {aboutInfo.points.map(point => (
          <article className="about-point reveal" key={point.title}>
            <h3>{point.title}</h3>
            <p>{point.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default About