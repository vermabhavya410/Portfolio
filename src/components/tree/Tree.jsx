// import { useEffect, useRef } from 'react'
// import { motion } from 'framer-motion'
// import { gsap } from 'gsap'
// import { ScrollTrigger } from 'gsap/ScrollTrigger'

// gsap.registerPlugin(ScrollTrigger)

// const BRANCHES = [
//   // TRUNK — animates on page load
//   {
//     id: 'trunk',
//     d: 'M 600 920 C 599 870 597 800 596 728 C 594 655 593 595 594 545 C 595 505 596 478 597 455',
//     width: 6, color: '#8b5cf6', glowWidth: 22, delay: 0.3, trigger: null, duration: 2.8,
//   },
//   // ABOUT — grows RIGHT when #about scrolls in
//   { id: 'ab1', d: 'M 597 500 C 642 476 708 448 778 420 C 836 398 892 382 938 370', width: 3, color: '#9d71fb', glowWidth: 12, delay: 0, trigger: '#about', duration: 1.9 },
//   { id: 'ab2', d: 'M 938 370 C 970 350 998 328 1018 302', width: 2, color: '#a78bfa', glowWidth: 8, delay: 0.5, trigger: '#about', duration: 1.3 },
//   { id: 'ab3', d: 'M 938 370 C 955 346 968 318 972 288', width: 1.8, color: '#b39dfa', glowWidth: 7, delay: 0.6, trigger: '#about', duration: 1.2 },
//   // SKILLS — grows LEFT when #skills scrolls in
//   { id: 'sk1', d: 'M 597 535 C 556 512 495 486 426 460 C 366 438 308 422 258 412', width: 3, color: '#9d71fb', glowWidth: 12, delay: 0, trigger: '#skills', duration: 1.9 },
//   { id: 'sk2', d: 'M 258 412 C 222 392 190 370 162 345', width: 2, color: '#a78bfa', glowWidth: 8, delay: 0.4, trigger: '#skills', duration: 1.3 },
//   { id: 'sk3', d: 'M 258 412 C 238 386 222 355 216 325', width: 1.8, color: '#b39dfa', glowWidth: 7, delay: 0.6, trigger: '#skills', duration: 1.2 },
//   { id: 'sk4', d: 'M 258 412 C 272 384 290 354 300 325', width: 1.8, color: '#c4b5fd', glowWidth: 7, delay: 0.5, trigger: '#skills', duration: 1.2 },
//   // PROJECTS — grows UP when #projects scrolls in
//   { id: 'pr1', d: 'M 597 455 C 597 415 597 368 597 322 C 597 285 597 252 597 218', width: 2.8, color: '#a78bfa', glowWidth: 11, delay: 0, trigger: '#projects', duration: 1.8 },
//   { id: 'pr2', d: 'M 597 218 C 566 196 535 172 505 148', width: 2, color: '#b39dfa', glowWidth: 8, delay: 0.5, trigger: '#projects', duration: 1.2 },
//   { id: 'pr3', d: 'M 597 218 C 626 196 656 172 682 148', width: 2, color: '#b39dfa', glowWidth: 8, delay: 0.5, trigger: '#projects', duration: 1.2 },
//   { id: 'pr4', d: 'M 597 218 C 597 192 597 165 597 138', width: 1.5, color: '#c4b5fd', glowWidth: 6, delay: 0.7, trigger: '#projects', duration: 1.1 },
//   // CONTACT — final top twigs when #contact scrolls in
//   { id: 'ct1', d: 'M 597 138 C 570 116 545 94 520 72', width: 1.2, color: '#ddd6fe', glowWidth: 5, delay: 0.2, trigger: '#contact', duration: 1.0 },
//   { id: 'ct2', d: 'M 597 138 C 622 116 648 94 670 72', width: 1.2, color: '#ddd6fe', glowWidth: 5, delay: 0.3, trigger: '#contact', duration: 1.0 },
//   { id: 'ct3', d: 'M 597 138 C 597 115 597 90 597 65', width: 1, color: '#ede9fe', glowWidth: 4, delay: 0.4, trigger: '#contact', duration: 0.9 },
// ]

// function GlowBranch({ branch }) {
//   const pathRef = useRef(null)
//   const glowRef = useRef(null)

//   useEffect(() => {
//     const el = pathRef.current
//     const gl = glowRef.current
//     if (!el) return

//     const length = el.getTotalLength()
//     gsap.set([el, gl], { strokeDasharray: length, strokeDashoffset: length })

//     const config = {
//       strokeDashoffset: 0,
//       duration: branch.duration,
//       delay: branch.delay,
//       ease: 'power1.inOut',
//     }

//     if (branch.trigger) {
//       config.scrollTrigger = {
//         trigger: branch.trigger,
//         start: 'top 75%',
//         toggleActions: 'play none none none',
//       }
//     }

//     gsap.to([el, gl], config)
//   }, [])

//   return (
//     <g>
//       <path
//         ref={glowRef}
//         d={branch.d}
//         fill="none"
//         stroke={branch.color}
//         strokeWidth={branch.glowWidth}
//         strokeLinecap="round"
//         opacity={0.09}
//         filter="url(#treeGlow)"
//       />
//       <path
//         ref={pathRef}
//         d={branch.d}
//         fill="none"
//         stroke={branch.color}
//         strokeWidth={branch.width}
//         strokeLinecap="round"
//         opacity={0.9}
//         filter="url(#treeGlow)"
//       />
//     </g>
//   )
// }

// function Tree() {
//   return (
//     <div style={{
//       position: 'fixed',
//       top: 0, left: 0,
//       width: '100%', height: '100vh',
//       pointerEvents: 'none',
//       zIndex: 0,
//     }}>
//       <svg
//         width="100%" height="100%"
//         viewBox="0 0 1200 920"
//         preserveAspectRatio="xMidYMax meet"
//       >
//         <defs>
//           <filter id="treeGlow" x="-60%" y="-60%" width="220%" height="220%">
//             <feGaussianBlur stdDeviation="5" result="blur" />
//             <feMerge>
//               <feMergeNode in="blur" />
//               <feMergeNode in="SourceGraphic" />
//             </feMerge>
//           </filter>
//           <radialGradient id="groundGlow" cx="50%" cy="100%" r="30%">
//             <stop offset="0%" stopColor="#6d28d9" stopOpacity="0.5" />
//             <stop offset="100%" stopColor="#06000e" stopOpacity="0" />
//           </radialGradient>
//         </defs>

//         {/* Ground glow */}
//         <ellipse cx="600" cy="920" rx="240" ry="50" fill="url(#groundGlow)" />

//         {/* Roots */}
//         <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}
//           transition={{ duration: 2.5, delay: 0.2 }}>
//           <path d="M582 920 C558 904 532 908 508 915" fill="none" stroke="#5b21b6" strokeWidth="2" opacity="0.55" strokeLinecap="round" />
//           <path d="M574 920 C555 910 540 913 522 919" fill="none" stroke="#4c1d95" strokeWidth="1.5" opacity="0.35" strokeLinecap="round" />
//           <path d="M614 920 C638 904 664 908 688 915" fill="none" stroke="#5b21b6" strokeWidth="2" opacity="0.55" strokeLinecap="round" />
//           <path d="M620 920 C640 910 656 914 674 919" fill="none" stroke="#4c1d95" strokeWidth="1.5" opacity="0.35" strokeLinecap="round" />
//           <path d="M596 920 C590 900 576 896 562 904" fill="none" stroke="#6d28d9" strokeWidth="1.2" opacity="0.3" strokeLinecap="round" />
//           <path d="M601 920 C607 900 620 896 634 904" fill="none" stroke="#6d28d9" strokeWidth="1.2" opacity="0.3" strokeLinecap="round" />
//         </motion.g>

//         {/* All branches */}
//         {BRANCHES.map(b => <GlowBranch key={b.id} branch={b} />)}

//         {/* Trunk tip pulse */}
//         <motion.circle cx="597" cy="455" r="5"
//           fill="none" stroke="#c4b5fd" strokeWidth="1.5"
//           animate={{ r: [5, 15, 5], opacity: [0.7, 0, 0.7] }}
//           transition={{ duration: 3, repeat: Infinity, delay: 3.2 }}
//         />

//         {/* Sparkle dots at branch tips */}
//         {[
//           [1018, 302], [972, 288],
//           [162, 345], [216, 325], [300, 325],
//           [505, 148], [682, 148],
//           [520, 72], [670, 72], [597, 65],
//         ].map(([x, y], i) => (
//           <motion.circle key={i} cx={x} cy={y} r="2.5"
//             fill="#ddd6fe"
//             animate={{ opacity: [0, 1, 0], scale: [0.5, 1.4, 0.5] }}
//             transition={{ duration: 2.2, repeat: Infinity, delay: 2.8 + i * 0.25 }}
//           />
//         ))}
//       </svg>
//     </div>
//   )
// }

// export default Tree

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useMediaQuery } from '../../hooks/useMediaQuery'

gsap.registerPlugin(ScrollTrigger)

const BRANCHES = [
  {
    id: 'trunk',
    d: 'M 600 920 C 600 870 598 800 596 728 C 594 655 593 600 594 550 C 595 510 596 480 597 455',
    width: 5.5, color: '#7c3aed', glowWidth: 20, delay: 0.3, trigger: null, duration: 2.6,
  },
  { id: 'ab1', d: 'M 597 500 C 642 476 710 448 778 420 C 835 396 888 380 932 368', width: 2.8, color: '#8b5cf6', glowWidth: 10, delay: 0, trigger: '#about', duration: 1.9 },
  { id: 'ab2', d: 'M 932 368 C 964 348 994 325 1015 298', width: 1.8, color: '#9d71fb', glowWidth: 7, delay: 0.5, trigger: '#about', duration: 1.3 },
  { id: 'ab3', d: 'M 932 368 C 950 344 962 315 965 285', width: 1.6, color: '#a78bfa', glowWidth: 6, delay: 0.6, trigger: '#about', duration: 1.2 },
  { id: 'sk1', d: 'M 597 535 C 555 512 494 486 424 460 C 363 437 305 420 255 410', width: 2.8, color: '#8b5cf6', glowWidth: 10, delay: 0, trigger: '#skills', duration: 1.9 },
  { id: 'sk2', d: 'M 255 410 C 218 390 185 368 156 342', width: 1.8, color: '#9d71fb', glowWidth: 7, delay: 0.4, trigger: '#skills', duration: 1.3 },
  { id: 'sk3', d: 'M 255 410 C 234 384 218 353 212 322', width: 1.6, color: '#a78bfa', glowWidth: 6, delay: 0.5, trigger: '#skills', duration: 1.2 },
  { id: 'sk4', d: 'M 255 410 C 270 382 288 352 298 322', width: 1.6, color: '#b39dfa', glowWidth: 6, delay: 0.6, trigger: '#skills', duration: 1.2 },
  { id: 'pr1', d: 'M 597 455 C 597 415 597 370 597 325 C 597 288 597 255 597 220', width: 2.6, color: '#8b5cf6', glowWidth: 10, delay: 0, trigger: '#projects', duration: 1.8 },
  { id: 'pr2', d: 'M 597 220 C 565 196 533 172 502 147', width: 1.8, color: '#9d71fb', glowWidth: 7, delay: 0.5, trigger: '#projects', duration: 1.2 },
  { id: 'pr3', d: 'M 597 220 C 628 196 658 172 684 147', width: 1.8, color: '#9d71fb', glowWidth: 7, delay: 0.5, trigger: '#projects', duration: 1.2 },
  { id: 'pr4', d: 'M 597 220 C 597 193 597 165 597 138', width: 1.4, color: '#b39dfa', glowWidth: 5, delay: 0.7, trigger: '#projects', duration: 1.1 },
  { id: 'ct1', d: 'M 597 138 C 572 115 546 93 520 70', width: 1.1, color: '#c4b5fd', glowWidth: 4, delay: 0.2, trigger: '#contact', duration: 1.0 },
  { id: 'ct2', d: 'M 597 138 C 622 115 648 93 672 70', width: 1.1, color: '#c4b5fd', glowWidth: 4, delay: 0.3, trigger: '#contact', duration: 1.0 },
  { id: 'ct3', d: 'M 597 138 C 597 114 597 90 597 64', width: 1, color: '#ddd6fe', glowWidth: 3, delay: 0.4, trigger: '#contact', duration: 0.9 },
]

function GlowBranch({ branch, opacity }) {
  const pathRef = useRef(null)
  const glowRef = useRef(null)
  const animatedRef = useRef(false)

  useEffect(() => {
    const el = pathRef.current
    const gl = glowRef.current
    if (!el) return

    const length = el.getTotalLength()
    gsap.set([el, gl], { strokeDasharray: length, strokeDashoffset: length })

    const config = {
      strokeDashoffset: 0,
      duration: branch.duration,
      delay: branch.delay,
      ease: 'power1.inOut',
    }

    if (branch.trigger) {
      config.scrollTrigger = {
        trigger: branch.trigger,
        start: 'top 80%',
        toggleActions: 'play none none none',
        onEnter: () => { animatedRef.current = true },
      }
    }

    gsap.to([el, gl], config)
  }, [])

  return (
    <g style={{ opacity }}>
      <path
        ref={glowRef}
        d={branch.d}
        fill="none"
        stroke={branch.color}
        strokeWidth={branch.glowWidth}
        strokeLinecap="round"
        opacity={0.07}
        filter="url(#treeGlow)"
      />
      <path
        ref={pathRef}
        d={branch.d}
        fill="none"
        stroke={branch.color}
        strokeWidth={branch.width}
        strokeLinecap="round"
        opacity={0.7}
        filter="url(#treeGlow)"
      />
    </g>
  )
}

function Tree() {
  const isMobile = useMediaQuery('(max-width: 767px)')
  const [treeOpacity, setTreeOpacity] = useState(1)

  useEffect(() => {
    // Fade tree slightly as user scrolls away from landing
    const handleScroll = () => {
      const scrollY = window.scrollY
      const vh = window.innerHeight
      // At top = full opacity, after 30% scroll = faded
      const minOpacity = isMobile ? 0.12 : 0.35
      const maxFade = isMobile ? 0.35 : 0.55
      const fade = Math.max(minOpacity, (isMobile ? 0.25 : 1) - (scrollY / (vh * 0.6)) * maxFade)
      setTreeOpacity(fade)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isMobile])

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0,
      width: '100%', height: '100vh',
      pointerEvents: 'none',
      zIndex: 0,
      transition: 'opacity 0.4s ease',
      opacity: treeOpacity,
    }}>
      <svg
        width="100%" height="100%"
        viewBox="0 0 1200 920"
        preserveAspectRatio="xMidYMax meet"
      >
        <defs>
          <filter id="treeGlow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="4.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="groundGlow" cx="50%" cy="100%" r="30%">
            <stop offset="0%" stopColor="#6d28d9" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#06000e" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ground glow */}
        <ellipse cx="600" cy="920" rx="240" ry="50" fill="url(#groundGlow)" />

        {/* Roots */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 2.5, delay: 0.2 }}>
          <path d="M582 920 C558 904 532 908 508 915" fill="none" stroke="#5b21b6" strokeWidth="2" opacity="0.45" strokeLinecap="round" />
          <path d="M574 920 C555 910 540 913 522 919" fill="none" stroke="#4c1d95" strokeWidth="1.5" opacity="0.3" strokeLinecap="round" />
          <path d="M614 920 C638 904 664 908 688 915" fill="none" stroke="#5b21b6" strokeWidth="2" opacity="0.45" strokeLinecap="round" />
          <path d="M620 920 C640 910 656 914 674 919" fill="none" stroke="#4c1d95" strokeWidth="1.5" opacity="0.3" strokeLinecap="round" />
          <path d="M596 920 C590 900 576 896 562 904" fill="none" stroke="#6d28d9" strokeWidth="1.2" opacity="0.25" strokeLinecap="round" />
          <path d="M601 920 C607 900 620 896 634 904" fill="none" stroke="#6d28d9" strokeWidth="1.2" opacity="0.25" strokeLinecap="round" />
        </motion.g>

        {/* All branches */}
        {BRANCHES.map(b => <GlowBranch key={b.id} branch={b} opacity={1} />)}

        {/* Trunk tip pulse */}
        <motion.circle cx="597" cy="455" r="5"
          fill="none" stroke="#c4b5fd" strokeWidth="1.5"
          animate={{ r: [5, 15, 5], opacity: [0.7, 0, 0.7] }}
          transition={{ duration: 3, repeat: Infinity, delay: 3 }}
        />

        {/* Sparkle tips */}
        {[
          [1015, 298], [965, 285],
          [156, 342], [212, 322], [298, 322],
          [502, 147], [684, 147],
          [520, 70], [672, 70], [597, 64],
        ].map(([x, y], i) => (
          <motion.circle key={i} cx={x} cy={y} r="2.2"
            fill="#ddd6fe"
            animate={{ opacity: [0, 0.9, 0], scale: [0.5, 1.4, 0.5] }}
            transition={{ duration: 2.2, repeat: Infinity, delay: 3 + i * 0.28 }}
          />
        ))}
      </svg>
    </div>
  )
}

export default Tree