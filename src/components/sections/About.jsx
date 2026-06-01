// import { motion } from 'framer-motion'

// function About() {
//   return (
//     <div style={{
//       height: '100vh',
//       width: '100%',
//       display: 'grid',
//       gridTemplateColumns: '1fr 1fr',
//       position: 'relative',
//       overflow: 'hidden',
//     }}>
//       {/* Full left background panel */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         whileInView={{ opacity: 1 }}
//         transition={{ duration: 1, delay: 1.6 }}
//         viewport={{ once: true }}
//         style={{
//           position: 'absolute',
//           inset: 0,
//           background: 'radial-gradient(ellipse at 70% 50%, rgba(124,58,237,0.12) 0%, transparent 65%)',
//           pointerEvents: 'none',
//         }}
//       />

//       {/* LEFT — decorative side */}
//       <motion.div
//         initial={{ opacity: 0, x: -60 }}
//         whileInView={{ opacity: 1, x: 0 }}
//         transition={{ duration: 1, delay: 1.8 }}
//         viewport={{ once: true }}
//         style={{
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           padding: '60px',
//           position: 'relative',
//         }}
//       >
//         {/* Big decorative letter */}
//         <div style={{
//           position: 'absolute',
//           fontSize: '28vw',
//           fontFamily: 'Playfair Display, serif',
//           fontWeight: 700,
//           color: 'rgba(124,58,237,0.04)',
//           userSelect: 'none',
//           lineHeight: 1,
//         }}>B</div>

//         {/* Floating info cards */}
//         <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
//           {[
//             { label: 'Role', value: 'Web Developer' },
//             { label: 'Style', value: 'Creative Coder' },
//             { label: 'Passion', value: 'Storytelling' },
//             { label: 'Currently', value: 'Building Dreams' },
//           ].map((item, i) => (
//             <motion.div
//               key={item.label}
//               initial={{ opacity: 0, x: -30 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.5, delay: 2.2 + i * 0.15 }}
//               viewport={{ once: true }}
//               style={{
//                 background: 'rgba(30,0,53,0.6)',
//                 border: '1px solid rgba(139,92,246,0.2)',
//                 borderRadius: '12px',
//                 padding: '16px 24px',
//                 backdropFilter: 'blur(12px)',
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: '16px',
//                 minWidth: '240px',
//               }}
//             >
//               <div style={{
//                 width: '6px', height: '6px',
//                 borderRadius: '50%',
//                 background: '#8b5cf6',
//                 boxShadow: '0 0 8px #8b5cf6',
//                 flexShrink: 0,
//               }} />
//               <div>
//                 <p style={{
//                   fontFamily: 'Space Mono, monospace',
//                   fontSize: '0.6rem',
//                   color: 'rgba(167,139,250,0.5)',
//                   letterSpacing: '2px',
//                   margin: '0 0 3px',
//                 }}>{item.label.toUpperCase()}</p>
//                 <p style={{
//                   fontFamily: 'Playfair Display, serif',
//                   fontSize: '1rem',
//                   color: '#ede9fe',
//                   margin: 0,
//                 }}>{item.value}</p>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </motion.div>

//       {/* RIGHT — main text */}
//       <motion.div
//         initial={{ opacity: 0, x: 60 }}
//         whileInView={{ opacity: 1, x: 0 }}
//         transition={{ duration: 1, delay: 1.8 }}
//         viewport={{ once: true }}
//         style={{
//           display: 'flex',
//           flexDirection: 'column',
//           justifyContent: 'center',
//           padding: '60px 8% 60px 4%',
//         }}
//       >
//         <motion.p
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           transition={{ delay: 2 }}
//           viewport={{ once: true }}
//           style={{
//             fontFamily: 'Space Mono, monospace',
//             fontSize: '0.68rem',
//             color: '#7c3aed',
//             letterSpacing: '3px',
//             textTransform: 'uppercase',
//             marginBottom: '14px',
//           }}
//         >About Me</motion.p>

//         <h2 style={{
//           fontFamily: 'Playfair Display, serif',
//           fontSize: 'clamp(2rem, 3.5vw, 3.2rem)',
//           color: '#ede9fe',
//           lineHeight: 1.2,
//           marginBottom: '28px',
//         }}>
//           Where code<br />
//           meets <em style={{ color: '#c4b5fd' }}>creativity</em>
//         </h2>

//         <p style={{
//           fontFamily: 'Playfair Display, serif',
//           fontStyle: 'italic',
//           fontSize: '1.05rem',
//           color: '#a78bfa',
//           lineHeight: 1.9,
//           marginBottom: '24px',
//           borderLeft: '2px solid rgba(124,58,237,0.4)',
//           paddingLeft: '20px',
//         }}>
//           "I build things that feel alive. Every project is a new
//           branch of the same tree — rooted in curiosity, growing
//           toward something meaningful."
//         </p>

//         <p style={{
//           fontFamily: 'Playfair Display, serif',
//           fontSize: '0.95rem',
//           color: 'rgba(196,181,253,0.65)',
//           lineHeight: 1.85,
//           marginBottom: '36px',
//         }}>
//           I'm Bhavya Verma — a web developer who believes that
//           every line of code tells a story. I craft digital
//           experiences where design and logic grow together,
//           like branches from the same roots.
//         </p>

//         <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
//           {['HTML', 'CSS', 'JS', 'React', 'Tailwind'].map((t, i) => (
//             <motion.span
//               key={t}
//               initial={{ opacity: 0, scale: 0.8 }}
//               whileInView={{ opacity: 1, scale: 1 }}
//               transition={{ delay: 2.5 + i * 0.1 }}
//               viewport={{ once: true }}
//               style={{
//                 padding: '5px 14px',
//                 border: '1px solid rgba(139,92,246,0.35)',
//                 borderRadius: '999px',
//                 fontFamily: 'Space Mono, monospace',
//                 fontSize: '0.7rem',
//                 color: '#c4b5fd',
//                 background: 'rgba(139,92,246,0.08)',
//               }}
//             >{t}</motion.span>
//           ))}
//         </div>
//       </motion.div>
//     </div>
//   )
// }

// export default About

import { motion } from 'framer-motion'
import { useMediaQuery } from '../../hooks/useMediaQuery'

function About() {
  const isMobile = useMediaQuery('(max-width: 767px)')
  const isTablet = useMediaQuery('(max-width: 1023px)')
  const isStacked = isMobile || isTablet

  return (
    <div style={{
      minHeight: '100vh',
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
      padding: isMobile ? '60px 16px' : '80px 6%',
    }}>
      {/* BG glow */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 50% 50%, rgba(124,58,237,0.1) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} />

      {/* Branch line animation coming from left */}
      {!isStacked && (
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
          viewport={{ once: true }}
          style={{
            position: 'absolute',
            left: 0, top: '50%',
            width: '18%', height: '2px',
            background: 'linear-gradient(90deg, transparent, #8b5cf6)',
            transformOrigin: 'left',
            boxShadow: '0 0 12px rgba(139,92,246,0.5)',
          }}
        />
      )}

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.5 }}
        viewport={{ once: true }}
        style={{
          maxWidth: '860px', width: '100%',
          background: 'rgba(12,0,24,0.75)',
          border: '1px solid rgba(139,92,246,0.22)',
          borderRadius: '24px',
          padding: isMobile ? '36px 20px' : '60px',
          backdropFilter: 'blur(20px)',
          display: 'grid',
          gridTemplateColumns: isStacked ? '1fr' : '1fr 1fr',
          gap: isStacked ? '36px' : '56px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Decorative corner branch */}
        {!isMobile && (
          <svg style={{ position: 'absolute', top: 0, left: 0, width: '120px', height: '120px', opacity: 0.15 }}>
            <path d="M0 120 C30 80, 60 50, 120 0" fill="none" stroke="#8b5cf6" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M0 120 C20 90, 10 60, 40 30" fill="none" stroke="#a78bfa" strokeWidth="1" strokeLinecap="round" />
          </svg>
        )}

        {/* LEFT */}
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            viewport={{ once: true }}
            style={{
              fontFamily: 'Space Mono, monospace', fontSize: '0.65rem',
              color: '#7c3aed', letterSpacing: '3px',
              textTransform: 'uppercase', marginBottom: '14px',
            }}
          >About Me</motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            viewport={{ once: true }}
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(1.8rem, 2.8vw, 2.8rem)',
              color: '#ede9fe', lineHeight: 1.25, marginBottom: '24px',
            }}
          >
            Where code<br />meets{' '}
            <em style={{ color: '#c4b5fd' }}>creativity</em>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            viewport={{ once: true }}
            style={{
              fontFamily: 'Playfair Display, serif',
              fontStyle: 'italic', fontSize: '1rem',
              color: '#a78bfa', lineHeight: 1.9,
              borderLeft: '2px solid rgba(124,58,237,0.4)',
              paddingLeft: '18px', marginBottom: '24px',
            }}
          >
            "I build things that feel alive. Every project is
            a new branch of the same tree — rooted in curiosity,
            growing toward something meaningful."
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            viewport={{ once: true }}
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: '0.92rem', color: 'rgba(196,181,253,0.6)',
              lineHeight: 1.85,
            }}
          >
            I'm Bhavya Verma — a web developer who believes every
            line of code tells a story. I craft digital experiences
            where design and logic grow together, like branches
            from the same roots.
          </motion.p>
        </div>

        {/* RIGHT — info cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', justifyContent: 'center' }}>
          {[
            { icon: '🌿', label: 'Role', value: 'Web Developer' },
            { icon: '✦', label: 'Style', value: 'Creative Coder' },
            { icon: '📖', label: 'Passion', value: 'Storytelling' },
            { icon: '🚀', label: 'Currently', value: 'Building Dreams' },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + i * 0.15 }}
              viewport={{ once: true }}
              style={{
                background: 'rgba(30,0,53,0.6)',
                border: '1px solid rgba(139,92,246,0.18)',
                borderRadius: '12px', padding: '16px 20px',
                display: 'flex', alignItems: 'center', gap: '14px',
              }}
            >
              <span style={{ fontSize: '1.1rem' }}>{item.icon}</span>
              <div>
                <p style={{
                  fontFamily: 'Space Mono, monospace', fontSize: '0.58rem',
                  color: 'rgba(167,139,250,0.45)', letterSpacing: '2px',
                  margin: '0 0 3px', textTransform: 'uppercase',
                }}>{item.label}</p>
                <p style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '0.95rem', color: '#ede9fe', margin: 0,
                }}>{item.value}</p>
              </div>
            </motion.div>
          ))}

          {/* Skill tags */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '8px' }}>
            {['HTML', 'CSS', 'JS', 'React', 'Tailwind'].map((t, i) => (
              <motion.span
                key={t}
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2 + i * 0.1 }}
                viewport={{ once: true }}
                style={{
                  padding: '4px 12px',
                  border: '1px solid rgba(139,92,246,0.3)',
                  borderRadius: '999px',
                  fontFamily: 'Space Mono, monospace',
                  fontSize: '0.65rem', color: '#c4b5fd',
                  background: 'rgba(139,92,246,0.08)',
                }}
              >{t}</motion.span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default About