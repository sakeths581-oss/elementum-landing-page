import './Hero.css'

/* Real Unsplash portrait photos — each reliably crops to a face */
const avatars = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=160&h=160&fit=crop&crop=face',
    alt: 'Team member',
    cls: 'hero__avatar hero__avatar--1',
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=160&h=160&fit=crop&crop=face',
    alt: 'Team member',
    cls: 'hero__avatar hero__avatar--2',
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=160&h=160&fit=crop&crop=face',
    alt: 'Team member',
    cls: 'hero__avatar hero__avatar--3',
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&h=160&fit=crop&crop=face',
    alt: 'Team member',
    cls: 'hero__avatar hero__avatar--4',
  },
  {
    id: 5,
    url: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=160&h=160&fit=crop&crop=face',
    alt: 'Team member',
    cls: 'hero__avatar hero__avatar--5',
  },
]

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__layout section-wrap">

        {/* ── LEFT: all text content ── */}
        <div className="hero__content">
          <p className="hero__eyebrow">Welcome to Elementum</p>
          <h1 className="hero__headline">
            The thinkers and doers were{' '}
            <span className="hero__highlight hero__highlight--green">changing</span>{' '}
            the{' '}
            <span className="hero__highlight hero__highlight--pink">status</span>{' '}
            quo with
          </h1>
          <p className="hero__sub">
            We help ambitious teams unlock their potential and drive transformative
            results through collaboration, strategy, and clarity.
          </p>
          <div className="hero__cta">
            <a href="#features" className="btn btn--dark">Get started</a>
            <a href="#offer"    className="btn btn--outline">Learn more</a>
          </div>
        </div>

        {/* ── RIGHT: avatar cluster (isolated column, never overlaps text) ── */}
        <div className="hero__avatars" aria-hidden="true">

          {/* Decorative background blobs — scoped inside avatar column */}
          <div className="hero__blob hero__blob--purple" />
          <div className="hero__blob hero__blob--green"  />

          {/* Red dashed curve */}
          <svg className="hero__curve" viewBox="0 0 260 160" fill="none">
            <path d="M 10 140 C 70 20 180 150 250 30"
                  stroke="#e8453c" strokeWidth="2.5" fill="none"
                  strokeDasharray="6 5" />
          </svg>

          {/* Five avatars, each absolutely positioned within their column */}
          {avatars.map(av => (
            <div key={av.id} className={av.cls}>
              <img src={av.url} alt={av.alt} loading="lazy" />
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
