import { Link } from 'react-router-dom';
import { approach, firm, highlights, services } from '../content';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__copy">
            <p className="eyebrow">Financial Planning &amp; Wealth Management</p>
            <h1>Guiding families and business owners toward financial independence.</h1>
            <p className="lead">
              I'm {firm.advisor}. For more than 19 years I've worked in the financial industry, from
              institutional asset management at Fidelity to advising families directly. Today I help
              people grow, protect and enjoy what they've built.
            </p>
            <div className="hero__actions">
              <Link to="/contact" className="btn btn--gold">Schedule a Conversation</Link>
              <Link to="/services" className="btn btn--ghost-light">Explore Services</Link>
            </div>
          </div>
          <aside className="hero__card" aria-label="Highlights">
            {highlights.map((h) => (
              <div key={h.label} className="stat">
                <span className="stat__value">{h.value}</span>
                <span className="stat__label">{h.label}</span>
              </div>
            ))}
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow eyebrow--dark">Who I Work With</p>
            <h2>Planning for people who are open to grow.</h2>
          </div>
          <div className="prose">
            <p>
              My clients are business owners, entrepreneurs and families at every stage, people who
              want a trusted partner to help them make confident decisions about their money.
            </p>
            <p>
              Great service is part of my values and the value I provide. I take pride in supporting
              my clients through each step: leading them toward their goals, and helping them find
              purpose in what their wealth makes possible.
            </p>
            <Link to="/about" className="text-link">More about me →</Link>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <div className="section__head">
            <p className="eyebrow eyebrow--dark">Services</p>
            <h2>Comprehensive guidance, one relationship.</h2>
          </div>
          <div className="cards">
            {services.slice(0, 4).map((s) => (
              <article key={s.title} className="card">
                <h3>{s.title}</h3>
                <p>{s.summary}</p>
              </article>
            ))}
          </div>
          <div className="center">
            <Link to="/services" className="btn btn--navy">View All Services</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head">
            <p className="eyebrow eyebrow--dark">My Approach</p>
            <h2>A clear process, built around you.</h2>
          </div>
          <ol className="steps">
            {approach.map((p) => (
              <li key={p.step} className="step">
                <span className="step__num">{p.step}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CallToAction />
    </>
  );
}

export function CallToAction() {
  return (
    <section className="cta">
      <div className="container cta__inner">
        <div>
          <h2>Let's talk about what financial freedom means for you.</h2>
          <p>A no-obligation conversation is the first step.</p>
        </div>
        <Link to="/contact" className="btn btn--gold">Get in Touch</Link>
      </div>
    </section>
  );
}
