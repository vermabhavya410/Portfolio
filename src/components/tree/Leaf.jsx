import { motion } from 'framer-motion'

function Leaf({ x, y, size = 18, color = '#a78bfa', delay = 0, label = '' }) {
  return (
    <motion.g
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1.2, delay, ease: 'easeOut' }}
      style={{ cursor: label ? 'pointer' : 'default' }}
    >
      <defs>
        <filter id={`glow-${label}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Outer glow */}
      <ellipse
        cx={x} cy={y}
        rx={size * 1.4} ry={size * 1.9}
        fill={color}
        opacity={0.12}
        filter={`url(#glow-${label})`}
      />
      {/* Leaf shape */}
      <motion.ellipse
        cx={x} cy={y}
        rx={size} ry={size * 1.6}
        fill={color}
        opacity={0.25}
        stroke={color}
        strokeWidth={1}
        animate={{ opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 3, repeat: Infinity, delay }}
      />
      {/* Leaf vein */}
      <line
        x1={x} y1={y - size * 1.4}
        x2={x} y2={y + size * 1.4}
        stroke={color}
        strokeWidth={0.7}
        opacity={0.5}
      />
      {/* Label */}
      {label && (
        <text
          x={x} y={y + 4}
          textAnchor="middle"
          fill={color}
          fontSize="11"
          fontFamily="Space Mono, monospace"
          fontWeight="700"
          opacity={0.95}
        >
          {label}
        </text>
      )}
    </motion.g>
  )
}

export default Leaf