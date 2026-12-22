import { services } from '../content';
import { CallToAction } from './Home';

export default function Services() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Services</p>
          <h1>Planning that connects every part of your financial life.</h1>
          <p className="lead">
            Whether you are building a business, raising a family or preparing for retirement, we
            build a strategy around your goals and adapt it as life unfolds.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container service-list">
          {services.map((s, i) => (
            <article key={s.title} className="service">
              <span className="service__num">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h2>{s.title}</h2>
                <p>{s.summary}</p>
              </div>
              <ul className="checklist">
                {s.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <CallToAction />
    </>
  );
}
