import './Features.css'

export default function Features() {
  return (
    <section className="features" id="features">
      {/* ---- About / Intro ---- */}
      <div className="features__row features__row--about section-wrap">
        <div className="features__img-wrap">
          <div className="features__circle-img">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&q=80"
              alt="Team collaborating"
            />
          </div>
          <div className="features__dot-grid" aria-hidden="true">
            {Array.from({length: 16}).map((_,i) => <span key={i} />)}
          </div>
        </div>

        <div className="features__text">
          <p className="features__label">About us</p>
          <h2 className="features__heading">
            Tomorrow should be better than today
          </h2>
          <p className="features__body">
            At Elementum, we believe in building futures that matter. Our team of
            strategists, designers, and engineers work hand-in-hand with
            organizations to craft experiences that push what's possible — and
            make tomorrow genuinely brighter.
          </p>
          <a href="#offer" className="features__link">
            Read more
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" strokeWidth="2.5"
                 strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>
      </div>

      {/* ---- Progress / Help ---- */}
      <div className="features__row features__row--progress section-wrap">
        <div className="features__text">
          <p className="features__label">How we help</p>
          <h2 className="features__heading">
            See how we can help you progress
          </h2>
          <p className="features__body">
            Whether you're scaling a startup or reinventing an enterprise,
            Elementum gives you the clarity, tools, and partnerships to move
            with confidence.
          </p>
          <a href="#offer" className="features__link">
            Explore services
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" strokeWidth="2.5"
                 strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>

        <div className="features__img-wrap features__img-wrap--right">
          <div className="features__circle-img features__circle-img--alt">
            <img
              src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=500&q=80"
              alt="Progress meeting"
            />
          </div>
          {/* Red decorative curve */}
          <svg className="features__red-curve" viewBox="0 0 260 130" fill="none"
               aria-hidden="true">
            <path d="M 10 120 C 60 10, 180 130, 250 20"
                  stroke="#e8453c" strokeWidth="2.5" fill="none"
                  strokeDasharray="5 5" />
          </svg>
        </div>
      </div>
    </section>
  )
}
