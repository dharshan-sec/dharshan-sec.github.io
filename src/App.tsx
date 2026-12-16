import Navbar from './components/Navbar'
import About from './components/About'
import Experience from './components/Experience'
import AIAssistant from './components/AIAssistant'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Education from './components/Education'
import Internships from './components/Internships'
import Contact from './components/Contact'
import profilePhoto from './assets/profile-photo-cutout-trimmed.png'
import { getTotalExperience } from './utils/experience'
import Footer from './components/Footer'
import './App.css'
import './components/Sections.css'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <section id="home" className="hero-section">
          <div className="hero-content">
            <p className="hero-eyebrow">
              <span className="hero-status"></span>
              CYBERSECURITY PROFESSIONAL
            </p>
            <h1>
              Securing the
              <br />
              digital world.
              <span> Leading what comes next.</span>
            </h1>
            <p className="hero-role">
              L2 SOC Analyst <span>/</span> SIEM & SOAR <span>/</span> Threat
              Detection & Incident Response
            </p>
            <p className="hero-description">
              I work at the intersection of security operations, threat
              detection, and enterprise protection — with a vision to shape
              the future of cybersecurity leadership.
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="button button-primary">
                Explore My Work <span>↗</span>
              </a>
              <a href="#contact" className="button button-secondary">
                Get in Touch <span>→</span>
              </a>
              <a href="/resume.pdf" className="button button-secondary" download>
                Download Resume <span>↓</span>
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-image-glow"></div>
            <div className="hero-image">
              <img src={profilePhoto} alt="Portrait of Dharshan N., cybersecurity professional" />
            </div>
            <div className="hero-image-label">
              <span className="hero-status"></span>
              SECURITY OPERATIONS
            </div>
          </div>
        </section>

        <section className="highlights" aria-label="Professional highlights">
          <div className="highlight-item">
            <span className="highlight-number">{getTotalExperience()}</span>
            <span className="highlight-label">Years in Cybersecurity</span>
          </div>
          <div className="highlight-item">
            <span className="highlight-number">SIEM / SOAR</span>
            <span className="highlight-label">Security Operations</span>
          </div>
          <div className="highlight-item">
            <span className="highlight-number">DETECTION</span>
            <span className="highlight-label">Investigation & Response</span>
          </div>
          <div className="highlight-item">
            <span className="highlight-number">CLOUD</span>
            <span className="highlight-label">AWS / Azure / GCP</span>
          </div>
        </section>

        <About />
        <Experience />
        <Skills />
        <Projects />
        <Certifications />
        <Education />
        <Internships />
        <Contact />
      </main>
      <Footer />
      <AIAssistant />
    </>
  )
}

export default App