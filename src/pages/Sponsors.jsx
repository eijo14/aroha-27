import { SPONSORS, SPONSOR_TIERS } from '../data/sponsors.js';
import { SITE } from '../data/site.js';
import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { EmptyState } from '../components/ui/EmptyState.jsx';
import { ButtonLink } from '../components/ui/Button.jsx';
import './Sponsors.css';

const DESCRIPTION =
  'Partnership tiers for AROHA 2027. Sponsor names and logos are published only with permission once confirmed.';

export default function SponsorsPage() {
  useDocumentMeta({ title: 'Sponsors', description: DESCRIPTION });

  const tiers = SPONSOR_TIERS.map((tier) => ({
    ...tier,
    sponsors: SPONSORS.filter((sponsor) => sponsor.tier === tier.id),
  })).filter((tier) => tier.sponsors.length > 0);

  return (
    <>
      <PageHeader
        eyebrow="Partners"
        title="Sponsors"
        intro={`Partnership enquiries for ${SITE.fullName} are open. Sponsor names, tiers and logos appear here once they are confirmed and permission to publish them is in place.`}
      />

      <section className="section sponsors-page" aria-label="Sponsors">
        <div className="container">
          {SPONSORS.length === 0 ? (
            <EmptyState
              eyebrow="No partners listed"
              title="The partner list isn't published yet."
              action={<ButtonLink to="/contact">Start a partnership enquiry</ButtonLink>}
            >
              No sponsor information is available for 2027, and the previous edition published none. When
              partners are confirmed, they will be listed by tier with their own links.
            </EmptyState>
          ) : (
            <div className="sponsors-page__tiers">
              {tiers.map((tier) => (
                <section className="sponsor-tier" key={tier.id} aria-labelledby={`tier-${tier.id}`}>
                  <h2 className="sponsor-tier__title" id={`tier-${tier.id}`}>
                    {tier.label}
                  </h2>
                  <ul className="sponsor-tier__grid">
                    {tier.sponsors.map((sponsor) => {
                      const content = (
                        <>
                          <img
                            className="sponsor-tier__logo"
                            src={sponsor.logo.src}
                            alt={sponsor.logo.alt}
                            loading="lazy"
                            decoding="async"
                          />
                          <span className="sponsor-tier__name">{sponsor.name}</span>
                        </>
                      );

                      return (
                        <li key={sponsor.id}>
                          {sponsor.url ? (
                            <a
                              className="sponsor-tier__item"
                              href={sponsor.url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {content}
                              <span className="visually-hidden"> (opens in a new tab)</span>
                            </a>
                          ) : (
                            <span className="sponsor-tier__item">{content}</span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
