import { ArrowUpRight } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import { CONTACT, CONTACT_NOTE } from '../data/contact.js';
//import { Organisers } from '../data/organiser.js';
//import { AWAITING } from '../data/site.js';
import { eventInfo } from '../lib/eventConfig.js';
import { PageHeader } from '../components/ui/PageHeader.jsx';
//import { TextLink } from '../components/ui/TextLink.jsx';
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
        intro={`Questions about an event, a partnership or ${eventInfo.fullName}? Reach the team directly. This site has no form and collects nothing.`}
      />

      <section className="section contact-page" aria-label="Contact details">
        <div className="container contact-page__grid">
          <div className="contact-page__primary">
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
          {/* THE VENUE AND ORGANIZERS DETAILS CAN BE UPDATED BELOW */}
          {/* <aside className="contact-page__aside">
            <h2 className="contact-page__aside-title">Organisers</h2>
            <p className="contact-page__awaiting">
              <ul className="contact-list">
                <li className="contact-list__item">
                  <span className="contact-list__label">Name</span>
                  <a className="contact-list__value" >
                    {Organisers.name}
                  </a>
                </li>
                <li className="contact-list__item">
                  <span className="contact-list__label">Phone</span>
                  <a className="contact-list__value" href={`tel:${CONTACT.phoneHref}`}>
                    {CONTACT.phone}
                  </a>
                  <span className="contact-list__note">Opens your phone app.</span>
                </li>
                <li className="contact-list_item">
                  <span className="contact-list__label">Email</span>
                  <a className="contact-list__value" href={`mailto:${Organisers.email}`}>
                    {Organisers.email}
                  </a>
                </li>
            </ul>
            </p>
            <p className="contact-page__aside-text">
              
            </p>
            <TextLink to="/venue">Venue and location</TextLink>
          </aside> */}
        </div>
      </section>
    </>
  );
}
