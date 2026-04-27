import { projects } from '../data/portfolioData'

function Projects() {
  return (
    <section className="section" id="proyectos">
      <h2 className="section-title reveal">
        Mis <span>proyectos</span>
      </h2>

      <div className="grid projects">
        {projects.map(project => (
          <article className="project-card reveal" key={project.title}>
            <div className="project-img">{project.icon}</div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <span>{project.tag}</span>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects