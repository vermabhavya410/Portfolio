// import Tree from './components/tree/Tree'
// import Landing from './components/sections/Landing'
// import About from './components/sections/About'
// import Skills from './components/sections/Skills'
// import Projects from './components/sections/Projects'
// import Contact from './components/sections/Contact'

// function App() {
//   return (
//     <main style={{
//       background: '#06000e',
//       position: 'relative',
//       overflowX: 'hidden',
//     }}>
//       {/* Fixed glowing tree — always visible */}
//       <Tree />

//       {/* Scrollable sections on top */}
//       <div style={{ position: 'relative', zIndex: 2 }}>

//         {/* HOME */}
//         <section id="home" style={{
//           height: '100vh',
//           display: 'flex',
//           flexDirection: 'column',
//           alignItems: 'center',
//           paddingTop: '52px',
//         }}>
//           <Landing />
//         </section>

//         {/* ABOUT — content on RIGHT, branch grows right */}
//         <section id="about" style={{ height: '100vh' }}>
//           <About />
//         </section>

//         {/* SKILLS — content on LEFT, branch grows left */}
//         <section id="skills" style={{ height: '100vh' }}>
//           <Skills />
//         </section>

//         {/* PROJECTS — content centered, branch grows up */}
//         <section id="projects" style={{ height: '100vh' }}>
//           <Projects />
//         </section>

//         {/* CONTACT — centered, final top branch */}
//         <section id="contact" style={{ height: '100vh' }}>
//           <Contact />
//         </section>

//       </div>
//     </main>
//   )
// }

// export default App

import Tree from './components/tree/Tree'
import Landing from './components/sections/Landing'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import Contact from './components/sections/Contact'
import Footer from './components/sections/Footer'

function App() {
  return (
    <main style={{
      background: '#06000e',
      position: 'relative',
      overflowX: 'hidden',
    }}>
      <Tree />

      <div style={{ position: 'relative', zIndex: 2 }}>
        <section id="home" style={{ height: '100vh' }}>
          <Landing />
        </section>

        <section id="about">
          <About />
        </section>

        <section id="skills">
          <Skills />
        </section>

        <section id="projects">
          <Projects />
        </section>

        <section id="contact">
          <Contact />
        </section>

        <Footer />
      </div>
    </main>
  )
}

export default App