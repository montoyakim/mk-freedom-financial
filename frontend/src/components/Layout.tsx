import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { disclosures, firm } from '../content';

const nav = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <div className="site">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="header">
        <div className="container header__inner">
          <Link to="/" className="brand" aria-label={`${firm.name} home`}>
            <span className="brand__mark">MK</span>
            <span className="brand__text">
              <span className="brand__name">{firm.name}</span>
              <span className="brand__sub">{firm.advisor}</span>
            </span>
          </Link>
          <button
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="primary-nav"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="sr-only">Menu</span>
            <span aria-hidden="true" className="nav-toggle__bars" />
          </button>
          <nav id="primary-nav" className={`nav ${open ? 'nav--open' : ''}`}>
            {nav.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className="nav__link">
                {item.label}
              </NavLink>
            ))}
            <Link to="/contact" className="btn btn--gold nav__cta">
              Schedule a Conversation
            </Link>
          </nav>
        </div>
      </header>

      <main id="main">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer__top">
            <div>
              <div className="brand brand--light">
                <span className="brand__mark">MK</span>
                <span className="brand__text">
                  <span className="brand__name">{firm.name}</span>
                  <span className="brand__sub">{firm.location}</span>
                </span>
              </div>
            </div>
            <div className="footer__links">
              <Link to="/about">About</Link>
              <Link to="/services">Services</Link>
              <Link to="/contact">Contact</Link>
              <a href={firm.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
            <div className="footer__contact">
              <a href={`mailto:${firm.email}`}>{firm.email}</a>
              <span>{firm.region}</span>
            </div>
          </div>
          <div className="footer__legal">
            {disclosures.map((d) => (
              <p key={d.slice(0, 32)}>{d}</p>
            ))}
            <p>
              Check the background of investment professionals on{' '}
              <a href="https://brokercheck.finra.org/" target="_blank" rel="noreferrer">FINRA BrokerCheck</a>.
              {' '}<a href="https://www.finra.org/" target="_blank" rel="noreferrer">FINRA</a> ·{' '}
              <a href="https://www.sipc.org/" target="_blank" rel="noreferrer">SIPC</a>
            </p>
            <p>© {new Date().getFullYear()} {firm.name}. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
