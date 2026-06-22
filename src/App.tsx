import About from './components/About'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Hero from './components/Hero'
import Nav from './components/Nav'
import Personal from './components/Personal'
import Projects from './components/Projects'
import TrustPillars from './components/TrustPillars'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <TrustPillars />
        <About />
        <Experience />
        <Projects />
        <Personal />
        <Contact />
      </main>
    </>
  )
}
