import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function Branch({ path, color = '#7c3aed', strokeWidth = 2, delay = 0, triggerId }) {
  const pathRef = useRef(null)

  useEffect(() => {
    const el = pathRef.current
    if (!el) return

    const length = el.getTotalLength()
    gsap.set(el, {
      strokeDasharray: length,
      strokeDashoffset: length,
    })

    gsap.to(el, {
      strokeDashoffset: 0,
      duration: 2.5,
      delay,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: triggerId ? `#${triggerId}` : el,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    })

    return () => ScrollTrigger.getAll().forEach(t => t.kill())
  }, [delay, triggerId])

  return (
    <>
      <defs>
        <filter id="branch-glow">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Glow layer */}
      <path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth + 3}
        opacity={0.15}
        filter="url(#branch-glow)"
        strokeLinecap="round"
      />
      {/* Main branch */}
      <path
        ref={pathRef}
        d={path}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        opacity={0.85}
      />
    </>
  )
}

export default Branch