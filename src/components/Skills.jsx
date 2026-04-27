import { skills } from '../data/portfolioData'

function Skills() {
  return (
    <section className="section" id="habilidades">
      <h2 className="section-title reveal">
        Mis <span>habilidades</span>
      </h2>

      <div className="grid">
        {skills.map(skill => (
          <article className="skill-card reveal" key={skill.title}>
            <div className="icon">{skill.icon}</div>
            <h3>{skill.title}</h3>
            <p>{skill.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Skills