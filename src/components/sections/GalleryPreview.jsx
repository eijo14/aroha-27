import { GALLERY } from '../../data/gallery.js';
import { ResponsiveImage } from '../ui/ResponsiveImage.jsx';
import { SectionHeading } from '../ui/SectionHeading.jsx';
import { TextLink } from '../ui/TextLink.jsx';
import './GalleryPreview.css';

const TONES = ['violet', 'purple', 'periwinkle', 'orchid'];

export function GalleryPreview() {
  const images = GALLERY.slice(0, 5);
  if (images.length === 0) return null;

  return (
    <section className="section gallery-preview" aria-labelledby="gallery-preview-title">
      <div className="container">
        <SectionHeading
          id="gallery-preview-title"
          eyebrow="Previous edition"
          title="Moments from AROHA."
          aside={<TextLink to="/gallery">Open the gallery</TextLink>}
        />
        <div className="gallery-preview__grid">
          {images.map((image, index) => (
            <figure className={`gallery-preview__item gallery-preview__item--${index + 1}`} key={image.id}>
              <ResponsiveImage
                src={image.src}
                alt={image.alt}
                ratio={index === 0 ? '3x2' : '4x5'}
                width={image.width}
                height={image.height}
                sizes="(min-width: 1024px) 32vw, 90vw"
                tone={TONES[index % TONES.length]}
              />
              {image.caption ? <figcaption>{image.caption}</figcaption> : null}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
