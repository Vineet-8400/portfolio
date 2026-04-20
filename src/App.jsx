import Navbar from './Navbar'
import Home from './Home'
import About from './About'
import ReactLenis from 'lenis/react'
import Skills from './Skills'
import Contact from './Contact'
import Footer from './Footer'
import ModeProvider from './ModeProvider';

function App() {
  return (
    <>
      <ReactLenis
        root
        options={{
          lerp: 0.1,
          duration: 1.2,
          orientation: "vertical",
          smoothWheel: true,
          wheelMultiplier: 1,
          smoothTouch: false,
          touchMultiplier: 2
        }}
      >
        <ModeProvider>
          <Navbar />
          <Home />
          <About />
          <Skills />
          <Contact />
          <Footer />
        </ModeProvider>
      </ReactLenis>
    </>
  )
}

export default App