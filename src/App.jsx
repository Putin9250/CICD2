import './App.css'

const features = [
  {
    number: '01',
    title: 'Find your focus',
    description: 'Clear away the noise and give your next idea room to grow.',
  },
  {
    number: '02',
    title: 'Start where you are',
    description: 'No big plans required. One small step is a good beginning.',
  },
  {
    number: '03',
    title: 'Make it your own',
    description: 'Use this little corner of the web as a starting point for more.',
  },
]

function App() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#" aria-label="Little Things home">
          <span className="brand-mark" aria-hidden="true">✳</span>
          little things
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#features">The good stuff</a>
        </nav>
        <a className="header-link" href="#get-started">
          Say hello <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main>
        <section className="hero" id="about">
          <div className="hero-copy">
            <p className="eyebrow">A LITTLE SPACE TO BEGIN</p>
            <h1>
              Make room forthe small things that lead aklsjdf
              <br />
              <span>good ideas.</span>
            </h1>
            <p className="hero-description">
              Big things often start small. Take a breath, find your focus, and
              make something that feels like you.
            </p>
            <a className="button button-dark" href="#features">
              Take a look <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className="note-card" aria-label="A gentle reminder">
            <div className="note-card-top">
              <span>YOUR DAILY REMINDER</span>
              <span aria-hidden="true">✦</span>
            </div>
            <div className="sunburst" aria-hidden="true">✳</div>
            <p>Start small.<br />Stay curious.</p>
            <div className="note-card-bottom">
              <span>ONE THING AT A TIME</span>
              <span className="note-dot" aria-hidden="true" />
            </div>
          </div>
          <span className="hero-caption">A fresh start, whenever you need one.</span>
        </section>

        <section className="features" id="features">
          <div className="section-heading">
            <p className="eyebrow">THE GOOD STUFF</p>
            <h2>Simple things, done thoughtfully.</h2>
          </div>
          <div className="feature-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.number}>
                <span className="feature-number">{feature.number}</span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="cta" id="get-started">
          <div>
            <p className="eyebrow">YOUR NEXT CHAPTER</p>
            <h2>Good things start somewhere.</h2>
          </div>
          <a className="button button-light" href="mailto:hello@example.com">
            Get in touch <span aria-hidden="true">↗</span>
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand" href="#" aria-label="Little Things home">
          <span className="brand-mark" aria-hidden="true">✳</span>
          little things
        </a>
        <p>Made for fresh starts.</p>
        <span>© 2026 Little Things</span>
      </footer>
    </>
  )
}

export default App
