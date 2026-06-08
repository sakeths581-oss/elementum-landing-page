import './Testimonials.css'

const testimonials = [
  {
    id: 1,
    name: 'Sophia Laurent',
    role: 'CEO, Brightfield Co.',
    avatar: 'sophia',
    text: 'Elementum completely transformed how we think about strategy. Their team is sharp, empathetic, and relentlessly focused on results. We grew 3× in just 18 months.',
  },
  {
    id: 2,
    name: 'Marcus Chen',
    role: 'Product Lead, NovaTech',
    avatar: 'marcus',
    text: "Working with Elementum felt like having a best-in-class team embedded inside ours. Their collaborative approach made all the difference — I'd recommend them to anyone.",
  },
  {
    id: 3,
    name: 'Aaliyah Brooks',
    role: 'Founder, Vela Studio',
    avatar: 'aaliyah',
    text: 'We needed confidence in our digital roadmap. Elementum gave us that and more — a clear plan, honest feedback, and brilliant execution from day one.',
  },
]

const floatingAvatars = [
  { seed: 'jade',   cls: 'test__float test__float--1' },
  { seed: 'river',  cls: 'test__float test__float--2' },
  { seed: 'sam',    cls: 'test__float test__float--3' },
  { seed: 'drew',   cls: 'test__float test__float--4' },
]

export default function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      {/* Decorative */}
      <div className="test__bg-circle" aria-hidden="true" />

      {floatingAvatars.map((a, i) => (
        <div key={i} className={a.cls}>
          <img src={`https://api.dicebear.com/7.x/personas/svg?seed=${a.seed}`} alt="" />
        </div>
      ))}

      <div className="section-wrap">
        <p className="test__label">Testimonials</p>
        <h2 className="test__heading">
          What our customers say<br />About Us
        </h2>

        <div className="test__cards">
          {testimonials.map(t => (
            <div key={t.id} className="test__card">
              <svg className="test__quote" width="36" height="28" viewBox="0 0 36 28"
                   fill="none" aria-hidden="true">
                <path d="M0 28V16.4C0 7.6 5.2 2.4 15.6 0l2 3.6C11.2 5.2 8 8.4 7.6 13.6H14V28H0ZM22 28V16.4C22 7.6 27.2 2.4 37.6 0l2 3.6C33.2 5.2 30 8.4 29.6 13.6H36V28H22Z"
                      fill="var(--color-green)"/>
              </svg>
              <p className="test__body">"{t.text}"</p>
              <div className="test__author">
                <div className="test__avatar">
                  <img
                    src={`https://api.dicebear.com/7.x/personas/svg?seed=${t.avatar}`}
                    alt={t.name}
                  />
                </div>
                <div>
                  <p className="test__name">{t.name}</p>
                  <p className="test__role">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
