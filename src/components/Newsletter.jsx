import { useState } from 'react'
import './Newsletter.css'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState(null) // 'success' | null

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setStatus('success')
    setEmail('')
    setTimeout(() => setStatus(null), 4000)
  }

  return (
    <section className="newsletter">
      <div className="newsletter__inner section-wrap">
        <p className="newsletter__label">Stay in the loop</p>
        <h2 className="newsletter__heading">
          Subscribe to our newsletter
        </h2>
        <p className="newsletter__sub">
          Get insights, updates, and exclusive content from the Elementum team
          — delivered to your inbox every two weeks.
        </p>

        <form className="newsletter__form" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            className="newsletter__input"
          />
          <button type="submit" className="newsletter__btn">
            Subscribe
          </button>
        </form>

        {status === 'success' && (
          <p className="newsletter__success">
            ✓ You're on the list! Welcome to Elementum.
          </p>
        )}

        <p className="newsletter__privacy">
          No spam, ever. Unsubscribe any time.
        </p>
      </div>
    </section>
  )
}
