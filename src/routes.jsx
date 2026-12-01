import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell.jsx';
import Home from './pages/Home.jsx';
import NotFoundPage from './pages/NotFound.jsx';

const EventsPage = lazy(() => import('./pages/Events.jsx'));
const EventDetailPage = lazy(() => import('./pages/EventDetails.jsx'));
const SchedulePage = lazy(() => import('./pages/Schedule.jsx'));
const GalleryPage = lazy(() => import('./pages/Gallery.jsx'));
const AboutPage = lazy(() => import('./pages/About.jsx'));
const SponsorsPage = lazy(() => import('./pages/Sponsors.jsx'));
const VenuePage = lazy(() => import('./pages/Venue.jsx'));
const ContactPage = lazy(() => import('./pages/Contact.jsx'));

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/events/:id" element={<EventDetailPage />} />
        <Route path="/schedule" element={<SchedulePage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/sponsors" element={<SponsorsPage />} />
        <Route path="/venue" element={<VenuePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
