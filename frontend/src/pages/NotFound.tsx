import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="page-hero">
      <div className="container">
        <p className="eyebrow">Page not found</p>
        <h1>We couldn't find that page.</h1>
        <Link to="/" className="btn btn--gold">Back to Home</Link>
      </div>
    </section>
  );
}
