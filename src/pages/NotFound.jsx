// 404 Not Found page for AROHA 2027 — KALEIDOSCOPE.
import { Link } from 'react-router-dom';
import './NotFound.css';

export default function NotFound() {
  return (
    <main className="page not-found" id="not-found">
      <section className="page-section">
        <h1>404 — Page Not Found</h1>
        <p>The page you are looking for does not exist.</p>
        <Link to="/" className="button">
          Go to Home
        </Link>
      </section>
    </main>
  );
}
