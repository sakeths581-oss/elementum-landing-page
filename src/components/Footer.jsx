import './Footer.css'

const cols = [
  {
    heading: 'Company',
    links: ['About us', 'Our team', 'Careers', 'Press'],
  },
  {
    heading: 'Services',
    links: ['Collaboration', 'Digital strategy', 'Growth consulting', 'Brand design'],
  },
  {
    heading: 'Resources',
    links: ['Blog', 'Case studies', 'FAQs', 'Contact'],
  },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner section-wrap">
        <div className="footer__top">
          {/* Brand */}
          <div className="footer__brand">
            <a href="#" className="footer__logo">
              <span className="footer__logo-dot" />
              Elementum
            </a>
            <p className="footer__tagline">
              Building futures that matter — one partnership at a time.
            </p>
            <div className="footer__socials">
              {['𝕏', 'in', 'f', '▶'].map((icon, i) => (
                <a key={i} href="#" className="footer__social" aria-label="Social link">{icon}</a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {cols.map(col => (
            <div key={col.heading} className="footer__col">
              <h4 className="footer__col-heading">{col.heading}</h4>
              <ul>
                {col.links.map(link => (
                  <li key={link}>
                    <a href="#">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} Elementum. All rights reserved.</p>
          <div className="footer__legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
