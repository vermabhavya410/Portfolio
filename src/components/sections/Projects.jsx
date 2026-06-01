// import { motion } from 'framer-motion'

// const PROJECTS = [
//   {
//     title: 'Project Alpha',
//     desc: 'A digital experience that grows with every interaction.',
//     tags: ['React', 'CSS'],
//     color: '#a78bfa',
//     num: '01',
//   },
//   {
//     title: 'Project Beta',
//     desc: 'Where data becomes a story worth telling.',
//     tags: ['JavaScript', 'HTML'],
//     color: '#c4b5fd',
//     num: '02',
//   },
//   {
//     title: 'Project Gamma',
//     desc: 'Minimal interface. Maximum feeling.',
//     tags: ['Tailwind', 'React'],
//     color: '#8b5cf6',
//     num: '03',
//   },
//   {
//     title: 'Project Delta',
//     desc: 'Every pixel has a purpose. Every scroll, a story.',
//     tags: ['HTML', 'CSS', 'JS'],
//     color: '#ddd6fe',
//     num: '04',
//   },
// ]

// function Projects() {
//   return (
//     <div style={{
//       height: '100vh',
//       width: '100%',
//       display: 'flex',
//       flexDirection: 'column',
//       justifyContent: 'center',
//       padding: '60px 8%',
//       position: 'relative',
//       overflow: 'hidden',
//     }}>
//       {/* BG glow */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         whileInView={{ opacity: 1 }}
//         transition={{ duration: 1, delay: 1.4 }}
//         viewport={{ once: true }}
//         style={{
//           position: 'absolute', inset: 0,
//           background: 'radial-gradient(ellipse at 50% 50%, rgba(124,58,237,0.1) 0%, transparent 70%)',
//           pointerEvents: 'none',
//         }}
//       />

//       {/* Header */}
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.9, delay: 1.6 }}
//         viewport={{ once: true }}
//         style={{ marginBottom: '48px', position: 'relative', zIndex: 1 }}
//       >
//         <p style={{
//           fontFamily: 'Space Mono, monospace',
//           fontSize: '0.68rem',
//           color: '#7c3aed',
//           letterSpacing: '3px',
//           textTransform: 'uppercase',
//           marginBottom: '12px',
//         }}>My Work</p>
//         <h2 style={{
//           fontFamily: 'Playfair Display, serif',
//           fontSize: 'clamp(2rem, 3.5vw, 3.2rem)',
//           color: '#ede9fe',
//           lineHeight: 1.2,
//         }}>
//           Stories I've <em style={{ color: '#c4b5fd' }}>built</em>
//         </h2>
//       </motion.div>

//       {/* Project cards — full width grid */}
//       <div style={{
//         display: 'grid',
//         gridTemplateColumns: 'repeat(4, 1fr)',
//         gap: '18px',
//         position: 'relative',
//         zIndex: 1,
//       }}>
//         {PROJECTS.map((p, i) => (
//           <motion.div
//             key={p.title}
//             initial={{ opacity: 0, y: 40 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.7, delay: 1.9 + i * 0.18 }}
//             viewport={{ once: true }}
//             whileHover={{ y: -10, transition: { duration: 0.25 } }}
//             style={{
//               background: 'rgba(18,0,30,0.7)',
//               border: '1px solid rgba(139,92,246,0.18)',
//               borderRadius: '16px',
//               padding: '28px 22px',
//               backdropFilter: 'blur(14px)',
//               cursor: 'pointer',
//               position: 'relative',
//               overflow: 'hidden',
//             }}
//           >
//             {/* Card background number */}
//             <div style={{
//               position: 'absolute',
//               top: '12px', right: '16px',
//               fontFamily: 'Playfair Display, serif',
//               fontSize: '3.5rem',
//               color: 'rgba(139,92,246,0.07)',
//               fontWeight: 700,
//               lineHeight: 1,
//               userSelect: 'none',
//             }}>{p.num}</div>

//             {/* Dot */}
//             <div style={{
//               width: '9px', height: '9px',
//               borderRadius: '50%',
//               background: p.color,
//               boxShadow: `0 0 12px ${p.color}`,
//               marginBottom: '18px',
//             }} />

//             <h3 style={{
//               fontFamily: 'Playfair Display, serif',
//               fontSize: '1.2rem',
//               color: '#ede9fe',
//               marginBottom: '12px',
//               lineHeight: 1.3,
//             }}>{p.title}</h3>

//             <p style={{
//               fontFamily: 'Playfair Display, serif',
//               fontStyle: 'italic',
//               fontSize: '0.85rem',
//               color: '#a78bfa',
//               lineHeight: 1.75,
//               marginBottom: '20px',
//             }}>{p.desc}</p>

//             {/* Divider */}
//             <div style={{
//               height: '1px',
//               background: `linear-gradient(90deg, ${p.color}40, transparent)`,
//               marginBottom: '16px',
//             }} />

//             <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
//               {p.tags.map(t => (
//                 <span key={t} style={{
//                   fontFamily: 'Space Mono, monospace',
//                   fontSize: '0.62rem',
//                   color: p.color,
//                   padding: '2px 8px',
//                   border: `1px solid ${p.color}35`,
//                   borderRadius: '4px',
//                 }}>{t}</span>
//               ))}
//             </div>

//             {/* Hover glow */}
//             <motion.div
//               whileHover={{ opacity: 1 }}
//               initial={{ opacity: 0 }}
//               style={{
//                 position: 'absolute', inset: 0,
//                 background: `radial-gradient(ellipse at 50% 100%, ${p.color}12, transparent 60%)`,
//                 borderRadius: '16px',
//                 pointerEvents: 'none',
//               }}
//             />
//           </motion.div>
//         ))}
//       </div>
//     </div>
//   )
// }

// export default Projects


import { motion } from 'framer-motion'
import { useMediaQuery } from '../../hooks/useMediaQuery'

const PROJECTS = [
  {
    num: '01', title: 'Genvita Restaurant App',
    desc: 'A digital dining experience where every scroll feels like turning a menu page',
    tags: ['React', 'CSS'], color: '#a78bfa',
  },
  {
    num: '02', title: 'Quiro Quiz App',
    desc: 'Knowledge served in questions — every answer unlocks a new chapter of understanding',
    tags: ['JavaScript', 'HTML'], color: '#c4b5fd',
  },
  {
    num: '03', title: 'Task management app',
    desc: 'Where chaos finds its order — every task a branch, every completion a leaf fallen',
    tags: ['Tailwind', 'React'], color: '#8b5cf6',
  },
  {
    num: '04', title: 'Elite Oral Care',
    desc: 'Crafted for a clinic that believes confidence begins with a smile',
    tags: ['HTML', 'CSS'], color: '#ddd6fe',
  },
]

function ProjectLeaf({ project, index, isMobile }) {
  const isLeft = index % 2 === 0

  return (
    <motion.div
      initial={{ opacity: 0, x: isMobile ? 0 : (isLeft ? -60 : 60), y: 30 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.8, delay: isMobile ? 0.1 + index * 0.1 : 0.3 + index * 0.15 }}
      viewport={{ once: true }}
      whileHover={{ y: -8, transition: { duration: 0.25 } }}
      style={{
        background: 'rgba(12,0,24,0.82)',
        border: `1px solid ${project.color}30`,
        borderRadius: (isLeft && !isMobile) ? '16px 4px 16px 4px' : '4px 16px 4px 16px',
        padding: '28px 24px',
        backdropFilter: 'blur(16px)',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: `0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px ${project.color}15`,
      }}
    >
      {/* Background number */}
      <div style={{
        position: 'absolute', top: '10px', right: '14px',
        fontFamily: 'Playfair Display, serif',
        fontSize: '3.8rem', color: `${project.color}08`,
        fontWeight: 700, lineHeight: 1, userSelect: 'none',
      }}>{project.num}</div>

      {/* Leaf vein accent */}
      {!isMobile && (
        <div style={{
          position: 'absolute',
          top: 0, bottom: 0,
          left: isLeft ? '0' : 'auto',
          right: isLeft ? 'auto' : '0',
          width: '3px',
          background: `linear-gradient(180deg, transparent, ${project.color}50, transparent)`,
        }} />
      )}

      {/* Glowing dot */}
      <div style={{
        width: '9px', height: '9px', borderRadius: '50%',
        background: project.color,
        boxShadow: `0 0 14px ${project.color}, 0 0 28px ${project.color}60`,
        marginBottom: '16px',
      }} />

      <h3 style={{
        fontFamily: 'Playfair Display, serif',
        fontSize: '1.2rem', color: '#ede9fe',
        marginBottom: '10px', lineHeight: 1.3,
      }}>{project.title}</h3>

      <p style={{
        fontFamily: 'Playfair Display, serif',
        fontStyle: 'italic', fontSize: '0.85rem',
        color: '#9d71fb', lineHeight: 1.75,
        marginBottom: '18px',
      }}>{project.desc}</p>

      <div style={{
        height: '1px',
        background: `linear-gradient(90deg, ${project.color}40, transparent)`,
        marginBottom: '14px',
      }} />

      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
        {project.tags.map(t => (
          <span key={t} style={{
            fontFamily: 'Space Mono, monospace',
            fontSize: '0.62rem', color: project.color,
            padding: '3px 9px',
            border: `1px solid ${project.color}35`,
            borderRadius: '4px',
          }}>{t}</span>
        ))}
      </div>

      {/* Hover glow */}
      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        style={{
          position: 'absolute', inset: 0,
          background: `radial-gradient(ellipse at 50% 100%, ${project.color}12, transparent 65%)`,
          borderRadius: 'inherit', pointerEvents: 'none',
        }}
      />
    </motion.div>
  )
}

function Projects() {
  const isMobile = useMediaQuery('(max-width: 767px)')
  const isTablet = useMediaQuery('(max-width: 1023px)')
  const isStacked = isMobile || isTablet

  return (
    <div style={{
      minHeight: '100vh',
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: isMobile ? '60px 16px' : '80px 6%',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* BG */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 50% 50%, rgba(124,58,237,0.1) 0%, transparent 68%)',
        pointerEvents: 'none',
      }} />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        viewport={{ once: true }}
        style={{ textAlign: 'center', marginBottom: isMobile ? '36px' : '52px', zIndex: 1 }}
      >
        <p style={{
          fontFamily: 'Space Mono, monospace', fontSize: '0.75rem',fontWeight: 500,
          color: '#7c3aed', letterSpacing: '3px',
          textTransform: 'uppercase', marginBottom: '10px',
        }}>My Work</p>
        <h2 style={{
          fontFamily: 'Playfair Display, serif',
          fontSize: 'clamp(1.8rem, 3vw, 3rem)',
          color: '#ede9fe', lineHeight: 1.2,
        }}>
          Stories I've <em style={{ color: '#c4b5fd' }}>built</em>
        </h2>
      </motion.div>

      {/* Central branch line */}
      {!isStacked && (
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          viewport={{ once: true }}
          style={{
            position: 'absolute',
            left: '50%', top: '160px', bottom: '80px',
            width: '1px',
            background: 'linear-gradient(180deg, rgba(139,92,246,0.5), rgba(139,92,246,0.1))',
            transform: 'translateX(-50%)',
            transformOrigin: 'top',
            boxShadow: '0 0 12px rgba(139,92,246,0.3)',
          }}
        />
      )}

      {/* Project cards — responsive staggered grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: isStacked ? '1fr' : '1fr 1fr',
        gap: '24px',
        maxWidth: '860px', width: '100%',
        position: 'relative', zIndex: 1,
      }}>
        {PROJECTS.map((p, i) => (
          <ProjectLeaf key={p.title} project={p} index={i} isMobile={isStacked} />
        ))}
      </div>
    </div>
  )
}

export default Projects