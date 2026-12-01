import { ArrowUpRight } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import { CONTACT, CONTACT_NOTE } from '../data/contact.js';
import { AWAITING } from '../data/site.js';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { StatusNotice } from '../components/ui/StatusNotice.jsx';
import { TextLink } from '../components/ui/TextLink.jsx';
import './Contact.css';

const DESCRIPTION =
  'Contact the AROHA team by email or phone, or via the festival social accounts. There is no form on this site and nothing is submitted here.';

export default function ContactPage() {
  useDocumentMeta({ title: 'Contact', description: DESCRIPTION });

  return (
    <>
      <PageHeader
        eyebrow="Talk to us"
        title="Contact"
        intro="Questions about an event, a partnership or the 2027 edition? Reach the team directly. This site has no form and collects nothing."
      />

      <section className="section contact-page" aria-label="Contact details">
        <div className="container contact-page__grid">
          <div className="contact-page__primary">
            <StatusNotice>
              These channels were published for the 2026 edition and are awaiting confirmation for 2027.
              Please introduce yourself clearly if you write.
            </StatusNotice>

            <ul className="contact-list">
              <li className="contact-list__item">
                <span className="contact-list__label">Email</span>
                <a className="contact-list__value" href={`mailto:${CONTACT.email}`}>
                  {CONTACT.email}
                </a>
                <span className="contact-list__note">Opens your email app.</span>
              </li>
              <li className="contact-list__item">
                <span className="contact-list__label">Phone</span>
                <a className="contact-list__value" href={`tel:${CONTACT.phoneHref}`}>
                  {CONTACT.phone}
                </a>
                <span className="contact-list__note">Opens your phone app.</span>
              </li>
              {CONTACT.socials.map((social) => (
                <li className="contact-list__item" key={social.id}>
                  <span className="contact-list__label">{social.platform}</span>
                  <a
                    className="contact-list__value contact-list__value--external"
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {social.handle}
                    <ArrowUpRight size={15} aria-hidden="true" />
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                  <span className="contact-list__note">{social.note}</span>
                </li>
              ))}
            </ul>

            <p className="contact-page__note">{CONTACT_NOTE}</p>
          </div>

          <aside className="contact-page__aside">
            <h2 className="contact-page__aside-title">Organisers</h2>
            <p className="contact-page__awaiting">{AWAITING}</p>
            <p className="contact-page__aside-text">
              The organising committee, faculty contacts and festival office hours have not been published
              for 2027. They will be listed here once confirmed.
            </p>
            <TextLink to="/venue">Venue and location</TextLink>
          </aside>
        </div>
      </section>
    </>
  );
}
