import { useMemo } from 'react'
import './Particles.css'

function Particles({ count = 30 }) {
  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: Math.random() * 3 + 2,
      delay: Math.random() * 10,
      duration: Math.random() * 14 + 14,
      opacity: Math.random() * 0.35 + 0.08,
      type: Math.random() > 0.6 ? 'glow' : 'dot',
    }))
  }, [count])

  return (
    <div className="particles-container" aria-hidden="true">
      {particles.map(p => (
        <span
          key={p.id}
          className={`particle ${p.type}`}
          style={{
            left: p.left,
            top: p.top,
            width: p.size + 'px',
            height: p.size + 'px',
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            opacity: p.opacity,
          }}
        />
      ))}
    </div>
  )
}

export default Particles
