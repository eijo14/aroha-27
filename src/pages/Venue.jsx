import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import { VENUE, VENUE_NOTICE } from '../data/venue.js';
import { AWAITING } from '../data/site.js';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { Badge } from '../components/ui/Badge.jsx';
import { StatusNotice } from '../components/ui/StatusNotice.jsx';
import { ButtonLink } from '../components/ui/Button.jsx';
import { TextLink } from '../components/ui/TextLink.jsx';
import './Venue.css';

const DESCRIPTION =
  'Venue information for AROHA. The 2027 venue is not confirmed; the previous edition was held at a Kochi campus.';

export default function VenuePage() {
  useDocumentMeta({ title: 'Venue', description: DESCRIPTION });

  return (
    <>
      <PageHeader
        eyebrow="Find your way"
        title="Venue"
        intro="Where AROHA happens. The 2027 venue and festival areas have not been confirmed, so only the previous edition's location is recorded here."
        meta={<Badge tone="violet">Previous edition</Badge>}
      />

      <section className="section venue-page" aria-label="Venue details">
        <div className="container venue-page__grid">
          <div className="venue-page__card">
            <StatusNotice variant="awaiting">{VENUE_NOTICE}</StatusNotice>

            <h2 className="venue-page__name">{VENUE.name}</h2>
            <address className="venue-page__address">
              {VENUE.addressLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>

            <div className="venue-page__actions">
              <ButtonLink href={VENUE.mapUrl} external variant="secondary">
                Open in Google Maps
              </ButtonLink>
              <TextLink to="/contact">Ask about the venue</TextLink>
            </div>

            <p className="venue-page__note">
              Address recorded by the AROHA {VENUE.edition} website. It is not a 2027 confirmation.
            </p>
          </div>

          <div className="venue-page__details">
            <h2 className="venue-page__details-title">Travel and access</h2>
            <dl className="venue-page__facts">
              {[
                { label: '2027 venue', value: null },
                { label: 'Stages and areas', value: VENUE.areas.length ? VENUE.areas.join(', ') : null },
                { label: 'Travel directions', value: VENUE.travel.length ? VENUE.travel.join(' ') : null },
                { label: 'Accessibility', value: VENUE.accessibility.length ? VENUE.accessibility.join(' ') : null },
                { label: 'Entry policy', value: null },
              ].map((fact) => (
                <div className="venue-page__fact" key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value ? fact.value : <span className="venue-page__awaiting">{AWAITING}</span>}</dd>
                </div>
              ))}
            </dl>
            <p className="venue-page__note">
              Directions, accessibility details and entry policy are added once the organisers confirm the
              2027 venue.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
