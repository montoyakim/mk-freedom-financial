import { career, credentials, expertise, firm } from '../content';
import { CallToAction } from './Home';

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">About</p>
          <h1>{firm.advisor}</h1>
          <p className="lead">{firm.title}, {firm.name} · {firm.region}</p>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow eyebrow--dark">My Story</p>
            <h2>Institutional discipline, personal commitment.</h2>
          </div>
          <div className="prose">
            <p>
              I am a financial and wealth management specialist with 19 years in the financial
              industry. I spent twelve of those years at Fidelity Investments, analyzing investment
              performance, building compensation and benchmark analysis for over 100 investment
              professionals, and leading a global corporate actions team.
            </p>
            <p>
              That institutional foundation shapes how I advise families today. I went on to spend
              seven years at Boston Harbor Wealth Advisors, becoming Vice President and Wealth
              Advisor, before founding MK Freedom Financial.
            </p>
            <p>
              I work with business owners, entrepreneurs and individuals who are open to grow, and I
              show them how to achieve financial independence. Nothing is more rewarding than watching
              the families I work with grow and evolve, and helping them achieve their dreams and find
              their purpose along the way.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <div className="section__head">
            <p className="eyebrow eyebrow--dark">Career</p>
            <h2>Nearly two decades in finance.</h2>
          </div>
          <ol className="timeline">
            {career.map((c) => (
              <li key={c.period} className="timeline__item">
                <span className="timeline__period">{c.period}</span>
                <div>
                  <h3>{c.role}</h3>
                  <p className="timeline__org">{c.org}</p>
                  <p>{c.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div>
            <p className="eyebrow eyebrow--dark">Credentials &amp; Education</p>
            <ul className="checklist">
              {credentials.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>
          <div>
            <p className="eyebrow eyebrow--dark">Areas of Expertise</p>
            <ul className="tags">
              {expertise.map((e) => <li key={e}>{e}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
