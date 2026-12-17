import { SPONSORS, SPONSOR_TIERS } from '../data/sponsors.js';
import { getPrizePlaceLabel, getPrizeSponsors } from '../lib/events.js';
import { eventInfo } from '../lib/eventConfig.js';
import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { EmptyState } from '../components/ui/EmptyState.jsx';
import { ButtonLink } from '../components/ui/Button.jsx';
import './Sponsors.css';

const DESCRIPTION = `Partners of ${eventInfo.fullName}. Each event partner supports a prize. A partner appears here only after its logo is confirmed.`;

// A sponsor is published only when its logo is ready, so no card shows an
// empty logo frame or a name without a mark.
function SponsorCard({ sponsor, credits }) {
  return (
    <li>
      <div className="sponsor-card">
        <div className="sponsor-card__logo">
          <img
            className="sponsor-card__logo-image"
            src={sponsor.logo.src}
            alt={sponsor.logo.alt ?? `${sponsor.name} logo`}
            width="600"
            height="400"
            loading="lazy"
            decoding="async"
          />
        </div>

        {sponsor.url ? (
          <a
            className="sponsor-card__name"
            href={sponsor.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {sponsor.name}
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        ) : (
          <span className="sponsor-card__name">{sponsor.name}</span>
        )}

        {credits?.length ? (
          <span className="sponsor-card__credits">
            {credits.map((credit) => (
              <span className="sponsor-card__credit" key={`${credit.eventTitle}-${credit.place}`}>
                {credit.eventTitle} — {getPrizePlaceLabel(credit.place)}
              </span>
            ))}
          </span>
        ) : null}
      </div>
    </li>
  );
}

export default function SponsorsPage() {
  useDocumentMeta({ title: 'Sponsors', description: DESCRIPTION });

  const eventSponsors = getPrizeSponsors().filter((sponsor) => sponsor.logo?.src);
  const tiers = SPONSOR_TIERS.map((tier) => ({
    ...tier,
    sponsors: SPONSORS.filter((sponsor) => sponsor.tier === tier.id && sponsor.logo?.src),
  })).filter((tier) => tier.sponsors.length > 0);

  return (
    <>
      <PageHeader
        eyebrow="Partners"
        title="Sponsors"
        intro="Every partner that supports an AROHA 2027 prize appears here with its logo once the logo is confirmed."
      />

      <section className="section" aria-label="Sponsors">
        <div className="container sponsors-page__content">
          {eventSponsors.length > 0 ? (
            <section className="sponsor-group" aria-labelledby="event-partners-title">
              <h2 className="sponsor-group__title" id="event-partners-title">
                Event partners
              </h2>
              <ul className="sponsor-grid">
                {eventSponsors.map((sponsor) => (
                  <SponsorCard key={sponsor.id} sponsor={sponsor} credits={sponsor.credits} />
                ))}
              </ul>
            </section>
          ) : null}

          {tiers.map((tier) => (
            <section className="sponsor-group" key={tier.id} aria-labelledby={`tier-${tier.id}`}>
              <h2 className="sponsor-group__title" id={`tier-${tier.id}`}>
                {tier.label}
              </h2>
              <ul className="sponsor-grid">
                {tier.sponsors.map((sponsor) => (
                  <SponsorCard key={sponsor.id} sponsor={sponsor} />
                ))}
              </ul>
            </section>
          ))}

          {eventSponsors.length === 0 && tiers.length === 0 ? (
            <EmptyState
              eyebrow="Logos on the way"
              title="The sponsor list will appear here soon."
              action={<ButtonLink to="/contact">Start a partnership enquiry</ButtonLink>}
            >
              We publish a partner once its logo is confirmed. The event pages still show which partner
              supports each prize.
            </EmptyState>
          ) : null}
        </div>
      </section>
    </>
  );
}
