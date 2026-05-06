import { useEffect, useRef, useState } from 'react'
import './CustomCursor.css'

function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)

  useEffect(() => {
    // Ocultar cursor nativo
    document.body.style.cursor = 'none'

    const dot = dotRef.current
    const ring = ringRef.current

    let mouseX = 0
    let mouseY = 0
    let ringX = 0
    let ringY = 0
    let animFrame

    const onMouseMove = e => {
      mouseX = e.clientX
      mouseY = e.clientY

      // El punto sigue al mouse instantáneamente
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`
    }

    // El ring sigue con lerp (interpolación suave)
    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.12
      ringY += (mouseY - ringY) * 0.12
      ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`
      animFrame = requestAnimationFrame(animateRing)
    }
    animFrame = requestAnimationFrame(animateRing)

    // Detectar hover sobre elementos interactivos
    const interactiveSelectors = 'a, button, input, textarea, [role="button"], .btn, .nav-link, .contact-link, .project-card, .service-card, .skill-card, .about-point'

    const onMouseOver = e => {
      if (e.target.closest(interactiveSelectors)) {
        setIsHovering(true)
      }
    }

    const onMouseOut = e => {
      if (e.target.closest(interactiveSelectors)) {
        setIsHovering(false)
      }
    }

    const onMouseDown = () => setIsClicking(true)
    const onMouseUp = () => setIsClicking(false)

    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseover', onMouseOver)
    document.addEventListener('mouseout', onMouseOut)
    document.addEventListener('mousedown', onMouseDown)
    document.addEventListener('mouseup', onMouseUp)

    return () => {
      document.body.style.cursor = ''
      cancelAnimationFrame(animFrame)
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseover', onMouseOver)
      document.removeEventListener('mouseout', onMouseOut)
      document.removeEventListener('mousedown', onMouseDown)
      document.removeEventListener('mouseup', onMouseUp)
    }
  }, [])

  return (
    <>
      {/* Punto central */}
      <div
        ref={dotRef}
        className={`cursor-dot ${isHovering ? 'hovering' : ''} ${isClicking ? 'clicking' : ''}`}
      />

      {/* Ring que sigue con lag */}
      <div
        ref={ringRef}
        className={`cursor-ring ${isHovering ? 'hovering' : ''} ${isClicking ? 'clicking' : ''}`}
      />
    </>
  )
}

export default CustomCursor
