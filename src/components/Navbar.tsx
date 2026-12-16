import { useEffect, useState } from 'react'
import './Navbar.css'

const navItems = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Certifications & Achievements', id: 'certifications' },
  { label: 'Education', id: 'education' },
  { label: 'Internships & Early Career', id: 'internships' },
  { label: 'Contact', id: 'contact' },
]

function Navbar() {
  const [activeSection, setActiveSection] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const updateActiveSection = () => {
      const marker = window.scrollY + 155
      let current = 'home'

      for (const { id } of navItems) {
        const section = document.getElementById(id)

        if (
          section &&
          section.getBoundingClientRect().top + window.scrollY <= marker
        ) {
          current = id
        }
      }

      setActiveSection(current)
    }

    updateActiveSection()

    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)

    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [])

  useEffect(() => {
    document.body.classList.toggle('nav-menu-open', menuOpen)

    return () => {
      document.body.classList.remove('nav-menu-open')
    }
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="navbar">
      <div className="navbar-container">
        <a
          href="#home"
          className="navbar-brand"
          onClick={closeMenu}
          aria-label="Dharshan N. - Home"
        >
          <span className="navbar-brand-mark">D</span>
          <span className="navbar-brand-text">
            DHARSHAN N
          </span>
        </a>

        <button
          className={`navbar-menu-toggle ${menuOpen ? 'is-open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          id="primary-navigation"
          className={`navbar-links ${menuOpen ? 'is-open' : ''}`}
          aria-label="Main navigation"
        >
          {navItems.map(({ label, id }) => (
            <a
              key={id}
              href={`#${id}`}
              className={activeSection === id ? 'active' : ''}
              aria-current={activeSection === id ? 'location' : undefined}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Navbar
