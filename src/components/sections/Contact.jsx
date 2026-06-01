// import { motion } from 'framer-motion'

// function Contact() {
//   const inputStyle = {
//     background: 'rgba(18,0,30,0.6)',
//     border: '1px solid rgba(139,92,246,0.22)',
//     borderRadius: '8px',
//     padding: '14px 18px',
//     color: '#ede9fe',
//     fontFamily: 'Playfair Display, serif',
//     fontSize: '0.95rem',
//     outline: 'none',
//     width: '100%',
//     transition: 'border-color 0.3s',
//   }

//   return (
//     <div style={{
//       height: '100vh',
//       width: '100%',
//       display: 'grid',
//       gridTemplateColumns: '1fr 1fr',
//       position: 'relative',
//       overflow: 'hidden',
//     }}>
//       {/* BG glow */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         whileInView={{ opacity: 1 }}
//         transition={{ duration: 1, delay: 1.2 }}
//         viewport={{ once: true }}
//         style={{
//           position: 'absolute', inset: 0,
//           background: 'radial-gradient(ellipse at 50% 60%, rgba(124,58,237,0.12) 0%, transparent 65%)',
//           pointerEvents: 'none',
//         }}
//       />

//       {/* LEFT — big poetic text */}
//       <motion.div
//         initial={{ opacity: 0, x: -60 }}
//         whileInView={{ opacity: 1, x: 0 }}
//         transition={{ duration: 1, delay: 1.4 }}
//         viewport={{ once: true }}
//         style={{
//           display: 'flex',
//           flexDirection: 'column',
//           justifyContent: 'center',
//           padding: '60px 4% 60px 8%',
//           position: 'relative',
//           zIndex: 1,
//         }}
//       >
//         <p style={{
//           fontFamily: 'Space Mono, monospace',
//           fontSize: '0.68rem',
//           color: '#7c3aed',
//           letterSpacing: '3px',
//           textTransform: 'uppercase',
//           marginBottom: '14px',
//         }}>Get In Touch</p>

//         <h2 style={{
//           fontFamily: 'Playfair Display, serif',
//           fontSize: 'clamp(2.2rem, 4vw, 3.8rem)',
//           color: '#ede9fe',
//           lineHeight: 1.2,
//           marginBottom: '28px',
//         }}>
//           Let's grow<br />
//           <em style={{ color: '#c4b5fd' }}>something</em><br />
//           together
//         </h2>

//         <p style={{
//           fontFamily: 'Playfair Display, serif',
//           fontStyle: 'italic',
//           fontSize: '1rem',
//           color: '#9d71fb',
//           lineHeight: 1.85,
//           marginBottom: '40px',
//           maxWidth: '340px',
//         }}>
//           "Every great story begins with a single conversation.
//           Every great tree begins with a single seed."
//         </p>

//         {/* Social links */}
//         <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
//           {['GitHub', 'LinkedIn', 'Twitter'].map((s, i) => (
//             <motion.a
//               key={s}
//               href="#"
//               initial={{ opacity: 0, x: -20 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               transition={{ delay: 2 + i * 0.12 }}
//               viewport={{ once: true }}
//               style={{
//                 fontFamily: 'Space Mono, monospace',
//                 fontSize: '0.78rem',
//                 color: 'rgba(196,181,253,0.5)',
//                 textDecoration: 'none',
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: '10px',
//                 transition: 'color 0.3s',
//               }}
//             >
//               <span style={{
//                 width: '24px', height: '1px',
//                 background: 'rgba(139,92,246,0.4)',
//                 display: 'inline-block',
//               }} />
//               {s} ↗
//             </motion.a>
//           ))}
//         </div>
//       </motion.div>

//       {/* RIGHT — form */}
//       <motion.div
//         initial={{ opacity: 0, x: 60 }}
//         whileInView={{ opacity: 1, x: 0 }}
//         transition={{ duration: 1, delay: 1.6 }}
//         viewport={{ once: true }}
//         style={{
//           display: 'flex',
//           flexDirection: 'column',
//           justifyContent: 'center',
//           padding: '60px 8% 60px 4%',
//           position: 'relative',
//           zIndex: 1,
//         }}
//       >
//         <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
//           {['Your name', 'your@email.com'].map((ph, i) => (
//             <motion.input
//               key={ph}
//               placeholder={ph}
//               type={i === 1 ? 'email' : 'text'}
//               initial={{ opacity: 0, y: 16 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ delay: 1.9 + i * 0.15 }}
//               viewport={{ once: true }}
//               style={inputStyle}
//             />
//           ))}
//           <motion.textarea
//             placeholder="Tell me your story..."
//             rows={5}
//             initial={{ opacity: 0, y: 16 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ delay: 2.2 }}
//             viewport={{ once: true }}
//             style={{ ...inputStyle, resize: 'vertical' }}
//           />
//           <motion.button
//             initial={{ opacity: 0, y: 16 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ delay: 2.4 }}
//             viewport={{ once: true }}
//             whileHover={{ scale: 1.02 }}
//             whileTap={{ scale: 0.98 }}
//             style={{
//               background: 'linear-gradient(90deg, #6d28d9, #8b5cf6, #a855f7)',
//               border: 'none',
//               borderRadius: '8px',
//               padding: '14px',
//               color: '#fff',
//               fontFamily: 'Space Mono, monospace',
//               fontSize: '0.82rem',
//               cursor: 'pointer',
//               letterSpacing: '1.5px',
//               boxShadow: '0 0 30px rgba(139,92,246,0.3)',
//             }}
//           >
//             SEND THE MESSAGE →
//           </motion.button>
//         </div>
//       </motion.div>
//     </div>
//   )
// }

// export default Contact


import { motion } from 'framer-motion'
import { useMediaQuery } from '../../hooks/useMediaQuery'

function Contact() {
  const isMobile = useMediaQuery('(max-width: 767px)')
  const isTablet = useMediaQuery('(max-width: 1023px)')
  const isStacked = isMobile || isTablet

  const inputStyle = {
    background: 'rgba(12,0,24,0.7)',
    border: '1px solid rgba(139,92,246,0.2)',
    borderRadius: '8px',
    padding: '14px 18px',
    color: '#ede9fe',
    fontFamily: 'Playfair Display, serif',
    fontSize: '0.95rem',
    outline: 'none',
    width: '100%',
    transition: 'border-color 0.3s',
  }

  return (
    <div style={{
      minHeight: '100vh',
      width: '100%',
      display: 'grid',
      gridTemplateColumns: isStacked ? '1fr' : '1fr 1fr',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* BG */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 50% 60%, rgba(124,58,237,0.12) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} />

      {/* Branch reveal line from top */}
      {!isStacked && (
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          viewport={{ once: true }}
          style={{
            position: 'absolute',
            top: 0, left: '50%',
            height: '15%', width: '2px',
            background: 'linear-gradient(180deg, transparent, #8b5cf6)',
            transformOrigin: 'top',
            boxShadow: '0 0 12px rgba(139,92,246,0.5)',
          }}
        />
      )}

      {/* LEFT — poetic text */}
      <motion.div
        initial={{ opacity: 0, x: isStacked ? 0 : -50, y: isStacked ? 20 : 0 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 1, delay: isStacked ? 0.2 : 0.4 }}
        viewport={{ once: true }}
        style={{
          display: 'flex', flexDirection: 'column',
          justifyContent: 'center',
          padding: isStacked ? '60px 16px 24px' : '80px 4% 80px 8%',
          position: 'relative', zIndex: 1,
        }}
      >
        <p style={{
          fontFamily: 'Space Mono, monospace', fontSize: '0.95rem', fontWeight: 500,
          color: '#7c3aed', letterSpacing: '3px',
          textTransform: 'uppercase', marginBottom: '14px',
          textAlign: isStacked ? 'center' : 'left',
        }}>Get In Touch</p>

        <h2 style={{
          fontFamily: 'Playfair Display, serif',
          fontSize: 'clamp(2rem, 4vw, 3.8rem)',
          color: '#ede9fe', lineHeight: 1.2, marginBottom: '28px',
          textAlign: isStacked ? 'center' : 'left',
        }}>
          Let's grow<br />
          <em style={{ color: '#c4b5fd' }}>something</em><br />
          together
        </h2>

        <p style={{
          fontFamily: 'Playfair Display, serif',
          fontStyle: 'italic', fontSize: '1rem',
          color: '#9d71fb', lineHeight: 1.9,
          maxWidth: isStacked ? '100%' : '320px',
          marginBottom: '40px',
          textAlign: isStacked ? 'center' : 'left',
        }}>
          "Every great tree begins with a single seed.
          Every great story — with a single conversation."
        </p>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
          alignItems: isStacked ? 'center' : 'flex-start',
        }}>
          {['GitHub', 'LinkedIn', 'Twitter'].map((s, i) => (
            <motion.a
              key={s} href="#"
              initial={{ opacity: 0, x: isStacked ? 0 : -20, y: isStacked ? 10 : 0 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              transition={{ delay: 0.6 + i * 0.12 }}
              viewport={{ once: true }}
              style={{
                fontFamily: 'Space Mono, monospace',
                fontSize: '0.75rem',
                color: 'rgba(196,181,253,0.45)',
                textDecoration: 'none',
                display: 'flex', alignItems: 'center', gap: '12px',
                transition: 'color 0.3s',
              }}
            >
              {!isStacked && (
                <span style={{
                  width: '28px', height: '1px',
                  background: 'rgba(139,92,246,0.4)',
                }} />
              )}
              {s} ↗
            </motion.a>
          ))}
        </div>
      </motion.div>

      {/* RIGHT — form */}
      <motion.div
        initial={{ opacity: 0, x: isStacked ? 0 : 50, y: isStacked ? 20 : 0 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 1, delay: isStacked ? 0.3 : 0.6 }}
        viewport={{ once: true }}
        style={{
          display: 'flex', flexDirection: 'column',
          justifyContent: 'center',
          padding: isStacked ? '24px 16px 60px' : '80px 8% 80px 4%',
          position: 'relative', zIndex: 1,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '500px', width: '100%', margin: '0 auto' }}>
          {[
            { ph: 'Your name', type: 'text' },
            { ph: 'your@email.com', type: 'email' },
          ].map((f, i) => (
            <motion.input
              key={f.ph}
              placeholder={f.ph}
              type={f.type}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.15 }}
              viewport={{ once: true }}
              style={inputStyle}
            />
          ))}
          <motion.textarea
            placeholder="Tell me your story..."
            rows={5}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            viewport={{ once: true }}
            style={{ ...inputStyle, resize: 'vertical' }}
          />
          <motion.button
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02, boxShadow: '0 0 40px rgba(139,92,246,0.5)' }}
            whileTap={{ scale: 0.98 }}
            style={{
              background: 'linear-gradient(90deg, #6d28d9, #8b5cf6, #a855f7)',
              border: 'none', borderRadius: '8px',
              padding: '15px',
              color: '#fff',
              fontFamily: 'Space Mono, monospace',
              fontSize: '0.8rem', cursor: 'pointer',
              letterSpacing: '2px',
              boxShadow: '0 0 30px rgba(139,92,246,0.3)',
              transition: 'all 0.3s',
            }}
          >SEND THE MESSAGE →</motion.button>
        </div>
      </motion.div>
    </div>
  )
}

export default Contact