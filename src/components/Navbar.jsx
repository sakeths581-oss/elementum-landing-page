import { useState } from 'react'
import './Navbar.css'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="navbar">
      <div className="navbar__inner">
        <a href="#" className="navbar__brand">
          <span className="navbar__brand-dot" />
          Elementum
        </a>

        <ul className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
          <li><a href="#home">Home</a></li>
          <li><a href="#studio">Studio</a></li>
          <li><a href="#features">Services</a></li>
          <li><a href="#offer">Contact</a></li>
          <li><a href="#testimonials">FAQs</a></li>
        </ul>

        <button
          className="navbar__menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`navbar__hamburger ${menuOpen ? 'navbar__hamburger--open' : ''}`}>
            <span /><span /><span />
          </span>
        </button>
      </div>
    </nav>
  )
}
