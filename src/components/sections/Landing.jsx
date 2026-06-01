// import { motion } from 'framer-motion'

// function Landing() {
//   return (
//     <div style={{
//       height: '100vh',
//       display: 'flex',
//       flexDirection: 'column',
//       alignItems: 'center',
//       justifyContent: 'center',
//       position: 'relative',
//     }}>
//       {/* Subtle background glow behind name */}
//       <div style={{
//         position: 'absolute',
//         top: '50%', left: '50%',
//         transform: 'translate(-50%, -50%)',
//         width: '600px', height: '300px',
//         background: 'radial-gradient(ellipse, rgba(124,58,237,0.18) 0%, transparent 70%)',
//         pointerEvents: 'none',
//       }} />

//       <motion.p
//         initial={{ opacity: 0, y: -10 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1, delay: 0.4 }}
//         style={{
//           fontFamily: 'Space Mono, monospace',
//           fontSize: '0.7rem',
//           color: '#7c3aed',
//           letterSpacing: '5px',
//           textTransform: 'uppercase',
//           marginBottom: '18px',
//         }}
//       >
//         Portfolio
//       </motion.p>

//       <motion.h1
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1.4, ease: 'easeOut', delay: 0.7 }}
//         style={{
//           fontFamily: "'Playfair Display', serif",
//           fontSize: 'clamp(3rem, 8vw, 7rem)',
//           fontWeight: 700,
//           color: '#ede9fe',
//           letterSpacing: '0.05em',
//           lineHeight: 1.05,
//           textShadow: '0 0 60px rgba(139,92,246,0.55), 0 0 120px rgba(139,92,246,0.25)',
//           margin: 0,
//           textAlign: 'center',
//         }}
//       >
//         Bhavya Verma
//       </motion.h1>

//       <motion.div
//         initial={{ scaleX: 0 }}
//         animate={{ scaleX: 1 }}
//         transition={{ duration: 1.2, delay: 1.4 }}
//         style={{
//           height: '1px',
//           width: '200px',
//           margin: '22px auto',
//           background: 'linear-gradient(90deg, transparent, #7c3aed, transparent)',
//         }}
//       />

//       <motion.p
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 1.5, delay: 1.8 }}
//         style={{
//           fontFamily: "'Space Mono', monospace",
//           fontSize: 'clamp(0.65rem, 1.4vw, 0.88rem)',
//           color: '#9d71fb',
//           letterSpacing: '0.28em',
//           textTransform: 'uppercase',
//           margin: 0,
//         }}
//       >
//         Never lasting experiences of coding
//       </motion.p>

//       {/* Scroll hint */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 3, duration: 1 }}
//         style={{
//           position: 'absolute',
//           bottom: '38px',
//           display: 'flex',
//           flexDirection: 'column',
//           alignItems: 'center',
//           gap: '8px',
//         }}
//       >
//         <span style={{
//           fontFamily: 'Space Mono, monospace',
//           fontSize: '0.6rem',
//           color: 'rgba(167,139,250,0.4)',
//           letterSpacing: '3px',
//         }}>SCROLL</span>
//         <motion.div
//           animate={{ y: [0, 8, 0] }}
//           transition={{ duration: 1.6, repeat: Infinity }}
//           style={{
//             width: '1px', height: '36px',
//             background: 'linear-gradient(180deg, rgba(139,92,246,0.6), transparent)',
//           }}
//         />
//       </motion.div>
//     </div>
//   )
// }

// export default Landing

// import { motion } from 'framer-motion'

// function Landing() {
//   return (
//     <div style={{
//       height: '100vh',
//       display: 'flex',
//       flexDirection: 'column',
//       alignItems: 'center',
//       justifyContent: 'center',
//       position: 'relative',
//       overflow: 'hidden',
//     }}>
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 1.5, delay: 0.3 }}
//         style={{
//           position: 'absolute',
//           top: '50%', left: '50%',
//           transform: 'translate(-50%, -50%)',
//           width: '700px', height: '400px',
//           background: 'radial-gradient(ellipse, rgba(124,58,237,0.15) 0%, transparent 70%)',
//           pointerEvents: 'none',
//         }}
//       />

//       <motion.p
//         initial={{ opacity: 0, y: -10 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1, delay: 0.5 }}
//         style={{
//           fontFamily: 'Space Mono, monospace',
//           fontSize: '0.68rem',
//           color: '#7c3aed',
//           letterSpacing: '5px',
//           textTransform: 'uppercase',
//           marginBottom: '16px',
//         }}
//       >Portfolio</motion.p>

//       <motion.h1
//         initial={{ opacity: 0, y: 24 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1.5, ease: 'easeOut', delay: 0.8 }}
//         style={{
//           fontFamily: "'Playfair Display', serif",
//           fontSize: 'clamp(3.2rem, 9vw, 7.5rem)',
//           fontWeight: 700,
//           color: '#ede9fe',
//           letterSpacing: '0.05em',
//           lineHeight: 1.05,
//           textShadow: '0 0 60px rgba(139,92,246,0.6), 0 0 120px rgba(139,92,246,0.28)',
//           margin: 0,
//           textAlign: 'center',
//         }}
//       >Bhavya Verma</motion.h1>

//       <motion.div
//         initial={{ scaleX: 0 }}
//         animate={{ scaleX: 1 }}
//         transition={{ duration: 1.3, delay: 1.6 }}
//         style={{
//           height: '1px', width: '200px',
//           margin: '22px auto',
//           background: 'linear-gradient(90deg, transparent, #7c3aed, transparent)',
//         }}
//       />

//       <motion.p
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 1.5, delay: 2 }}
//         style={{
//           fontFamily: "'Space Mono', monospace",
//           fontSize: 'clamp(0.65rem, 1.4vw, 0.85rem)',
//           color: '#9d71fb',
//           letterSpacing: '0.28em',
//           textTransform: 'uppercase',
//           margin: 0,
//         }}
//       >Never lasting experiences of coding</motion.p>

//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 3.2, duration: 1 }}
//         style={{
//           position: 'absolute', bottom: '36px',
//           display: 'flex', flexDirection: 'column',
//           alignItems: 'center', gap: '8px',
//         }}
//       >
//         <span style={{
//           fontFamily: 'Space Mono, monospace', fontSize: '0.58rem',
//           color: 'rgba(167,139,250,0.35)', letterSpacing: '3px',
//         }}>SCROLL TO EXPLORE</span>
//         <motion.div
//           animate={{ y: [0, 10, 0] }}
//           transition={{ duration: 1.8, repeat: Infinity }}
//           style={{
//             width: '1px', height: '40px',
//             background: 'linear-gradient(180deg, rgba(139,92,246,0.6), transparent)',
//           }}
//         />
//       </motion.div>
//     </div>
//   )
// }

// export default Landing

import { motion } from 'framer-motion'
import { useMediaQuery } from '../../hooks/useMediaQuery'

function Landing() {
  const isMobile = useMediaQuery('(max-width: 767px)')

  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'flex-start',
      paddingTop: isMobile ? '24vh' : '18vh',
      position: 'relative',
      overflow: 'hidden',
      paddingLeft: '16px',
      paddingRight: '16px',
    }}>
      {/* Background glow */}
      <div style={{
        position: 'absolute',
        top: '35%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: isMobile ? '320px' : '700px',
        height: isMobile ? '240px' : '400px',
        background: 'radial-gradient(ellipse, rgba(124,58,237,0.18) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Portfolio label */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4 }}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: isMobile ? '6px' : '10px',
          marginBottom: '24px',
        }}
      >
        <div style={{
          width: isMobile ? '16px' : '32px', height: '1px',
          background: 'rgba(124,58,237,0.7)',
          boxShadow: '0 0 8px rgba(124,58,237,0.6)',
        }} />
        <span style={{
          fontFamily: 'Space Mono, monospace',
          fontSize: isMobile ? '0.62rem' : '0.72rem',
          color: '#9d71fb',
          letterSpacing: isMobile ? '3px' : '5px',
          textTransform: 'uppercase',
          background: 'rgba(124,58,237,0.08)',
          border: '1px solid rgba(124,58,237,0.25)',
          padding: '5px 14px',
          borderRadius: '999px',
        }}>Portfolio</span>
        <div style={{
          width: isMobile ? '16px' : '32px', height: '1px',
          background: 'rgba(124,58,237,0.7)',
          boxShadow: '0 0 8px rgba(124,58,237,0.6)',
        }} />
      </motion.div>

      {/* Name */}
      <motion.h1
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.6, ease: 'easeOut', delay: 0.7 }}
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(2.5rem, 8vw, 7.1rem)',
          fontWeight: 700,
          color: '#ede9fe',
          letterSpacing: '0.04em',
          lineHeight: 1.15,
          textShadow: '0 0 40px rgba(139,92,246,0.65), 0 0 90px rgba(139,92,246,0.28)',
          margin: 0,
          textAlign: 'center',
        }}
      >
        Bhavya Verma
      </motion.h1>

      {/* Divider */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.4, delay: 1.6 }}
        style={{
          height: '1px', width: '180px',
          margin: '24px auto 20px',
          background: 'linear-gradient(90deg, transparent, #7c3aed, transparent)',
        }}
      />

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, delay: 2 }}
        style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: 'clamp(0.65rem, 1.8vw, 0.85rem)',
          color: '#c1a5fe',
          letterSpacing: isMobile ? '0.12em' : '0.25em',
          textTransform: 'uppercase',
          margin: 0,
          background: 'rgba(12,0,24,0.1)',
          border: '1px solid rgba(124,58,237,0.25)',
          padding: '5px 14px',
          borderRadius: '999px',
          textAlign: 'center',
          maxWidth: '90%',
          lineHeight: 1.4,
        }}
      >
        Never-Ending Experiences of Coding
      
      </motion.p>
        

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.4, duration: 1 }}
        style={{
          position: 'absolute', bottom: '36px',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', gap: '8px',
        }}
      >
        <span style={{
          fontFamily: 'Space Mono, monospace',
          fontSize: '0.68rem',
          color: 'rgba(219, 211, 254, 0.9)',
          letterSpacing: '3px',
        }}>SCROLL</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          style={{
            width: '1px', height: '40px',
            background: 'linear-gradient(180deg, rgba(139,92,246,0.6), transparent)',
          }}
        />
      </motion.div>
    </div>
  )
}

export default Landing