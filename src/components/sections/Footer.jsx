import { motion } from 'framer-motion'
import { useMediaQuery } from '../../hooks/useMediaQuery'

function Footer() {
  const isMobile = useMediaQuery('(max-width: 767px)')

  return (
    <footer style={{
      position: 'relative',
      background: 'linear-gradient(180deg, #06000e 0%, #020008 100%)',
      overflow: 'hidden',
      padding: isMobile ? '60px 16px 40px' : '60px 8% 40px',
    }}>
      {/* Soil glow */}
      <div style={{
        position: 'absolute',
        bottom: 0, left: 0, right: 0,
        height: '180px',
        background: 'radial-gradient(ellipse at 50% 100%, rgba(109,40,217,0.35) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* SVG soil + roots */}
      <svg style={{
        position: 'absolute', bottom: 0, left: 0,
        width: '100%', height: '220px',
        opacity: 0.7,
      }} viewBox="0 0 1200 220" preserveAspectRatio="none">
        {/* Soil ground line */}
        <motion.path
          d="M 0 140 Q 200 125 400 138 Q 600 150 800 135 Q 1000 122 1200 140 L 1200 220 L 0 220 Z"
          fill="rgba(45,0,80,0.55)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          viewport={{ once: true }}
        />

        {/* Roots */}
        {[
          'M 580 140 C 555 160 530 175 510 195',
          'M 590 140 C 572 158 560 170 548 190',
          'M 600 140 C 600 162 598 178 597 200',
          'M 610 140 C 626 158 638 172 650 192',
          'M 620 140 C 642 160 665 176 682 196',
          'M 575 145 C 545 168 520 185 498 208',
          'M 625 145 C 652 168 672 186 690 210',
        ].map((d, i) => (
          <motion.path
            key={i} d={d}
            fill="none"
            stroke={i % 2 === 0 ? '#6d28d9' : '#5b21b6'}
            strokeWidth={i < 5 ? '1.8' : '1.2'}
            strokeLinecap="round"
            opacity={0.6}
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            transition={{ duration: 1.2, delay: 0.3 + i * 0.12 }}
            viewport={{ once: true }}
          />
        ))}

        {/* Root glow dots */}
        {[[510, 195], [548, 190], [597, 200], [650, 192], [682, 196]].map(([x, y], i) => (
          <motion.circle
            key={i} cx={x} cy={y} r="2.5"
            fill="#8b5cf6"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
          />
        ))}
      </svg>

      {/* Footer content */}
      <div style={{
        position: 'relative', zIndex: 1,
        maxWidth: '1100px', margin: '0 auto',
      }}>
        {/* Top row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1fr auto 1fr',
          gap: isMobile ? '32px' : '40px',
          alignItems: 'flex-start',
          marginBottom: '60px',
        }}>
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
            style={{ textAlign: isMobile ? 'center' : 'left' }}
          >
            <h3 style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: '1.6rem', color: '#ede9fe',
              marginBottom: '8px',
              textShadow: '0 0 30px rgba(153, 131, 204, 0.4)',
            }}>Bhavya Verma</h3>
            <p style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: '0.65rem', color: 'rgba(167,139,250,0.9)',
              letterSpacing: '2px',
            }}>STILL GROWING. STILL CODING.</p>
          </motion.div>

          {/* Center — tree icon */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7, type: 'spring' }}
            viewport={{ once: true }}
            style={{ textAlign: 'center' }}
          >
            <svg width="48" height="64" viewBox="0 0 48 64">
              {/* Mini tree */}
              <path d="M24 64 C24 52, 23 42, 23 32" fill="none" stroke="#6d28d9" strokeWidth="2" strokeLinecap="round" />
              <path d="M23 32 C18 26, 10 22, 4 18" fill="none" stroke="#8b5cf6" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M23 32 C28 26, 36 22, 42 18" fill="none" stroke="#8b5cf6" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M23 32 C23 26, 23 18, 23 10" fill="none" stroke="#a78bfa" strokeWidth="1.2" strokeLinecap="round" />
              <circle cx="23" cy="32" r="3" fill="#8b5cf6" style={{ filter: 'drop-shadow(0 0 6px #8b5cf6)' }} />
              <circle cx="4" cy="18" r="2" fill="#c4b5fd" style={{ filter: 'drop-shadow(0 0 5px #c4b5fd)' }} />
              <circle cx="42" cy="18" r="2" fill="#c4b5fd" style={{ filter: 'drop-shadow(0 0 5px #c4b5fd)' }} />
              <circle cx="23" cy="10" r="2" fill="#ddd6fe" style={{ filter: 'drop-shadow(0 0 5px #ddd6fe)' }} />
            </svg>
          </motion.div>

          {/* Right — links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            viewport={{ once: true }}
            style={{ textAlign: isMobile ? 'center' : 'right' }}
          >
            <p style={{
              fontFamily: 'Space Mono, monospace', fontSize: '1.1rem',
              color: '#7c3aed', letterSpacing: '2px',
              textTransform: 'uppercase', marginBottom: '12px',
            }}>Find Me At</p>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              alignItems: isMobile ? 'center' : 'flex-end',
            }}>
              {['GitHub ↗', 'LinkedIn ↗', 'Twitter ↗', 'Dribbble ↗'].map((link, i) => (
                <motion.a
                  key={link} href="#"
                  initial={{ opacity: 0, x: isMobile ? 0 : 16, y: isMobile ? 10 : 0 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                  viewport={{ once: true }}
                  style={{
                    fontFamily: 'Space Mono, monospace',
                    fontSize: '0.92rem',
                    color: ' rgba(112, 100, 159)',
                    textDecoration: 'none',
                    transition: 'color 0.3s',
                  }}
                >{link}</motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          viewport={{ once: true }}
          style={{
            height: '1px',
            background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.3), transparent)',
            marginBottom: '28px',
          }}
        />

        {/* Bottom quote */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          viewport={{ once: true }}
          style={{
            fontFamily: 'Playfair Display, serif',
            fontStyle: 'italic',
            fontSize: '0.99rem',
            color: 'rgba(252, 251, 255, 0.79)',
            textAlign: 'center',
            marginBottom: '12px',
          }}
        >
          "Every scroll was a moment. Every moment, a branch. Every branch, a story."
        </motion.p>

        <p style={{
          fontFamily: 'Space Mono, monospace',
          fontSize: '0.58rem',
          color: 'rgba(252, 251, 255, 0.79)',
          textAlign: 'center',
          letterSpacing: '2px',
        }}>© 2025 BHAVYA VERMA · CRAFTED WITH OBSESSION</p>
      </div>
    </footer>
  )
}

export default Footer