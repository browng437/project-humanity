import './App.css'

const areas = [
  {
    number: '01',
    symbol: '◎',
    title: 'Health & wellbeing',
    description: 'Accessible, understandable health knowledge and pathways to reliable support.',
    status: 'Planned',
  },
  {
    number: '02',
    symbol: '⌂',
    title: 'Food & water',
    description: 'Knowledge and resources supporting access to safe water and nutritious food.',
    status: 'Planned',
  },
  {
    number: '03',
    symbol: '↗',
    title: 'Education & knowledge',
    description: 'Open learning resources that help people understand, explore and grow.',
    status: 'Planned',
  },
  {
    number: '04',
    symbol: '◇',
    title: 'Disaster resilience',
    description: 'Preparedness knowledge and community resilience resources.',
    status: 'In development',
  },
  {
    number: '05',
    symbol: '♡',
    title: 'Animal welfare',
    description: 'Promoting responsible care, protection and welfare of animals.',
    status: 'Planned',
  },
  {
    number: '06',
    symbol: '⌘',
    title: 'Technology for humanity',
    description: 'Exploring responsible, accessible and privacy-respecting technology.',
    status: 'In development',
  },
]

function App() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Project Humanity home">
          <span className="brand-mark" aria-hidden="true">H</span>
          <span className="brand-name">project<span>humanity</span></span>
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          <a href="#mission">Our mission</a>
          <a href="#areas">Focus areas</a>
          <a href="#approach">Our approach</a>
        </nav>

        <a className="header-link" href="#get-involved">
          Explore the project <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              AN OPEN INITIATIVE FOR HUMANITY
            </div>

            <h1>
              Technology should serve <span>humanity.</span>
            </h1>

            <p className="hero-description">
              A long-term initiative exploring how knowledge, technology and
              cooperation can help build a healthier, safer and more equitable world.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#mission">
                Discover our mission <span aria-hidden="true">→</span>
              </a>
              <a className="text-link" href="#areas">
                Explore our focus areas
              </a>
            </div>

            <div className="hero-note">
              <span className="note-line" />
              Built on the belief that human wellbeing comes first.
            </div>
          </div>

          <div className="hero-art" aria-label="Abstract illustration representing connection and cooperation">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />
            <div className="art-center">
              <span className="art-symbol">H</span>
              <span className="art-caption">ONE HUMANITY</span>
            </div>
            <span className="orbit-point point-one" />
            <span className="orbit-point point-two" />
            <span className="orbit-point point-three" />
            <span className="orbit-point point-four" />
            <span className="art-label label-one">KNOWLEDGE</span>
            <span className="art-label label-two">COOPERATION</span>
            <span className="art-label label-three">WELLBEING</span>
          </div>
        </section>

        <section className="principles-strip" aria-label="Guiding principles">
          <div className="principles-inner">
            <span>Humanity first</span>
            <span className="principle-separator">/</span>
            <span>Open knowledge</span>
            <span className="principle-separator">/</span>
            <span>Responsible technology</span>
            <span className="principle-separator">/</span>
            <span>Cooperation</span>
          </div>
        </section>

        <section className="mission-section section-wrap" id="mission">
          <div className="section-heading">
            <span className="section-kicker">01 — THE PURPOSE</span>
            <h2>A better future is a <span>shared responsibility.</span></h2>
          </div>

          <div className="mission-content">
            <p className="mission-lead">
              Humanity faces challenges that no single person, institution or
              technology can solve alone.
            </p>
            <div className="mission-detail">
              <p>
                Project Humanity is an open initiative to research, develop and
                connect practical ideas that support people, animals and the
                world we share.
              </p>
              <p>
                We begin with learning, careful research and small, useful
                projects. We aim to grow through evidence, transparency and
                cooperation—not promises without results.
              </p>
              <a className="inline-link" href="#approach">
                How we approach this work <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        <section className="areas-section" id="areas">
          <div className="section-wrap">
            <div className="areas-heading">
              <div className="section-heading">
                <span className="section-kicker">02 — AREAS OF FOCUS</span>
                <h2>Working towards what <span>matters.</span></h2>
              </div>
              <p>
                Connected challenges require connected thinking. These are the
                areas that guide our research and future work.
              </p>
            </div>

            <div className="areas-grid">
              {areas.map((area) => (
                <article className="area-card" key={area.number}>
                  <div className="area-card-top">
                    <span className="area-symbol" aria-hidden="true">{area.symbol}</span>
                    <span className="area-number">{area.number}</span>
                  </div>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                  <div className="area-card-bottom">
                    <span className="status-dot" />
                    <span>{area.status}</span>
                  </div>
                </article>
              ))}
            </div>
            <p className="areas-note">
              These are areas of intended work, not a claim that services are
              currently available.
            </p>
          </div>
        </section>

        <section className="preparedness-section section-wrap">
          <div className="preparedness-mark" aria-hidden="true">!</div>
          <div className="preparedness-copy">
            <span className="section-kicker">A NOTE ON EMERGENCY INFORMATION</span>
            <h2>Preparedness begins with <span>reliable information.</span></h2>
            <p>
              We intend to develop carefully reviewed disaster-preparedness
              resources. This website is not an emergency response service.
              In an immediate emergency, contact the appropriate local
              emergency services.
            </p>
          </div>
          <span className="preparedness-label">FUTURE RESOURCE</span>
        </section>

        <section className="approach-section section-wrap" id="approach">
          <div className="section-heading">
            <span className="section-kicker">03 — HOW WE WORK</span>
            <h2>Ambition guided by <span>responsibility.</span></h2>
          </div>

          <div className="approach-grid">
            <article>
              <span className="approach-number">01</span>
              <h3>Understand first</h3>
              <p>Study real needs, existing evidence and the work already being done.</p>
            </article>
            <article>
              <span className="approach-number">02</span>
              <h3>Build carefully</h3>
              <p>Start with practical, accessible projects and test them before making claims.</p>
            </article>
            <article>
              <span className="approach-number">03</span>
              <h3>Stay accountable</h3>
              <p>Value privacy, safety, transparency, independent feedback and measurable progress.</p>
            </article>
          </div>
        </section>

        <section className="closing-section" id="get-involved">
          <div className="section-wrap closing-inner">
            <span className="section-kicker">THE BEGINNING OF A LONG JOURNEY</span>
            <h2>Big challenges.<br /><span>Practical beginnings.</span></h2>
            <p>
              Project Humanity starts with a simple commitment: learn honestly,
              build responsibly and keep human wellbeing at the centre.
            </p>
            <a className="button button-light" href="#home">
              Back to the beginning <span aria-hidden="true">↑</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner section-wrap">
          <a className="brand footer-brand" href="#home">
            <span className="brand-mark" aria-hidden="true">H</span>
            <span className="brand-name">project<span>humanity</span></span>
          </a>
          <p>An open initiative. A shared responsibility.</p>
          <span className="footer-year">© 2027 Project Humanity</span>
        </div>
      </footer>
    </div>
  )
}

export default App
