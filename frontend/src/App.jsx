import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import Services from './sections/Services'
import Projects from './sections/Projects'
import VideoShowcase from './sections/VideoShowcase'
import Contact from './sections/Contact'

export default function App() {
  return (
    <div className="bg-gray-950 min-h-screen text-white scroll-smooth">
      <Navbar />
      <section id="home">
        <Hero />
      </section>
      <section id="services">
        <Services />
      </section>
      <section id="projects">
        <Projects />
      </section>
      <section id="videos">
        <VideoShowcase />
      </section>
      <section id="contact">
        <Contact />
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-6 text-center text-gray-500 text-sm bg-gray-950">
        © {new Date().getFullYear()} ClipCode. All rights reserved.
      </footer>
    </div>
  )
}
