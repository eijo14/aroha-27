import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import { HomeHero } from '../components/sections/HomeHero.jsx';
import { FestivalIntro } from '../components/sections/FestivalIntro.jsx';
import { DateAnnouncement } from '../components/sections/DateAnnouncement.jsx';
import { AttractionsStrip } from '../components/sections/AttractionsStrip.jsx';
import { FeaturedEvents } from '../components/sections/FeaturedEvents.jsx';
import { AboutPreview } from '../components/sections/AboutPreview.jsx';
import { GalleryPreview } from '../components/sections/GalleryPreview.jsx';
import { FinalCta } from '../components/sections/FinalCta.jsx';

const DESCRIPTION =
  'AROHA 2027 — KALEIDOSCOPE. A college cultural festival of dance, music, image-making, technology and sport. 2027 details as confirmed.';

export default function Home() {
  useDocumentMeta({ title: '', description: DESCRIPTION });

  return (
    <>
      <HomeHero />
      <FestivalIntro />
      <DateAnnouncement />
      <AttractionsStrip />
      <FeaturedEvents />
      <AboutPreview />
      <GalleryPreview />
      <FinalCta />
    </>
  );
}
