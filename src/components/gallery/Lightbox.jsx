import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import './Lightbox.css';

export function Lightbox({ images, index, onClose, onNavigate }) {
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const isOpen = index !== null && index >= 0;
  const image = isOpen ? images[index] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      triggerRef.current = document.activeElement;
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNavigate(1);
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onNavigate(-1);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onNavigate]);

  const handleClose = () => {
    onClose();
    triggerRef.current?.focus();
  };

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label="Gallery image"
      onClose={handleClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) handleClose();
      }}
    >
      {image ? (
        <div className="lightbox__inner">
          <button type="button" className="lightbox__close" onClick={handleClose} aria-label="Close gallery">
            <X size={20} aria-hidden="true" />
          </button>
          <div className="lightbox__media">
            <img className="lightbox__image" src={image.src} alt={image.alt} width={image.width} height={image.height} />
          </div>
          <div className="lightbox__foot">
            <p className="lightbox__caption">{image.caption ?? image.alt}</p>
            {image.credit ? <p className="lightbox__credit">{image.credit}</p> : null}
            <div className="lightbox__controls">
              <button type="button" className="lightbox__nav" onClick={() => onNavigate(-1)} aria-label="Previous image">
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <span className="lightbox__count">
                {index + 1} / {images.length}
              </span>
              <button type="button" className="lightbox__nav" onClick={() => onNavigate(1)} aria-label="Next image">
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
