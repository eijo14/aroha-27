import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import { VENUE_TBA } from '../data/site.js';
import { eventInfo } from '../lib/eventConfig.js';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { Badge } from '../components/ui/Badge.jsx';
import { ButtonLink } from '../components/ui/Button.jsx';
import { TextLink } from '../components/ui/TextLink.jsx';
import './Venue.css';

const { dateLabel, datesConfirmed, fullName, venue } = eventInfo;

const DESCRIPTION = venue.confirmed
  ? `${fullName} takes place at ${venue.name}${datesConfirmed ? `, ${dateLabel}` : ''}. Venue, travel and accessibility details.`
  : `Venue information for ${fullName}. The venue and festival areas are published once they are confirmed.`;

const INTRO = venue.confirmed
  ? `${fullName} takes place at ${venue.name}${datesConfirmed ? `, ${dateLabel}` : ''}.`
  : `The ${fullName} venue and festival areas will be published here once they are confirmed.`;

const FACTS = venue.confirmed
  ? [
      datesConfirmed ? { label: 'Festival dates', value: dateLabel } : null,
      venue.location ? { label: 'Location', value: venue.location } : null,
      venue.areas.length ? { label: 'Stages and areas', value: venue.areas.join(', ') } : null,
      venue.travel.length ? { label: 'Travel directions', value: venue.travel.join('\n') } : null,
      venue.accessibility.length
        ? { label: 'Accessibility', value: venue.accessibility.join(' ') }
        : null,
    ].filter(Boolean)
  : [];

export default function VenuePage() {
  useDocumentMeta({ title: 'Venue', description: DESCRIPTION });

  return (
    <>
      <PageHeader
        eyebrow="Find your way"
        title="Venue"
        intro={INTRO}
        meta={
          venue.confirmed ? (
            <Badge tone="violet">Confirmed</Badge>
          ) : (
            <span className="page-header__note">{VENUE_TBA}</span>
          )
        }
      />

      <section className="section venue-page" aria-label="Venue details">
        <div className={`container venue-page__grid${FACTS.length ? '' : ' venue-page__grid--single'}`}>
          <div className="venue-page__card">
            <h2 className="venue-page__name">{venue.confirmed ? venue.name : VENUE_TBA}</h2>

            {venue.confirmed ? (
              <address className="venue-page__address">
                {venue.addressLines.map((line, index) => (
                  <span key={`${index}-${line}`}>{line}</span>
                ))}
              </address>
            ) : (
              <p className="venue-page__address">
                The venue and its festival areas will appear here as soon as they are confirmed.
              </p>
            )}

            <div className="venue-page__actions">
              {venue.confirmed && venue.mapUrl ? (
                <ButtonLink href={venue.mapUrl} external variant="secondary">
                  Open in Google Maps
                </ButtonLink>
              ) : null}
              <TextLink to="/contact">Ask about the venue</TextLink>
            </div>
          </div>

          {FACTS.length ? (
            <div className="venue-page__details">
              <h2 className="venue-page__details-title">Travel and access</h2>
              <dl className="venue-page__facts">
                {FACTS.map((fact) => (
                  <div className="venue-page__fact" key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
