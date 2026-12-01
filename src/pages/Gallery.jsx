import { useState } from 'react';
import { GALLERY } from '../data/gallery.js';
import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { Badge } from '../components/ui/Badge.jsx';
import { StatusNotice } from '../components/ui/StatusNotice.jsx';
import { EmptyState } from '../components/ui/EmptyState.jsx';
import { ButtonLink } from '../components/ui/Button.jsx';
import { ResponsiveImage } from '../components/ui/ResponsiveImage.jsx';
import { Lightbox } from '../components/gallery/Lightbox.jsx';
import './Gallery.css';

const TONES = ['violet', 'purple', 'periwinkle', 'orchid'];

const DESCRIPTION =
  'Photographs from AROHA editions, published only with permission. The 2027 gallery opens once approved images are supplied.';

export default function GalleryPage() {
  useDocumentMeta({ title: 'Gallery', description: DESCRIPTION });
  const [activeIndex, setActiveIndex] = useState(null);

  const navigate = (step) => {
    setActiveIndex((current) => {
      if (current === null) return current;
      return (current + step + GALLERY.length) % GALLERY.length;
    });
  };

  return (
    <>
      <PageHeader
        eyebrow="Archive"
        title="Gallery"
        intro="Photographs from AROHA editions, shown only when their use has been approved. Full credits accompany each image."
        meta={
          GALLERY.length > 0 ? (
            <Badge tone="violet">Previous edition</Badge>
          ) : (
            <span className="page-header__note">Awaiting approved photographs</span>
          )
        }
      />

      <section className="section gallery-page" aria-label="Gallery images">
        <div className="container">
          {GALLERY.length === 0 ? (
            <EmptyState
              eyebrow="No images published"
              title="The archive is being cleared for use."
              action={<ButtonLink to="/contact">Contact the team</ButtonLink>}
            >
              No photographs could be verified for reuse, so none are shown and nothing is embedded from
              third-party drives. Approved 2026 and 2027 photographs will appear here with credits.
            </EmptyState>
          ) : (
            <>
              <StatusNotice>
                Images below are from previous editions and remain labelled until the 2027 edition is
                confirmed.
              </StatusNotice>
              <ul className="gallery-page__grid">
                {GALLERY.map((image, index) => (
                  <li key={image.id}>
                    <button
                      type="button"
                      className="gallery-page__item"
                      onClick={() => setActiveIndex(index)}
                      aria-label={`Open image: ${image.alt}`}
                    >
                      <ResponsiveImage
                        src={image.src}
                        alt={image.alt}
                        ratio={index % 3 === 1 ? '4x5' : '3x2'}
                        width={image.width}
                        height={image.height}
                        sizes="(min-width: 1024px) 24vw, (min-width: 768px) 32vw, 46vw"
                        tone={TONES[index % TONES.length]}
                      />
                      {image.caption ? <span className="gallery-page__caption">{image.caption}</span> : null}
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>

      <Lightbox images={GALLERY} index={activeIndex} onClose={() => setActiveIndex(null)} onNavigate={navigate} />
    </>
  );
}
