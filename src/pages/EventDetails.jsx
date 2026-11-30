// Individual Event Details page for AROHA 2027 — KALEIDOSCOPE.
// Dynamic route: /events/:id
// Displays details for a single event sourced from src/data/events.js.
// Never invent event details, dates, venues, or descriptions.
import { useParams } from 'react-router-dom';
import { EVENTS } from '../data/events.js';
import './EventDetails.css';

export default function EventDetails() {
  const { id } = useParams();

  const event = EVENTS.find((e) => e.id === id);

  if (!event) {
    return (
      <main className="page event-details" id="event-details">
        <section className="page-section">
          <h1>Event Not Found</h1>
          <p>The requested event does not exist.</p>
        </section>
      </main>
    );
  }

  return (
    <main className="page event-details" id={`event-${event.id}`}>
      <section className="page-section">
        <h1>{event.title}</h1>
        <p>{event.description}</p>
      </section>
    </main>
  );
}
