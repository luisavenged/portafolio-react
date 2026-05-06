import { useEffect, useRef } from 'react'
import { skills } from '../data/portfolioData'

function Skills() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const bars = sectionRef.current?.querySelectorAll('.skill-bar-fill')
    if (!bars) return

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            // Pequeño delay para que se vea después del reveal
            setTimeout(() => {
              bars.forEach((bar, i) => {
                setTimeout(() => {
                  bar.style.width = bar.dataset.level + '%'
                }, i * 80)
              })
            }, 300)
            observer.disconnect()
          }
        })
      },
      { threshold: 0.2 }
    )

    observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section" id="habilidades" ref={sectionRef}>
      <h2 className="section-title reveal">
        Mis <span>habilidades</span>
      </h2>

      <div className="grid">
        {skills.map(skill => (
          <article className="skill-card reveal" key={skill.title}>
            <div className="skill-card-top">
              <div className="icon">{skill.icon}</div>
              <div className="skill-info">
                <h3>{skill.title}</h3>
                <span className="skill-level-label">{skill.level}%</span>
              </div>
            </div>

            <p>{skill.description}</p>

            <div className="skill-bar">
              <div
                className="skill-bar-fill"
                data-level={skill.level}
                style={{ width: '0%' }}
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Skills
