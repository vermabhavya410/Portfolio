
// export default Skills

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useMediaQuery } from '../../hooks/useMediaQuery'

// Leaf card positions matching your wireframe exactly
const SKILLS = [
  {
    name: 'HTML',
    icon: '</>',
    color: '#e97c4a',
    detail: 'Structure & Semantics',
    level: 90,
    top: '18%', left: '44%',
    width: '200px', height: '220px',
    clipPath: 'polygon(50% 0%, 100% 35%, 85% 100%, 15% 100%, 0% 35%)',
  },
  {
    name: 'CSS',
    icon: '{ }',
    color: '#a78bfa',
    detail: 'Design & Animation',
    level: 85,
    top: '25%', left: '65%',
    width: '210px', height: '230px',
    clipPath: 'polygon(50% 0%, 100% 35%, 85% 100%, 15% 100%, 0% 35%)',
  },
  {
    name: 'JavaScript',
    icon: 'JS',
    color: '#fbbf24',
    detail: 'Logic & Interaction',
    level: 80,
    top: '62%', left: '52%',
    width: '195px', height: '215px',
    clipPath: 'polygon(50% 0%, 100% 35%, 85% 100%, 15% 100%, 0% 35%)',
  },
  {
    name: 'React',
    icon: '⚛',
    color: '#61dafb',
    detail: 'Components & State',
    level: 75,
    top: '14%', left: '20%',
    width: '170px', height: '190px',
    clipPath: 'polygon(50% 0%, 100% 35%, 85% 100%, 15% 100%, 0% 35%)',
  },
  {
    name: 'Tailwind',
    icon: '✦',
    color: '#38f86b',
    detail: 'Utility-first Styling',
    level: 82,
    top: '55%', left: '22%',
    width: '170px', height: '190px',
    clipPath: 'polygon(50% 0%, 100% 35%, 85% 100%, 15% 100%, 0% 35%)',
  },
  {
    name: 'Node.js',
    icon: '✦',
    color: '#38f86b',
    detail: 'Utility-first Styling',
    level: 82,
    top: '55%', left: '35%',
    width: '170px', height: '190px',
    clipPath: 'polygon(50% 0%, 100% 35%, 85% 100%, 15% 100%, 0% 35%)',
  },
  {
    name: 'Express',
    icon: '</>',
    color: '#e97c4a',
    detail: 'Structure & Semantics',
    level: 90,
    top: '30%', left: '10%',
    width: '200px', height: '220px',
    clipPath: 'polygon(50% 0%, 100% 35%, 85% 100%, 15% 100%, 0% 35%)',
  },
   {
    name: 'MongoDb',
    icon: '⚛',
    color: '#61dafb',
    detail: 'Components & State',
    level: 75,
    top: '14%', left: '32%',
    width: '170px', height: '190px',
    clipPath: 'polygon(50% 0%, 100% 35%, 85% 100%, 15% 100%, 0% 35%)',
  },
]

function SkillLeaf({ skill, index, isMobile }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.3, y: -30 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        duration: 1.0,
        delay: isMobile ? 0.1 + index * 0.1 : 0.4 + index * 0.2,
        ease: [0.34, 1.4, 0.64, 1],
      }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.06, y: -8, transition: { duration: 0.2 } }}
      style={{
        position: isMobile ? 'relative' : 'absolute',
        top: isMobile ? 'auto' : skill.top,
        left: isMobile ? 'auto' : skill.left,
        width: isMobile ? '100%' : skill.width,
        height: isMobile ? '200px' : skill.height,
        cursor: 'pointer',
        zIndex: 3,
      }}
    >
      {/* Glow behind leaf */}
      <div style={{
        position: 'absolute',
        inset: '-8px',
        clipPath: skill.clipPath,
        background: `radial-gradient(ellipse at 50% 40%, ${skill.color}35, transparent 70%)`,
        filter: `blur(8px)`,
      }} />

      {/* Leaf shape — the card */}
      <div style={{
        width: '100%',
        height: '100%',
        clipPath: skill.clipPath,
        background: `linear-gradient(160deg, rgba(15,2,28,0.96) 0%, rgba(8,0,18,0.98) 100%)`,
        border: `none`,
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '30px 18px 24px',
        boxSizing: 'border-box',
      }}>
        {/* Leaf border overlay using SVG */}
      </div>

      {/* Border leaf SVG on top */}
      <svg
        style={{
          position: 'absolute',
          top: 0, left: 0,
          width: '100%', height: '100%',
          pointerEvents: 'none',
          overflow: 'visible',
        }}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <defs>
          <filter id={`lf-${index}`}>
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {/* Glow border */}
        <polygon
          points="50,2 98,34 84,98 16,98 2,34"
          fill="none"
          stroke={skill.color}
          strokeWidth="1.5"
          opacity="0.7"
          filter={`url(#lf-${index})`}
        />
        {/* Center vein */}
        <line
          x1="50" y1="8"
          x2="50" y2="90"
          stroke={`${skill.color}`}
          strokeWidth="0.6"
          opacity="0.3"
          strokeLinecap="round"
        />
        {/* Side veins */}
        <line x1="50" y1="38" x2="72" y2="55" stroke={`${skill.color}`} strokeWidth="0.4" opacity="0.2" strokeLinecap="round" />
        <line x1="50" y1="38" x2="28" y2="55" stroke={`${skill.color}`} strokeWidth="0.4" opacity="0.2" strokeLinecap="round" />
        <line x1="50" y1="58" x2="68" y2="72" stroke={`${skill.color}`} strokeWidth="0.4" opacity="0.2" strokeLinecap="round" />
        <line x1="50" y1="58" x2="32" y2="72" stroke={`${skill.color}`} strokeWidth="0.4" opacity="0.2" strokeLinecap="round" />
      </svg>

      {/* TEXT — perfectly upright, centered inside leaf */}
      <div style={{
        position: 'absolute',
        top: '28%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '85%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '4px',
        zIndex: 4,
      }}>
        {/* Icon */}
        <div style={{
          fontFamily: 'Space Mono, monospace',
          fontSize: '1.3rem',
          color: skill.color,
          lineHeight: 1,
          filter: `drop-shadow(0 0 10px ${skill.color})`,
          marginBottom: '4px',
        }}>
          {skill.icon}
        </div>

        {/* Name — large and clear */}
        <p style={{
          fontFamily: 'Space Mono, monospace',
          fontSize: '1.1rem',
          color: '#ffffff',
          fontWeight: 700,
          margin: 0,
          letterSpacing: '1.5px',
          textShadow: `0 0 14px ${skill.color}, 0 0 28px ${skill.color}80`,
          textAlign: 'center',
          whiteSpace: 'nowrap',
        }}>
          {skill.name}
        </p>

        {/* Detail */}
        <p style={{
          fontFamily: 'Playfair Display, serif',
          fontStyle: 'italic',
          fontSize: '0.72rem',
          color: 'rgba(220,205,255,0.72)',
          margin: '3px 0 7px',
          textAlign: 'center',
          lineHeight: 1.4,
        }}>
          {skill.detail}
        </p>

        {/* Progress bar */}
        <div style={{
          width: '65px',
          height: '2px',
          background: 'rgba(255,255,255,0.08)',
          borderRadius: '1px',
          overflow: 'hidden',
          marginBottom: '3px',
        }}>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            transition={{ duration: 1.4, delay: isMobile ? 0.2 + index * 0.1 : 0.8 + index * 0.2 }}
            viewport={{ once: true }}
            style={{
              height: '100%',
              background: `linear-gradient(90deg, ${skill.color}80, ${skill.color})`,
              boxShadow: `0 0 8px ${skill.color}`,
            }}
          />
        </div>

        {/* Percent */}
        <p style={{
          fontFamily: 'Space Mono, monospace',
          fontSize: '0.58rem',
          color: `${skill.color}`,
          margin: 0,
          opacity: 0.8,
        }}>
          {skill.level}%
        </p>
      </div>

      {/* Stem at bottom of leaf */}
      {!isMobile && (
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          transition={{ duration: 0.5, delay: 0.3 + index * 0.2 }}
          viewport={{ once: true }}
          style={{
            position: 'absolute',
            bottom: '-18px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '1.5px',
            height: '18px',
            background: `linear-gradient(180deg, ${skill.color}70, transparent)`,
            transformOrigin: 'top',
          }}
        />
      )}
    </motion.div>
  )
}

function Skills() {
  const isMobile = useMediaQuery('(max-width: 767px)')
  const [dimensions, setDimensions] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1200,
    height: typeof window !== 'undefined' ? window.innerHeight : 900,
  })

  useEffect(() => {
    if (isMobile) return
    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [isMobile])

  return (
    <div style={{
      minHeight: '100vh',
      width: '100%',
      position: 'relative',
      overflow: 'hidden',
      padding: isMobile ? '80px 16px 60px' : '0px',
    }}>

      {/* Faded tree background */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse at 50% 80%, rgba(109,40,217,0.12) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} />

      {/* Full height container */}
      <div style={{
        position: 'relative',
        width: '100%',
        height: isMobile ? 'auto' : '100vh',
        display: isMobile ? 'flex' : 'block',
        flexDirection: isMobile ? 'column' : 'row',
      }}>

        {/* Center glow node */}
        {!isMobile && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, type: 'spring' }}
            viewport={{ once: true }}
            style={{
              position: 'absolute',
              top: '50%', left: '50%',
              transform: 'translate(-50%, -50%)',
              zIndex: 5,
            }}
          >
            {[1, 2, 3].map(i => (
              <motion.div
                key={i}
                animate={{ scale: [1, 3, 1], opacity: [0.4, 0, 0.4] }}
                transition={{ duration: 3.5, repeat: Infinity, delay: i * 0.9 }}
                style={{
                  position: 'absolute',
                  top: '50%', left: '50%',
                  width: '14px', height: '14px',
                  borderRadius: '50%',
                  border: '1px solid rgba(139,92,246,0.35)',
                  transform: 'translate(-50%, -50%)',
                }}
              />
            ))}
            <div style={{
              width: '14px', height: '14px',
              borderRadius: '50%',
              background: '#8b5cf6',
              boxShadow: '0 0 22px #8b5cf6, 0 0 50px rgba(139,92,246,0.6)',
              position: 'relative', zIndex: 2,
            }} />
          </motion.div>
        )}

        {/* SVG stem lines from center to each leaf bottom */}
        {!isMobile && (
          <svg style={{
            position: 'absolute',
            top: 0, left: 0,
            width: '100%', height: '100%',
            pointerEvents: 'none',
            overflow: 'visible',
            zIndex: 1,
          }}>
            {SKILLS.map((skill, i) => {
              // Approximate center of each leaf tip (bottom center)
              const vw = dimensions.width
              const vh = dimensions.height
              const cx = vw / 2
              const cy = vh / 2
              const lx = parseFloat(skill.left) / 100 * vw + parseFloat(skill.width) / 2
              const ly = parseFloat(skill.top) / 100 * vh + parseFloat(skill.height)
              return (
                <motion.path
                  key={i}
                  d={`M ${cx} ${cy} Q ${(cx + lx) / 2} ${cy} ${lx} ${ly}`}
                  fill="none"
                  stroke={skill.color}
                  strokeWidth="1"
                  strokeOpacity="0.2"
                  strokeLinecap="round"
                  strokeDasharray="400"
                  initial={{ strokeDashoffset: 400 }}
                  whileInView={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.0, delay: 0.3 + i * 0.18 }}
                  viewport={{ once: true }}
                />
              )
            })}
          </svg>
        )}

        {/* TITLE — right side on desktop, top on mobile */}
        <motion.div
          initial={{ opacity: 0, x: isMobile ? 0 : 30, y: isMobile ? 20 : 0 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          viewport={{ once: true }}
          style={{
            position: isMobile ? 'relative' : 'absolute',
            top: isMobile ? 'auto' : '55%',
            right: isMobile ? 'auto' : '4%',
            transform: isMobile ? 'none' : 'translateY(-50%)',
            zIndex: 4,
            textAlign: isMobile ? 'center' : 'right',
            marginBottom: isMobile ? '40px' : '0px',
          }}
        >
          <p style={{
            fontFamily: 'Space Mono, monospace',
            fontSize: '0.7rem',
            color: '#9d71fb',
            letterSpacing: '4px',
            textTransform: 'uppercase',
            marginBottom: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: isMobile ? 'center' : 'flex-end',
            gap: '10px',
          }}>
            Skills
            <span style={{
              width: '28px', height: '1px',
              background: '#7c3aed',
              boxShadow: '0 0 8px #7c3aed',
            }} />
          </p>

          <h2 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(2rem, 3.5vw, 3.4rem)',
            color: '#ede9fe',
            lineHeight: 1.25,
            margin: 0,
            textShadow: '0 0 40px rgba(139,92,246,0.4)',
          }}>
            The{' '}
            <em style={{
              color: '#c4b5fd',
              textShadow: '0 0 30px rgba(196,181,253,0.55)',
            }}>
              branches
            </em>
            <br />
            I've grown
          </h2>
        </motion.div>

        {/* All skill leaves */}
        {isMobile ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
            gap: '24px 16px',
            width: '100%',
            maxWidth: '600px',
            margin: '0 auto',
            position: 'relative',
            zIndex: 3,
          }}>
            {SKILLS.map((skill, i) => (
              <SkillLeaf key={skill.name} skill={skill} index={i} isMobile={true} />
            ))}
          </div>
        ) : (
          SKILLS.map((skill, i) => (
            <SkillLeaf key={skill.name} skill={skill} index={i} isMobile={false} />
          ))
        )}

      </div>
    </div>
  )
}

export default Skills