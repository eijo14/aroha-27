import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import { eventInfo } from '../lib/eventConfig.js';
import { KaleidoMark } from '../components/ui/KaleidoMark.jsx';
import { TextLink } from '../components/ui/TextLink.jsx';
import './NotFound.css';

export default function NotFoundPage() {
  useDocumentMeta({
    title: 'Page not found',
    description: `This page does not exist. Browse the ${eventInfo.fullName} events, or contact the festival team.`,
  });

  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <div className="container not-found__inner">
        <div className="not-found__mark">
          <KaleidoMark size={200} />
        </div>
        <p className="not-found__code">Error 404</p>
        <h1 className="not-found__title" id="not-found-title">
          This page slipped out of the pattern.
        </h1>
        <p className="not-found__text">
          The link may be old, or the page may never have existed. Try one of these instead.
        </p>
        <ul className="not-found__links">
          <li>
            <TextLink to="/">Back to the home page</TextLink>
          </li>
          <li>
            <TextLink to="/events">Browse the events</TextLink>
          </li>
          <li>
            <TextLink to="/contact">Contact the team</TextLink>
          </li>
        </ul>
      </div>
    </section>
  );
}
