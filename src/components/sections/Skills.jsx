// // // import { motion } from 'framer-motion'

// // // const SKILLS = [
// // //   { name: 'HTML', level: 90, color: '#e97c4a', desc: 'Structure & Semantics' },
// // //   { name: 'CSS', level: 85, color: '#a78bfa', desc: 'Design & Animation' },
// // //   { name: 'JavaScript', level: 80, color: '#fbbf24', desc: 'Logic & Interaction' },
// // //   { name: 'React.js', level: 75, color: '#c4b5fd', desc: 'Components & State' },
// // //   { name: 'Tailwind CSS', level: 82, color: '#38bdf8', desc: 'Utility-first Styling' },
// // // ]

// // // function Skills() {
// // //   return (
// // //     <div style={{
// // //       height: '100vh',
// // //       width: '100%',
// // //       display: 'grid',
// // //       gridTemplateColumns: '1fr 1fr',
// // //       position: 'relative',
// // //       overflow: 'hidden',
// // //     }}>
// // //       {/* BG glow */}
// // //       <motion.div
// // //         initial={{ opacity: 0 }}
// // //         whileInView={{ opacity: 1 }}
// // //         transition={{ duration: 1, delay: 1.6 }}
// // //         viewport={{ once: true }}
// // //         style={{
// // //           position: 'absolute', inset: 0,
// // //           background: 'radial-gradient(ellipse at 30% 50%, rgba(124,58,237,0.12) 0%, transparent 65%)',
// // //           pointerEvents: 'none',
// // //         }}
// // //       />

// // //       {/* LEFT — skill bars */}
// // //       <motion.div
// // //         initial={{ opacity: 0, x: -60 }}
// // //         whileInView={{ opacity: 1, x: 0 }}
// // //         transition={{ duration: 1, delay: 1.8 }}
// // //         viewport={{ once: true }}
// // //         style={{
// // //           display: 'flex',
// // //           flexDirection: 'column',
// // //           justifyContent: 'center',
// // //           padding: '60px 4% 60px 8%',
// // //         }}
// // //       >
// // //         <p style={{
// // //           fontFamily: 'Space Mono, monospace',
// // //           fontSize: '0.68rem',
// // //           color: '#7c3aed',
// // //           letterSpacing: '3px',
// // //           textTransform: 'uppercase',
// // //           marginBottom: '14px',
// // //         }}>My Skills</p>

// // //         <h2 style={{
// // //           fontFamily: 'Playfair Display, serif',
// // //           fontSize: 'clamp(2rem, 3.5vw, 3.2rem)',
// // //           color: '#ede9fe',
// // //           lineHeight: 1.2,
// // //           marginBottom: '40px',
// // //         }}>
// // //           The <em style={{ color: '#c4b5fd' }}>branches</em><br />
// // //           I've grown
// // //         </h2>

// // //         <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
// // //           {SKILLS.map((skill, i) => (
// // //             <motion.div
// // //               key={skill.name}
// // //               initial={{ opacity: 0, x: -24 }}
// // //               whileInView={{ opacity: 1, x: 0 }}
// // //               transition={{ duration: 0.5, delay: 2.1 + i * 0.15 }}
// // //               viewport={{ once: true }}
// // //             >
// // //               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '8px' }}>
// // //                 <div>
// // //                   <span style={{
// // //                     fontFamily: 'Space Mono, monospace',
// // //                     fontSize: '0.82rem',
// // //                     color: skill.color,
// // //                     display: 'block',
// // //                   }}>{skill.name}</span>
// // //                   <span style={{
// // //                     fontFamily: 'Playfair Display, serif',
// // //                     fontStyle: 'italic',
// // //                     fontSize: '0.75rem',
// // //                     color: 'rgba(196,181,253,0.45)',
// // //                   }}>{skill.desc}</span>
// // //                 </div>
// // //                 <span style={{
// // //                   fontFamily: 'Space Mono, monospace',
// // //                   fontSize: '0.72rem',
// // //                   color: 'rgba(196,181,253,0.4)',
// // //                 }}>{skill.level}%</span>
// // //               </div>
// // //               <div style={{
// // //                 height: '3px',
// // //                 background: 'rgba(139,92,246,0.12)',
// // //                 borderRadius: '2px',
// // //                 overflow: 'hidden',
// // //               }}>
// // //                 <motion.div
// // //                   initial={{ width: 0 }}
// // //                   whileInView={{ width: `${skill.level}%` }}
// // //                   transition={{ duration: 1.4, delay: 2.3 + i * 0.15, ease: 'easeOut' }}
// // //                   viewport={{ once: true }}
// // //                   style={{
// // //                     height: '100%',
// // //                     background: `linear-gradient(90deg, ${skill.color}88, ${skill.color})`,
// // //                     borderRadius: '2px',
// // //                     boxShadow: `0 0 10px ${skill.color}80`,
// // //                   }}
// // //                 />
// // //               </div>
// // //             </motion.div>
// // //           ))}
// // //         </div>
// // //       </motion.div>

// // //       {/* RIGHT — big decorative side */}
// // //       <motion.div
// // //         initial={{ opacity: 0, x: 60 }}
// // //         whileInView={{ opacity: 1, x: 0 }}
// // //         transition={{ duration: 1, delay: 1.8 }}
// // //         viewport={{ once: true }}
// // //         style={{
// // //           display: 'flex',
// // //           alignItems: 'center',
// // //           justifyContent: 'center',
// // //           padding: '60px',
// // //           position: 'relative',
// // //         }}
// // //       >
// // //         {/* Giant decorative background text */}
// // //         <div style={{
// // //           position: 'absolute',
// // //           fontSize: '22vw',
// // //           fontFamily: 'Space Mono, monospace',
// // //           fontWeight: 700,
// // //           color: 'rgba(124,58,237,0.04)',
// // //           userSelect: 'none',
// // //           lineHeight: 1,
// // //         }}>{'{}'}</div>

// // //         {/* Skill orbit cards */}
// // //         <div style={{
// // //           position: 'relative',
// // //           zIndex: 1,
// // //           display: 'grid',
// // //           gridTemplateColumns: '1fr 1fr',
// // //           gap: '14px',
// // //         }}>
// // //           {SKILLS.map((skill, i) => (
// // //             <motion.div
// // //               key={skill.name}
// // //               initial={{ opacity: 0, scale: 0.7 }}
// // //               whileInView={{ opacity: 1, scale: 1 }}
// // //               transition={{ duration: 0.5, delay: 2.2 + i * 0.15 }}
// // //               viewport={{ once: true }}
// // //               whileHover={{ scale: 1.05 }}
// // //               style={{
// // //                 background: 'rgba(30,0,53,0.6)',
// // //                 border: `1px solid ${skill.color}30`,
// // //                 borderRadius: '12px',
// // //                 padding: '18px',
// // //                 backdropFilter: 'blur(12px)',
// // //                 textAlign: 'center',
// // //                 cursor: 'default',
// // //               }}
// // //             >
// // //               <div style={{
// // //                 width: '10px', height: '10px',
// // //                 borderRadius: '50%',
// // //                 background: skill.color,
// // //                 boxShadow: `0 0 14px ${skill.color}`,
// // //                 margin: '0 auto 10px',
// // //               }} />
// // //               <p style={{
// // //                 fontFamily: 'Space Mono, monospace',
// // //                 fontSize: '0.78rem',
// // //                 color: skill.color,
// // //                 margin: 0,
// // //               }}>{skill.name}</p>
// // //             </motion.div>
// // //           ))}
// // //         </div>
// // //       </motion.div>
// // //     </div>
// // //   )
// // // }

// // // export default Skills

// // // import { motion } from 'framer-motion'

// // // const SKILLS = [
// // //   { name: 'HTML', color: '#e97c4a', detail: 'Structure & Semantics', level: 90, icon: '</>' },
// // //   { name: 'CSS', color: '#a78bfa', detail: 'Design & Animation', level: 85, icon: '~' },
// // //   { name: 'JavaScript', color: '#fbbf24', detail: 'Logic & Interaction', level: 80, icon: 'JS' },
// // //   { name: 'React', color: '#61dafb', detail: 'Components & State', level: 75, icon: '⚛' },
// // //   { name: 'Tailwind', color: '#38bdf8', detail: 'Utility Styling', level: 82, icon: '✦' },
// // // ]

// // // // Leaf positions arranged like branches
// // // const POSITIONS = [
// // //   { x: '-42%', y: '-30%' },
// // //   { x: '38%', y: '-38%' },
// // //   { x: '-50%', y: '10%' },
// // //   { x: '46%', y: '8%' },
// // //   { x: '-5%', y: '-52%' },
// // // ]

// // // function SkillLeaf({ skill, position, index }) {
// // //   return (
// // //     <motion.div
// // //       initial={{ opacity: 0, y: -60, rotate: -15, scale: 0.5 }}
// // //       whileInView={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
// // //       transition={{
// // //         duration: 0.9,
// // //         delay: 1.2 + index * 0.22,
// // //         ease: [0.34, 1.56, 0.64, 1],
// // //       }}
// // //       viewport={{ once: true }}
// // //       whileHover={{ scale: 1.08, y: -6 }}
// // //       style={{
// // //         position: 'absolute',
// // //         left: '50%', top: '50%',
// // //         transform: `translate(calc(-50% + ${position.x}), calc(-50% + ${position.y}))`,
// // //         cursor: 'pointer',
// // //       }}
// // //     >
// // //       {/* Leaf shape */}
// // //       <div style={{
// // //         width: '130px',
// // //         background: 'rgba(12,0,24,0.85)',
// // //         border: `1.5px solid ${skill.color}55`,
// // //         borderRadius: '60% 5% 60% 5%',
// // //         padding: '22px 18px 18px',
// // //         backdropFilter: 'blur(16px)',
// // //         boxShadow: `0 0 28px ${skill.color}25, inset 0 0 20px rgba(0,0,0,0.3)`,
// // //         position: 'relative',
// // //         overflow: 'hidden',
// // //       }}>
// // //         {/* Vein line */}
// // //         <div style={{
// // //           position: 'absolute',
// // //           left: '50%', top: '8px', bottom: '8px',
// // //           width: '1px',
// // //           background: `linear-gradient(180deg, ${skill.color}50, transparent)`,
// // //           transform: 'translateX(-50%)',
// // //         }} />
// // //         {/* Glow bg */}
// // //         <div style={{
// // //           position: 'absolute', inset: 0,
// // //           background: `radial-gradient(ellipse at 50% 30%, ${skill.color}18, transparent 70%)`,
// // //         }} />

// // //         <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
// // //           <div style={{
// // //             fontFamily: 'Space Mono, monospace',
// // //             fontSize: '1.1rem',
// // //             color: skill.color,
// // //             marginBottom: '8px',
// // //             filter: `drop-shadow(0 0 6px ${skill.color})`,
// // //           }}>{skill.icon}</div>

// // //           <p style={{
// // //             fontFamily: 'Space Mono, monospace',
// // //             fontSize: '0.72rem',
// // //             color: skill.color,
// // //             fontWeight: 700,
// // //             margin: '0 0 4px',
// // //           }}>{skill.name}</p>

// // //           <p style={{
// // //             fontFamily: 'Playfair Display, serif',
// // //             fontStyle: 'italic',
// // //             fontSize: '0.62rem',
// // //             color: 'rgba(196,181,253,0.55)',
// // //             margin: '0 0 10px',
// // //             lineHeight: 1.4,
// // //           }}>{skill.detail}</p>

// // //           {/* Progress bar */}
// // //           <div style={{
// // //             height: '2px',
// // //             background: 'rgba(255,255,255,0.08)',
// // //             borderRadius: '1px', overflow: 'hidden',
// // //           }}>
// // //             <motion.div
// // //               initial={{ width: 0 }}
// // //               whileInView={{ width: `${skill.level}%` }}
// // //               transition={{ duration: 1.2, delay: 1.8 + index * 0.2 }}
// // //               viewport={{ once: true }}
// // //               style={{
// // //                 height: '100%',
// // //                 background: skill.color,
// // //                 boxShadow: `0 0 8px ${skill.color}`,
// // //               }}
// // //             />
// // //           </div>
// // //           <p style={{
// // //             fontFamily: 'Space Mono, monospace',
// // //             fontSize: '0.55rem',
// // //             color: `${skill.color}80`,
// // //             margin: '4px 0 0',
// // //             textAlign: 'right',
// // //           }}>{skill.level}%</p>
// // //         </div>
// // //       </div>

// // //       {/* Stem connecting leaf to center */}
// // //       <motion.div
// // //         initial={{ scaleY: 0 }}
// // //         whileInView={{ scaleY: 1 }}
// // //         transition={{ duration: 0.5, delay: 1 + index * 0.22 }}
// // //         viewport={{ once: true }}
// // //         style={{
// // //           position: 'absolute',
// // //           bottom: '-24px', left: '50%',
// // //           width: '1px', height: '24px',
// // //           background: `linear-gradient(180deg, ${skill.color}60, transparent)`,
// // //           transform: 'translateX(-50%)',
// // //           transformOrigin: 'top',
// // //         }}
// // //       />
// // //     </motion.div>
// // //   )
// // // }

// // // function Skills() {
// // //   return (
// // //     <div style={{
// // //       minHeight: '100vh',
// // //       width: '100%',
// // //       display: 'flex',
// // //       flexDirection: 'column',
// // //       alignItems: 'center',
// // //       justifyContent: 'center',
// // //       position: 'relative',
// // //       overflow: 'hidden',
// // //       padding: '60px 6%',
// // //     }}>
// // //       {/* BG glow */}
// // //       <div style={{
// // //         position: 'absolute', inset: 0,
// // //         background: 'radial-gradient(ellipse at 50% 50%, rgba(124,58,237,0.1) 0%, transparent 65%)',
// // //         pointerEvents: 'none',
// // //       }} />

// // //       {/* Header */}
// // //       <motion.div
// // //         initial={{ opacity: 0, y: 20 }}
// // //         whileInView={{ opacity: 1, y: 0 }}
// // //         transition={{ duration: 0.8, delay: 0.4 }}
// // //         viewport={{ once: true }}
// // //         style={{ textAlign: 'center', marginBottom: '20px', position: 'relative', zIndex: 1 }}
// // //       >
// // //         <p style={{
// // //           fontFamily: 'Space Mono, monospace', fontSize: '0.65rem',
// // //           color: '#7c3aed', letterSpacing: '3px',
// // //           textTransform: 'uppercase', marginBottom: '10px',
// // //         }}>My Skills</p>
// // //         <h2 style={{
// // //           fontFamily: 'Playfair Display, serif',
// // //           fontSize: 'clamp(1.8rem, 3vw, 3rem)',
// // //           color: '#ede9fe', lineHeight: 1.2,
// // //         }}>
// // //           The <em style={{ color: '#c4b5fd' }}>branches</em> I've grown
// // //         </h2>
// // //       </motion.div>

// // //       {/* Leaves container */}
// // //       <div style={{
// // //         position: 'relative',
// // //         width: '100%', maxWidth: '720px',
// // //         height: '460px',
// // //       }}>
// // //         {/* Center branch node */}
// // //         <motion.div
// // //           initial={{ opacity: 0, scale: 0 }}
// // //           whileInView={{ opacity: 1, scale: 1 }}
// // //           transition={{ duration: 0.6, delay: 0.8 }}
// // //           viewport={{ once: true }}
// // //           style={{
// // //             position: 'absolute',
// // //             left: '50%', top: '50%',
// // //             transform: 'translate(-50%, -50%)',
// // //             width: '16px', height: '16px',
// // //             borderRadius: '50%',
// // //             background: '#8b5cf6',
// // //             boxShadow: '0 0 20px #8b5cf6, 0 0 40px rgba(139,92,246,0.4)',
// // //             zIndex: 2,
// // //           }}
// // //         />

// // //         {/* SVG branch lines from center to each leaf */}
// // //         <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}>
// // //           {POSITIONS.map((pos, i) => {
// // //             const cx = 360, cy = 230
// // //             const lx = cx + parseFloat(pos.x) * 3.6
// // //             const ly = cy + parseFloat(pos.y) * 2.3
// // //             return (
// // //               <motion.line
// // //                 key={i}
// // //                 x1={cx} y1={cy} x2={lx} y2={ly}
// // //                 stroke={SKILLS[i].color}
// // //                 strokeWidth="1"
// // //                 strokeOpacity="0.3"
// // //                 strokeLinecap="round"
// // //                 strokeDasharray="200"
// // //                 initial={{ pathLength: 0 }}
// // //                 whileInView={{ pathLength: 1 }}
// // //                 transition={{ duration: 0.8, delay: 0.9 + i * 0.2 }}
// // //                 viewport={{ once: true }}
// // //               />
// // //             )
// // //           })}
// // //         </svg>

// // //         {/* Skill Leaves */}
// // //         {SKILLS.map((skill, i) => (
// // //           <SkillLeaf
// // //             key={skill.name}
// // //             skill={skill}
// // //             position={POSITIONS[i]}
// // //             index={i}
// // //           />
// // //         ))}
// // //       </div>
// // //     </div>
// // //   )
// // // }

// // // export default Skills

// // import { motion } from 'framer-motion'

// // const SKILLS = [
// //   {
// //     name: 'HTML',
// //     icon: '</>',
// //     color: '#e97c4a',
// //     detail: 'Structure & Semantics',
// //     level: 90,
// //     // Position: top left
// //     style: { top: '8%', left: '6%' },
// //     rotate: '-12deg',
// //   },
// //   {
// //     name: 'CSS',
// //     icon: '{}',
// //     color: '#a78bfa',
// //     detail: 'Design & Animation',
// //     level: 85,
// //     // Position: top right
// //     style: { top: '5%', right: '8%' },
// //     rotate: '10deg',
// //   },
// //   {
// //     name: 'JavaScript',
// //     icon: 'JS',
// //     color: '#fbbf24',
// //     detail: 'Logic & Interaction',
// //     level: 80,
// //     // Position: middle left
// //     style: { top: '38%', left: '4%' },
// //     rotate: '-8deg',
// //   },
// //   {
// //     name: 'React',
// //     icon: '⚛',
// //     color: '#61dafb',
// //     detail: 'Components & State',
// //     level: 75,
// //     // Position: middle right
// //     style: { top: '36%', right: '5%' },
// //     rotate: '8deg',
// //   },
// //   {
// //     name: 'Tailwind',
// //     icon: '✦',
// //     color: '#38bdf8',
// //     detail: 'Utility-first Styling',
// //     level: 82,
// //     // Position: bottom center
// //     style: { bottom: '12%', left: '50%', transform: 'translateX(-50%)' },
// //     rotate: '0deg',
// //   },
// // ]

// // function SkillLeaf({ skill, index }) {
// //   return (
// //     <motion.div
// //       initial={{ opacity: 0, y: -50, rotate: -20, scale: 0.4 }}
// //       whileInView={{ opacity: 1, y: 0, rotate: skill.rotate, scale: 1 }}
// //       transition={{
// //         duration: 1.1,
// //         delay: 0.8 + index * 0.25,
// //         ease: [0.34, 1.56, 0.64, 1],
// //       }}
// //       viewport={{ once: true }}
// //       whileHover={{
// //         scale: 1.1,
// //         rotate: '0deg',
// //         y: -10,
// //         transition: { duration: 0.25 },
// //       }}
// //       style={{
// //         position: 'absolute',
// //         ...skill.style,
// //         cursor: 'pointer',
// //         zIndex: 2,
// //       }}
// //     >
// //       {/* Leaf card */}
// //       <div style={{
// //         width: '148px',
// //         background: 'rgba(8,0,18,0.88)',
// //         border: `1.5px solid ${skill.color}50`,
// //         borderRadius: '55% 8% 55% 8%',
// //         padding: '26px 20px 22px',
// //         backdropFilter: 'blur(20px)',
// //         boxShadow: `0 0 32px ${skill.color}30, 0 8px 32px rgba(0,0,0,0.5), inset 0 0 20px rgba(0,0,0,0.3)`,
// //         position: 'relative',
// //         overflow: 'hidden',
// //       }}>
// //         {/* Leaf center vein */}
// //         <div style={{
// //           position: 'absolute',
// //           left: '50%', top: '10%', bottom: '10%',
// //           width: '1px',
// //           background: `linear-gradient(180deg, transparent, ${skill.color}45, transparent)`,
// //           transform: 'translateX(-50%)',
// //         }} />
// //         {/* Side veins */}
// //         <div style={{
// //           position: 'absolute',
// //           left: '20%', top: '35%',
// //           width: '28%', height: '1px',
// //           background: `${skill.color}25`,
// //           transform: 'rotate(25deg)',
// //         }} />
// //         <div style={{
// //           position: 'absolute',
// //           right: '20%', top: '35%',
// //           width: '28%', height: '1px',
// //           background: `${skill.color}25`,
// //           transform: 'rotate(-25deg)',
// //         }} />
// //         {/* Inner glow */}
// //         <div style={{
// //           position: 'absolute', inset: 0,
// //           background: `radial-gradient(ellipse at 50% 30%, ${skill.color}20, transparent 65%)`,
// //           borderRadius: 'inherit',
// //         }} />

// //         {/* Content */}
// //         <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
// //           {/* Icon */}
// //           <div style={{
// //             fontFamily: 'Space Mono, monospace',
// //             fontSize: '1.3rem',
// //             color: skill.color,
// //             marginBottom: '10px',
// //             filter: `drop-shadow(0 0 8px ${skill.color})`,
// //             height: '28px',
// //             display: 'flex',
// //             alignItems: 'center',
// //             justifyContent: 'center',
// //           }}>{skill.icon}</div>

// //           {/* Name */}
// //           <p style={{
// //             fontFamily: 'Space Mono, monospace',
// //             fontSize: '0.8rem',
// //             color: skill.color,
// //             fontWeight: 700,
// //             margin: '0 0 5px',
// //             letterSpacing: '1px',
// //           }}>{skill.name}</p>

// //           {/* Detail */}
// //           <p style={{
// //             fontFamily: 'Playfair Display, serif',
// //             fontStyle: 'italic',
// //             fontSize: '0.63rem',
// //             color: 'rgba(196,181,253,0.6)',
// //             margin: '0 0 12px',
// //             lineHeight: 1.4,
// //           }}>{skill.detail}</p>

// //           {/* Progress bar */}
// //           <div style={{
// //             height: '2px',
// //             background: 'rgba(255,255,255,0.08)',
// //             borderRadius: '1px',
// //             overflow: 'hidden',
// //             marginBottom: '4px',
// //           }}>
// //             <motion.div
// //               initial={{ width: 0 }}
// //               whileInView={{ width: `${skill.level}%` }}
// //               transition={{ duration: 1.4, delay: 1.2 + index * 0.25, ease: 'easeOut' }}
// //               viewport={{ once: true }}
// //               style={{
// //                 height: '100%',
// //                 background: `linear-gradient(90deg, ${skill.color}80, ${skill.color})`,
// //                 boxShadow: `0 0 8px ${skill.color}`,
// //               }}
// //             />
// //           </div>

// //           {/* Level */}
// //           <p style={{
// //             fontFamily: 'Space Mono, monospace',
// //             fontSize: '0.58rem',
// //             color: `${skill.color}90`,
// //             margin: 0,
// //             textAlign: 'right',
// //           }}>{skill.level}%</p>
// //         </div>
// //       </div>

// //       {/* Stem */}
// //       <motion.div
// //         initial={{ scaleY: 0 }}
// //         whileInView={{ scaleY: 1 }}
// //         transition={{ duration: 0.5, delay: 0.6 + index * 0.2 }}
// //         viewport={{ once: true }}
// //         style={{
// //           width: '1.5px',
// //           height: '28px',
// //           background: `linear-gradient(180deg, ${skill.color}60, transparent)`,
// //           margin: '0 auto',
// //           transformOrigin: 'top',
// //         }}
// //       />
// //     </motion.div>
// //   )
// // }

// // function Skills() {
// //   return (
// //     <div style={{
// //       minHeight: '100vh',
// //       width: '100%',
// //       position: 'relative',
// //       overflow: 'hidden',
// //     }}>
// //       {/* Background glow */}
// //       <div style={{
// //         position: 'absolute', inset: 0,
// //         background: 'radial-gradient(ellipse at 50% 50%, rgba(124,58,237,0.08) 0%, transparent 70%)',
// //         pointerEvents: 'none',
// //       }} />

// //       {/* Center heading */}
// //       <motion.div
// //         initial={{ opacity: 0, y: 20 }}
// //         whileInView={{ opacity: 1, y: 0 }}
// //         transition={{ duration: 0.8, delay: 0.3 }}
// //         viewport={{ once: true }}
// //         style={{
// //           position: 'absolute',
// //           top: '50%', left: '50%',
// //           transform: 'translate(-50%, -50%)',
// //           textAlign: 'center',
// //           zIndex: 1,
// //           pointerEvents: 'none',
// //         }}
// //       >
// //         {/* Branch node glow */}
// //         <motion.div
// //           initial={{ opacity: 0, scale: 0 }}
// //           whileInView={{ opacity: 1, scale: 1 }}
// //           transition={{ duration: 0.7, delay: 0.5 }}
// //           viewport={{ once: true }}
// //           style={{
// //             width: '18px', height: '18px',
// //             borderRadius: '50%',
// //             background: '#8b5cf6',
// //             boxShadow: '0 0 24px #8b5cf6, 0 0 50px rgba(139,92,246,0.4)',
// //             margin: '0 auto 20px',
// //           }}
// //         />

// //         {/* SVG lines radiating outward */}
// //         <svg style={{
// //           position: 'absolute',
// //           top: '50%', left: '50%',
// //           transform: 'translate(-50%, -50%)',
// //           width: '700px', height: '500px',
// //           overflow: 'visible',
// //           pointerEvents: 'none',
// //         }}>
// //           {[
// //             { x2: -280, y2: -180 }, // top left (HTML)
// //             { x2: 285, y2: -200 },  // top right (CSS)
// //             { x2: -300, y2: 50 },   // mid left (JS)
// //             { x2: 295, y2: 40 },    // mid right (React)
// //             { x2: 0, y2: 240 },     // bottom (Tailwind)
// //           ].map((line, i) => (
// //             <motion.line
// //               key={i}
// //               x1={0} y1={0}
// //               x2={line.x2} y2={line.y2}
// //               stroke={SKILLS[i].color}
// //               strokeWidth="1"
// //               strokeOpacity="0.25"
// //               strokeLinecap="round"
// //               strokeDasharray="400"
// //               strokeDashoffset="400"
// //               initial={{ strokeDashoffset: 400 }}
// //               whileInView={{ strokeDashoffset: 0 }}
// //               transition={{ duration: 1, delay: 0.6 + i * 0.2 }}
// //               viewport={{ once: true }}
// //             />
// //           ))}
// //         </svg>

// //         <p style={{
// //           fontFamily: 'Space Mono, monospace',
// //           fontSize: '0.65rem',
// //           color: '#7c3aed',
// //           letterSpacing: '3px',
// //           textTransform: 'uppercase',
// //           marginBottom: '10px',
// //         }}>My Skills</p>

// //         <h2 style={{
// //           fontFamily: 'Playfair Display, serif',
// //           fontSize: 'clamp(1.8rem, 2.8vw, 2.8rem)',
// //           color: '#ede9fe',
// //           lineHeight: 1.25,
// //           textShadow: '0 0 40px rgba(139,92,246,0.3)',
// //         }}>
// //           The <em style={{ color: '#c4b5fd' }}>branches</em><br />
// //           I've grown
// //         </h2>
// //       </motion.div>

// //       {/* Skill leaves scattered across the page */}
// //       {SKILLS.map((skill, i) => (
// //         <SkillLeaf key={skill.name} skill={skill} index={i} />
// //       ))}
// //     </div>
// //   )
// // }

// // export default Skills

// import { motion } from 'framer-motion'

// const SKILLS = [
//   { name: 'HTML',       icon: '</>',  color: '#e97c4a', detail: 'Structure & Semantics', level: 90, angle: -60  },
//   { name: 'JavaScript', icon: 'JS',   color: '#fbbf24', detail: 'Logic & Interaction',   level: 80, angle: -140 },
//   { name: 'React',      icon: '⚛',   color: '#61dafb', detail: 'Components & State',     level: 75, angle: 160  },
//   { name: 'CSS',        icon: '{ }',  color: '#a78bfa', detail: 'Design & Animation',    level: 85, angle: 20   },
//   { name: 'Tailwind',   icon: '✦',   color: '#38bdf8', detail: 'Utility Styling',        level: 82, angle: 100  },
// ]

// // Convert angle to x,y tip of leaf (distance from center)
// const LEAF_LENGTH = 210
// const LEAF_WIDTH  = 80

// function toRad(deg) { return (deg * Math.PI) / 180 }

// function getLeafTransform(angle) {
//   return `rotate(${angle}deg)`
// }

// function SkillLeaf({ skill, index }) {
//   const rad = toRad(skill.angle)
//   // Center of the whole component is 50vw, 50vh
//   // Each leaf is positioned at an offset from center
//   const dist = 135
//   const cx = Math.cos(rad) * dist
//   const cy = Math.sin(rad) * dist

//   return (
//     <motion.div
//       initial={{ opacity: 0, scale: 0.2, x: 0, y: 0 }}
//       whileInView={{
//         opacity: 1,
//         scale: 1,
//         x: cx,
//         y: cy,
//       }}
//       transition={{
//         duration: 1.1,
//         delay: 0.5 + index * 0.18,
//         ease: [0.34, 1.4, 0.64, 1],
//       }}
//       viewport={{ once: true }}
//       whileHover={{ scale: 1.08, transition: { duration: 0.2 } }}
//       style={{
//         position: 'absolute',
//         top: '50%',
//         left: '50%',
//         marginLeft: '-74px',
//         marginTop: `-${LEAF_LENGTH / 2}px`,
//         cursor: 'pointer',
//         transformOrigin: `74px ${LEAF_LENGTH / 2}px`,
//         transform: getLeafTransform(skill.angle + 90),
//         zIndex: 2,
//       }}
//     >
//       {/* SVG Leaf shape */}
//       <svg
//         width={LEAF_WIDTH * 1.9}
//         height={LEAF_LENGTH}
//         viewBox={`0 0 ${LEAF_WIDTH * 1.9} ${LEAF_LENGTH}`}
//         style={{ overflow: 'visible' }}
//       >
//         <defs>
//           <filter id={`lg-${skill.name}`} x="-40%" y="-20%" width="180%" height="140%">
//             <feGaussianBlur stdDeviation="6" result="blur" />
//             <feMerge>
//               <feMergeNode in="blur" />
//               <feMergeNode in="SourceGraphic" />
//             </feMerge>
//           </filter>
//           <clipPath id={`clip-${skill.name}`}>
//             <path d={`
//               M ${LEAF_WIDTH * 0.95} 0
//               C ${LEAF_WIDTH * 1.7} ${LEAF_LENGTH * 0.25},
//                 ${LEAF_WIDTH * 1.85} ${LEAF_LENGTH * 0.55},
//                 ${LEAF_WIDTH * 0.95} ${LEAF_LENGTH}
//               C ${LEAF_WIDTH * 0.05} ${LEAF_LENGTH * 0.55},
//                 ${LEAF_WIDTH * 0.2} ${LEAF_LENGTH * 0.25},
//                 ${LEAF_WIDTH * 0.95} 0 Z
//             `} />
//           </clipPath>
//         </defs>

//         {/* Outer glow */}
//         <path
//           d={`
//             M ${LEAF_WIDTH * 0.95} 0
//             C ${LEAF_WIDTH * 1.7} ${LEAF_LENGTH * 0.25},
//               ${LEAF_WIDTH * 1.85} ${LEAF_LENGTH * 0.55},
//               ${LEAF_WIDTH * 0.95} ${LEAF_LENGTH}
//             C ${LEAF_WIDTH * 0.05} ${LEAF_LENGTH * 0.55},
//               ${LEAF_WIDTH * 0.2} ${LEAF_LENGTH * 0.25},
//               ${LEAF_WIDTH * 0.95} 0 Z
//           `}
//           fill={`${skill.color}14`}
//           stroke={`${skill.color}60`}
//           strokeWidth="1.5"
//           filter={`url(#lg-${skill.name})`}
//         />

//         {/* Main leaf fill */}
//         <path
//           d={`
//             M ${LEAF_WIDTH * 0.95} 0
//             C ${LEAF_WIDTH * 1.7} ${LEAF_LENGTH * 0.25},
//               ${LEAF_WIDTH * 1.85} ${LEAF_LENGTH * 0.55},
//               ${LEAF_WIDTH * 0.95} ${LEAF_LENGTH}
//             C ${LEAF_WIDTH * 0.05} ${LEAF_LENGTH * 0.55},
//               ${LEAF_WIDTH * 0.2} ${LEAF_LENGTH * 0.25},
//               ${LEAF_WIDTH * 0.95} 0 Z
//           `}
//           fill="rgba(6,0,14,0.88)"
//           stroke={`${skill.color}55`}
//           strokeWidth="1.2"
//         />

//         {/* Center vein */}
//         <line
//           x1={LEAF_WIDTH * 0.95} y1={LEAF_LENGTH * 0.05}
//           x2={LEAF_WIDTH * 0.95} y2={LEAF_LENGTH * 0.88}
//           stroke={`${skill.color}40`}
//           strokeWidth="1"
//           strokeLinecap="round"
//         />

//         {/* Side veins */}
//         {[0.3, 0.48, 0.64].map((t, i) => (
//           <g key={i}>
//             <line
//               x1={LEAF_WIDTH * 0.95}
//               y1={LEAF_LENGTH * t}
//               x2={LEAF_WIDTH * 0.95 + 28 + i * 6}
//               y2={LEAF_LENGTH * (t + 0.1)}
//               stroke={`${skill.color}22`}
//               strokeWidth="0.8"
//               strokeLinecap="round"
//             />
//             <line
//               x1={LEAF_WIDTH * 0.95}
//               y1={LEAF_LENGTH * t}
//               x2={LEAF_WIDTH * 0.95 - 28 - i * 6}
//               y2={LEAF_LENGTH * (t + 0.1)}
//               stroke={`${skill.color}22`}
//               strokeWidth="0.8"
//               strokeLinecap="round"
//             />
//           </g>
//         ))}

//         {/* Inner radial glow */}
//         <ellipse
//           cx={LEAF_WIDTH * 0.95}
//           cy={LEAF_LENGTH * 0.42}
//           rx={LEAF_WIDTH * 0.55}
//           ry={LEAF_LENGTH * 0.3}
//           fill={`${skill.color}12`}
//           clipPath={`url(#clip-${skill.name})`}
//         />
//       </svg>

//       {/* Text overlay — counter-rotate so text is always readable */}
//       <div style={{
//         position: 'absolute',
//         top: 0, left: 0,
//         width: `${LEAF_WIDTH * 1.9}px`,
//         height: `${LEAF_LENGTH}px`,
//         display: 'flex',
//         flexDirection: 'column',
//         alignItems: 'center',
//         justifyContent: 'center',
//         // Counter rotate text so it reads normally
//         transform: `rotate(${-(skill.angle + 90)}deg)`,
//         transformOrigin: `${LEAF_WIDTH * 0.95}px ${LEAF_LENGTH / 2}px`,
//         pointerEvents: 'none',
//       }}>
//         {/* Icon */}
//         <div style={{
//           fontFamily: 'Space Mono, monospace',
//           fontSize: '1.25rem',
//           color: skill.color,
//           marginBottom: '7px',
//           filter: `drop-shadow(0 0 8px ${skill.color})`,
//           lineHeight: 1,
//         }}>{skill.icon}</div>

//         {/* Name */}
//         <p style={{
//           fontFamily: 'Space Mono, monospace',
//           fontSize: '0.8rem',
//           color: skill.color,
//           fontWeight: 700,
//           margin: '0 0 4px',
//           letterSpacing: '1.5px',
//           textShadow: `0 0 12px ${skill.color}`,
//         }}>{skill.name}</p>

//         {/* Detail */}
//         <p style={{
//           fontFamily: 'Playfair Display, serif',
//           fontStyle: 'italic',
//           fontSize: '0.62rem',
//           color: 'rgba(220,200,255,0.7)',
//           margin: '0 0 10px',
//           lineHeight: 1.35,
//           textAlign: 'center',
//           maxWidth: '90px',
//         }}>{skill.detail}</p>

//         {/* Progress bar */}
//         <div style={{
//           width: '70px',
//           height: '2px',
//           background: 'rgba(255,255,255,0.08)',
//           borderRadius: '1px',
//           overflow: 'hidden',
//           marginBottom: '3px',
//         }}>
//           <motion.div
//             initial={{ width: 0 }}
//             whileInView={{ width: `${skill.level}%` }}
//             transition={{ duration: 1.3, delay: 1 + index * 0.2 }}
//             viewport={{ once: true }}
//             style={{
//               height: '100%',
//               background: `linear-gradient(90deg, ${skill.color}70, ${skill.color})`,
//               boxShadow: `0 0 6px ${skill.color}`,
//             }}
//           />
//         </div>
//         <p style={{
//           fontFamily: 'Space Mono, monospace',
//           fontSize: '0.56rem',
//           color: `${skill.color}90`,
//           margin: 0,
//         }}>{skill.level}%</p>
//       </div>
//     </motion.div>
//   )
// }

// function Skills() {
//   return (
//     <div style={{
//       minHeight: '100vh',
//       width: '100%',
//       position: 'relative',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       overflow: 'hidden',
//     }}>
//       {/* BG glow */}
//       <div style={{
//         position: 'absolute', inset: 0,
//         background: 'radial-gradient(ellipse at 50% 50%, rgba(124,58,237,0.1) 0%, transparent 68%)',
//         pointerEvents: 'none',
//       }} />

//       {/* Center node + label */}
//       <div style={{ position: 'relative', width: '100%', height: '100vh' }}>

//         {/* Center glow node */}
//         <motion.div
//           initial={{ opacity: 0, scale: 0 }}
//           whileInView={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.7, delay: 0.3, type: 'spring' }}
//           viewport={{ once: true }}
//           style={{
//             position: 'absolute',
//             top: '50%', left: '50%',
//             transform: 'translate(-50%, -50%)',
//             zIndex: 5,
//           }}
//         >
//           {/* Outer pulse ring */}
//           <motion.div
//             animate={{ scale: [1, 2, 1], opacity: [0.4, 0, 0.4] }}
//             transition={{ duration: 3, repeat: Infinity }}
//             style={{
//               position: 'absolute',
//               top: '50%', left: '50%',
//               width: '20px', height: '20px',
//               borderRadius: '50%',
//               border: '1px solid rgba(139,92,246,0.5)',
//               transform: 'translate(-50%, -50%)',
//             }}
//           />
//           {/* Core dot */}
//           <div style={{
//             width: '14px', height: '14px',
//             borderRadius: '50%',
//             background: '#8b5cf6',
//             boxShadow: '0 0 20px #8b5cf6, 0 0 40px rgba(139,92,246,0.5)',
//           }} />
//         </motion.div>

//         {/* Skill leaves */}
//         {SKILLS.map((skill, i) => (
//           <SkillLeaf key={skill.name} skill={skill} index={i} />
//         ))}

//         {/* Title — bottom left */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, delay: 0.3 }}
//           viewport={{ once: true }}
//           style={{
//             position: 'absolute',
//             bottom: '8%', left: '6%',
//             zIndex: 3,
//           }}
//         >
//           <p style={{
//             fontFamily: 'Space Mono, monospace',
//             fontSize: '0.65rem',
//             color: '#7c3aed',
//             letterSpacing: '3px',
//             textTransform: 'uppercase',
//             marginBottom: '6px',
//           }}>Skills</p>
//           <h2 style={{
//             fontFamily: 'Playfair Display, serif',
//             fontSize: 'clamp(1.4rem, 2.5vw, 2.2rem)',
//             color: '#ede9fe',
//             lineHeight: 1.3,
//             margin: 0,
//           }}>
//             The <em style={{ color: '#c4b5fd' }}>branches</em><br />
//             I've grown
//           </h2>
//         </motion.div>

//       </div>
//     </div>
//   )
// }

// export default Skills


// import { motion } from 'framer-motion'

// const SKILLS = [
//   {
//     name: 'HTML',
//     icon: '</>',
//     color: '#e97c4a',
//     detail: 'Structure & Semantics',
//     level: 90,
//     // top right — points upper-right
//     leafRotate: 35,
//     offsetX: 160,
//     offsetY: -170,
//   },
//   {
//     name: 'JavaScript',
//     icon: 'JS',
//     color: '#fbbf24',
//     detail: 'Logic & Interaction',
//     level: 80,
//     // top left — points upper-left
//     leafRotate: -35,
//     offsetX: -160,
//     offsetY: -170,
//   },
//   {
//     name: 'Tailwind',
//     icon: '✦',
//     color: '#38bdf8',
//     detail: 'Utility Styling',
//     level: 82,
//     // right middle — points right
//     leafRotate: 90,
//     offsetX: 230,
//     offsetY: 10,
//   },
//   {
//     name: 'React',
//     icon: '⚛',
//     color: '#61dafb',
//     detail: 'Components & State',
//     level: 75,
//     // bottom left — points lower-left
//     leafRotate: -130,
//     offsetX: -155,
//     offsetY: 150,
//   },
//   {
//     name: 'CSS',
//     icon: '{ }',
//     color: '#a78bfa',
//     detail: 'Design & Animation',
//     level: 85,
//     // bottom right — points lower-right
//     leafRotate: 130,
//     offsetX: 155,
//     offsetY: 155,
//   },
// ]

// const LEAF_W = 88
// const LEAF_H = 200

// function SkillLeaf({ skill, index }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, scale: 0 }}
//       whileInView={{ opacity: 1, scale: 1 }}
//       transition={{
//         duration: 1,
//         delay: 0.4 + index * 0.18,
//         ease: [0.34, 1.4, 0.64, 1],
//       }}
//       viewport={{ once: true }}
//       whileHover={{ scale: 1.07, transition: { duration: 0.2 } }}
//       style={{
//         position: 'absolute',
//         top: '50%',
//         left: '50%',
//         width: `${LEAF_W}px`,
//         height: `${LEAF_H}px`,
//         marginLeft: `-${LEAF_W / 2}px`,
//         marginTop: `-${LEAF_H / 2}px`,
//         transform: `translate(${skill.offsetX}px, ${skill.offsetY}px) rotate(${skill.leafRotate}deg)`,
//         cursor: 'pointer',
//         zIndex: 3,
//       }}
//     >
//       {/* SVG Leaf */}
//       <svg
//         width={LEAF_W}
//         height={LEAF_H}
//         viewBox={`0 0 ${LEAF_W} ${LEAF_H}`}
//         style={{ position: 'absolute', top: 0, left: 0 }}
//       >
//         <defs>
//           <filter id={`glow-${index}`}>
//             <feGaussianBlur stdDeviation="5" result="blur" />
//             <feMerge>
//               <feMergeNode in="blur" />
//               <feMergeNode in="SourceGraphic" />
//             </feMerge>
//           </filter>
//         </defs>

//         {/* Outer glow leaf */}
//         <path
//           d={`M ${LEAF_W / 2} 4
//               C ${LEAF_W * 1.1} ${LEAF_H * 0.28},
//                 ${LEAF_W * 1.1} ${LEAF_H * 0.72},
//                 ${LEAF_W / 2} ${LEAF_H - 4}
//               C ${LEAF_W * -0.1} ${LEAF_H * 0.72},
//                 ${LEAF_W * -0.1} ${LEAF_H * 0.28},
//                 ${LEAF_W / 2} 4 Z`}
//           fill={`${skill.color}18`}
//           stroke={`${skill.color}`}
//           strokeWidth="1.2"
//           filter={`url(#glow-${index})`}
//         />

//         {/* Main leaf */}
//         <path
//           d={`M ${LEAF_W / 2} 4
//               C ${LEAF_W * 1.1} ${LEAF_H * 0.28},
//                 ${LEAF_W * 1.1} ${LEAF_H * 0.72},
//                 ${LEAF_W / 2} ${LEAF_H - 4}
//               C ${LEAF_W * -0.1} ${LEAF_H * 0.72},
//                 ${LEAF_W * -0.1} ${LEAF_H * 0.28},
//                 ${LEAF_W / 2} 4 Z`}
//           fill="rgba(5,0,15,0.92)"
//           stroke={`${skill.color}70`}
//           strokeWidth="1"
//         />

//         {/* Center vein */}
//         <line
//           x1={LEAF_W / 2} y1={14}
//           x2={LEAF_W / 2} y2={LEAF_H - 14}
//           stroke={`${skill.color}50`}
//           strokeWidth="1"
//           strokeLinecap="round"
//         />

//         {/* Side veins */}
//         {[0.32, 0.5, 0.66].map((t, i) => (
//           <g key={i}>
//             <line
//               x1={LEAF_W / 2} y1={LEAF_H * t}
//               x2={LEAF_W / 2 + 20 + i * 4} y2={LEAF_H * t + 16}
//               stroke={`${skill.color}25`} strokeWidth="0.7" strokeLinecap="round"
//             />
//             <line
//               x1={LEAF_W / 2} y1={LEAF_H * t}
//               x2={LEAF_W / 2 - 20 - i * 4} y2={LEAF_H * t + 16}
//               stroke={`${skill.color}25`} strokeWidth="0.7" strokeLinecap="round"
//             />
//           </g>
//         ))}
//       </svg>

//       {/* TEXT — always upright, counter-rotated */}
//       <div
//         style={{
//           position: 'absolute',
//           top: 0, left: 0,
//           width: `${LEAF_W}px`,
//           height: `${LEAF_H}px`,
//           display: 'flex',
//           flexDirection: 'column',
//           alignItems: 'center',
//           justifyContent: 'center',
//           gap: '4px',
//           // Counter rotate so text is always straight
//           transform: `rotate(${-skill.leafRotate}deg)`,
//           transformOrigin: `${LEAF_W / 2}px ${LEAF_H / 2}px`,
//         }}
//       >
//         {/* Icon */}
//         <div style={{
//           fontFamily: 'Space Mono, monospace',
//           fontSize: '1.15rem',
//           color: skill.color,
//           lineHeight: 1,
//           filter: `drop-shadow(0 0 8px ${skill.color})`,
//           marginBottom: '2px',
//         }}>
//           {skill.icon}
//         </div>

//         {/* Name */}
//         <p style={{
//           fontFamily: 'Space Mono, monospace',
//           fontSize: '0.78rem',
//           color: skill.color,
//           fontWeight: 700,
//           margin: 0,
//           letterSpacing: '1px',
//           textShadow: `0 0 10px ${skill.color}`,
//           textAlign: 'center',
//         }}>
//           {skill.name}
//         </p>

//         {/* Detail */}
//         <p style={{
//           fontFamily: 'Playfair Display, serif',
//           fontStyle: 'italic',
//           fontSize: '0.58rem',
//           color: 'rgba(220,200,255,0.7)',
//           margin: '2px 0 6px',
//           lineHeight: 1.35,
//           textAlign: 'center',
//           maxWidth: '72px',
//         }}>
//           {skill.detail}
//         </p>

//         {/* Progress bar */}
//         <div style={{
//           width: '58px',
//           height: '2px',
//           background: 'rgba(255,255,255,0.08)',
//           borderRadius: '1px',
//           overflow: 'hidden',
//         }}>
//           <motion.div
//             initial={{ width: 0 }}
//             whileInView={{ width: `${skill.level}%` }}
//             transition={{ duration: 1.3, delay: 0.9 + index * 0.2 }}
//             viewport={{ once: true }}
//             style={{
//               height: '100%',
//               background: `linear-gradient(90deg, ${skill.color}70, ${skill.color})`,
//               boxShadow: `0 0 6px ${skill.color}`,
//             }}
//           />
//         </div>

//         {/* Percentage */}
//         <p style={{
//           fontFamily: 'Space Mono, monospace',
//           fontSize: '0.54rem',
//           color: `${skill.color}90`,
//           margin: '2px 0 0',
//         }}>
//           {skill.level}%
//         </p>
//       </div>
//     </motion.div>
//   )
// }

// function Skills() {
//   return (
//     <div style={{
//       minHeight: '100vh',
//       width: '100%',
//       position: 'relative',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       overflow: 'hidden',
//     }}>

//       {/* BG glow */}
//       <div style={{
//         position: 'absolute', inset: 0,
//         background: 'radial-gradient(ellipse at 50% 48%, rgba(124,58,237,0.11) 0%, transparent 68%)',
//         pointerEvents: 'none',
//       }} />

//       {/* Full viewport container */}
//       <div style={{ position: 'relative', width: '100%', height: '100vh' }}>

//         {/* Center glow node */}
//         <motion.div
//           initial={{ opacity: 0, scale: 0 }}
//           whileInView={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.7, delay: 0.2, type: 'spring' }}
//           viewport={{ once: true }}
//           style={{
//             position: 'absolute',
//             top: '50%', left: '50%',
//             transform: 'translate(-50%, -50%)',
//             zIndex: 5,
//           }}
//         >
//           {/* Pulse rings */}
//           {[1, 2].map(i => (
//             <motion.div
//               key={i}
//               animate={{ scale: [1, 2.5, 1], opacity: [0.5, 0, 0.5] }}
//               transition={{ duration: 3, repeat: Infinity, delay: i * 1 }}
//               style={{
//                 position: 'absolute',
//                 top: '50%', left: '50%',
//                 width: '16px', height: '16px',
//                 borderRadius: '50%',
//                 border: '1px solid rgba(139,92,246,0.4)',
//                 transform: 'translate(-50%, -50%)',
//               }}
//             />
//           ))}
//           {/* Core */}
//           <div style={{
//             width: '14px', height: '14px',
//             borderRadius: '50%',
//             background: '#8b5cf6',
//             boxShadow: '0 0 20px #8b5cf6, 0 0 45px rgba(139,92,246,0.55)',
//             position: 'relative', zIndex: 2,
//           }} />
//         </motion.div>

//         {/* SVG lines from center to each leaf */}
//         <svg style={{
//           position: 'absolute',
//           top: 0, left: 0,
//           width: '100%', height: '100%',
//           overflow: 'visible',
//           pointerEvents: 'none',
//         }}>
//           {SKILLS.map((skill, i) => {
//             const cx = window.innerWidth / 2 || 728
//             const cy = window.innerHeight / 2 || 400
//             return (
//               <motion.line
//                 key={i}
//                 x1={cx} y1={cy}
//                 x2={cx + skill.offsetX} y2={cy + skill.offsetY}
//                 stroke={skill.color}
//                 strokeWidth="1"
//                 strokeOpacity="0.25"
//                 strokeLinecap="round"
//                 strokeDasharray="300"
//                 initial={{ strokeDashoffset: 300 }}
//                 whileInView={{ strokeDashoffset: 0 }}
//                 transition={{ duration: 0.9, delay: 0.3 + i * 0.18 }}
//                 viewport={{ once: true }}
//               />
//             )
//           })}
//         </svg>

//         {/* Skill Leaves */}
//         {SKILLS.map((skill, i) => (
//           <SkillLeaf key={skill.name} skill={skill} index={i} />
//         ))}

//         {/* HEADING — bottom left, large */}
//         <motion.div
//           initial={{ opacity: 0, y: 24 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.9, delay: 0.3 }}
//           viewport={{ once: true }}
//           style={{
//             position: 'absolute',
//             bottom: '7%',
//             left: '6%',
//             zIndex: 4,
//           }}
//         >
//           <motion.p
//             initial={{ opacity: 0, x: -16 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             transition={{ delay: 0.5 }}
//             viewport={{ once: true }}
//             style={{
//               fontFamily: 'Space Mono, monospace',
//               fontSize: '0.72rem',
//               color: '#9d71fb',
//               letterSpacing: '4px',
//               textTransform: 'uppercase',
//               marginBottom: '10px',
//               display: 'flex',
//               alignItems: 'center',
//               gap: '10px',
//             }}
//           >
//             <span style={{
//               width: '28px', height: '1px',
//               background: '#7c3aed',
//               display: 'inline-block',
//               boxShadow: '0 0 8px #7c3aed',
//             }} />
//             Skills
//           </motion.p>

//           <h2 style={{
//             fontFamily: 'Playfair Display, serif',
//             fontSize: 'clamp(2.2rem, 4vw, 3.6rem)',
//             color: '#ede9fe',
//             lineHeight: 1.2,
//             margin: 0,
//             textShadow: '0 0 40px rgba(139,92,246,0.35)',
//           }}>
//             The{' '}
//             <em style={{
//               color: '#c4b5fd',
//               textShadow: '0 0 30px rgba(196,181,253,0.5)',
//             }}>
//               branches
//             </em>
//             <br />
//             I've grown
//           </h2>
//         </motion.div>

//       </div>
//     </div>
//   )
// }

// export default Skills

import { motion } from 'framer-motion'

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
]

function SkillLeaf({ skill, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.3, y: -30 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        duration: 1.0,
        delay: 0.4 + index * 0.2,
        ease: [0.34, 1.4, 0.64, 1],
      }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.06, y: -8, transition: { duration: 0.2 } }}
      style={{
        position: 'absolute',
        top: skill.top,
        left: skill.left,
        width: skill.width,
        height: skill.height,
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
        width: '80%',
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
          fontSize: '1.1 rem',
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
            transition={{ duration: 1.4, delay: 0.8 + index * 0.2 }}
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
    </motion.div>
  )
}

function Skills() {
  return (
    <div style={{
      minHeight: '100vh',
      width: '100%',
      position: 'relative',
      overflow: 'hidden',
    }}>

      {/* Faded tree background */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse at 50% 80%, rgba(109,40,217,0.12) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} />

      {/* Full height container */}
      <div style={{ position: 'relative', width: '100%', height: '100vh' }}>

        {/* Center glow node */}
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

        {/* SVG stem lines from center to each leaf bottom */}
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
            const vw = typeof window !== 'undefined' ? window.innerWidth : 1440
            const vh = typeof window !== 'undefined' ? window.innerHeight : 900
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

        {/* All skill leaves */}
        {SKILLS.map((skill, i) => (
          <SkillLeaf key={skill.name} skill={skill} index={i} />
        ))}

        {/* TITLE — right side, large */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          viewport={{ once: true }}
          style={{
            position: 'absolute',
            top: '55%',
            right: '4%',
            transform: 'translateY(-50%)',
            zIndex: 4,
            textAlign: 'right',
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
            justifyContent: 'flex-end',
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

      </div>
    </div>
  )
}

export default Skills