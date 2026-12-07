import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCategory, getEventInitials } from '../../lib/events.js';
import { eventInfo } from '../../lib/eventConfig.js';
import CircularGallery from './CircularGallery.jsx';

const CATEGORY_COLORS = {
  dance: '#e879f9',
  music: '#a78bfa',
  'performance-fashion': '#c084fc',
  'technology-ai': '#818cf8',
  'management-marketing': '#a78bfa',
  'quiz-adventure': '#c084fc',
  'gaming-sports': '#818cf8',
  'digital-media-photography': '#e879f9',
};

function artworkForEvent(event) {
  const accent = CATEGORY_COLORS[event.categoryId] ?? '#a78bfa';
  const rotation = event.id.split('').reduce((sum, character) => sum + character.charCodeAt(0), 0) % 360;
  const initials = getEventInitials(event.title);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="640" height="780" viewBox="0 0 640 780">
      <defs>
        <linearGradient id="background" x1="0" y1="0" x2="1" y2="1">
          <stop stop-color="#16112a"/>
          <stop offset="1" stop-color="#08060f"/>
        </linearGradient>
        <radialGradient id="glow">
          <stop stop-color="${accent}" stop-opacity=".58"/>
          <stop offset="1" stop-color="${accent}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="640" height="780" rx="36" fill="url(#background)"/>
      <circle cx="320" cy="340" r="290" fill="url(#glow)"/>
      <g transform="translate(320 340) rotate(${rotation})" opacity=".8">
        <path d="M0-276 88-88 0 0-88-88Z" fill="${accent}"/>
        <path d="M276 0 88 88 0 0 88-88Z" fill="#818cf8" opacity=".8"/>
        <path d="M0 276-88 88 0 0 88 88Z" fill="#e879f9" opacity=".62"/>
        <path d="M-276 0-88-88 0 0-88 88Z" fill="#c084fc" opacity=".82"/>
        <circle r="206" fill="none" stroke="#f4f0ff" stroke-opacity=".42" stroke-width="2"/>
        <circle r="148" fill="none" stroke="${accent}" stroke-opacity=".8" stroke-width="2"/>
      </g>
      <circle cx="320" cy="340" r="126" fill="#0d0a18" fill-opacity=".82"/>
      <text x="320" y="394" fill="#f4f0ff" font-family="'Cormorant Garamond', serif"
        font-size="152" font-weight="700" letter-spacing="-8" text-anchor="middle">${initials}</text>
      <text x="52" y="716" fill="#b9b0d0" font-family="Cinzel, serif"
        font-size="22" font-weight="700" letter-spacing="8">${eventInfo.fullName}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export function EventCarousel({ events }) {
  const navigate = useNavigate();
  const items = useMemo(
    () =>
      events.map((event) => {
        const category = getCategory(event.categoryId);

        return {
          id: event.id,
          image: event.image?.src ?? artworkForEvent(event),
          text: event.title,
          category: category.label,
          description: [category.label, event.subtitle].filter(Boolean).join(' · '),
          alt: event.image?.alt ?? `${event.title} event image`,
        };
      }),
    [events],
  );

  return (
    <CircularGallery
      items={items}
      className="events-page__carousel"
      aria-label={`${eventInfo.fullName} events`}
      textColor="#f4f0ff"
      font={'600 24px "Cormorant Garamond"'}
      bend={0}
      borderRadius={0}
      itemSize={1.1}
      itemAspect={0.94}
      gap={0.1}
      wave={0}
      fadeEdges={0.04}
      shadow={0.28}
      scrollSpeed={1.4}
      scrollEase={0.07}
      autoScroll={0.22}
      openOnClick={false}
      snap
      onItemClick={(item) => navigate(`/events/${item.id}`)}
    />
  );
}
