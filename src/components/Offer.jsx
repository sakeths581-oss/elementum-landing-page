import './Offer.css'

const services = [
  {
    id: 1,
    number: '01',
    title: 'Collaborative & partnership',
    desc: 'We build deep, long-lasting relationships—co-creating solutions with clients, not just for them.',
  },
  {
    id: 2,
    number: '02',
    title: 'We talk about our weight',
    desc: 'Radical transparency in process, pricing, and performance. No hidden agendas—only honest impact.',
  },
  {
    id: 3,
    number: '03',
    title: 'Piloting digital confidence',
    desc: 'From strategy to execution, we navigate the digital landscape so you move forward with certainty.',
  },
]

export default function Offer() {
  return (
    <section className="offer" id="offer">
      <div className="section-wrap">
        <div className="offer__header">
          <div>
            <p className="offer__label">Our services</p>
            <h2 className="offer__heading">What we can offer you!</h2>
          </div>
          <p className="offer__intro">
            Three pillars that guide every engagement — built to help you
            think bigger, move faster, and lead with confidence.
          </p>
        </div>

        <ul className="offer__list">
          {services.map(s => (
            <li key={s.id} className="offer__item">
              <span className="offer__num">{s.number}</span>
              <div className="offer__item-body">
                <h3 className="offer__item-title">{s.title}</h3>
                <p  className="offer__item-desc">{s.desc}</p>
              </div>
              <button className="offer__arrow" aria-label={`Learn about ${s.title}`}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" strokeWidth="2.2"
                     strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
