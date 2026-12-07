import { useEffect } from 'react';
import { eventInfo } from '../lib/eventConfig.js';

const SITE_TITLE = `${eventInfo.fullName} — College cultural festival`;

function upsertMeta(attribute, key, content) {
  if (!content) return;
  let tag = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href) {
  if (!href) return;
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

/**
 * Per-route document title, description, canonical and Open Graph title.
 * The canonical URL is derived from the live origin, so no domain is invented.
 */
export function useDocumentMeta({ title, description }) {
  useEffect(() => {
    const fullTitle = title ? `${title} · ${SITE_TITLE}` : SITE_TITLE;
    document.title = fullTitle;

    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);

    const { origin, pathname } = window.location;
    const canonical = `${origin}${pathname}`;
    upsertCanonical(canonical);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:image', `${origin}/images/og/aroha-${eventInfo.edition}.png`);
  }, [title, description]);
}
