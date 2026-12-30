import { useEffect, useRef, useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';
import { useReveal } from '../hooks/useReveal';
import './PhotoGallery.css';

export function PhotoGallery() {
  const { gallery } = weddingConfig;
  const { ref, isVisible } = useReveal();
  const [activeIndex, setActiveIndex] = useState(null);
  const dialogRef = useRef(null);

  const activePhoto = activeIndex !== null ? gallery[activeIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % gallery.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, gallery.length]);

  const handleClose = () => setActiveIndex(null);

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      handleClose();
    }
  };

  return (
    <section id="gallery" className="section section--parchment photo-gallery">
      <div className="container">
        <header className="section-header">
          <p className="section-eyebrow">Our Moments</p>
          <h2 className="section-title">Captured in Golden Light</h2>
          <p className="section-subtitle">
            A glimpse of our engagement portraits and the serene villa gardens awaiting your arrival.
          </p>
        </header>

        <div
          ref={ref}
          className={`gallery-grid reveal ${isVisible ? 'is-visible' : ''}`}
        >
          {gallery.map((photo, index) => (
            <figure
              key={photo.id}
              className={`gallery-card gallery-card--${photo.span}`}
            >
              <button
                type="button"
                className="gallery-card__trigger"
                onClick={() => setActiveIndex(index)}
                aria-label={`View full photo: ${photo.caption}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className="gallery-card__image"
                />
                <figcaption className="gallery-card__caption">
                  <span>{photo.caption}</span>
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      </div>

      {/* Native Accessible Lightbox Modal */}
      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label="Photo gallery lightbox"
        onCancel={(e) => {
          e.preventDefault();
          handleClose();
        }}
        onClick={handleBackdropClick}
      >
        {activePhoto && (
          <div className="lightbox__inner">
            <button
              type="button"
              className="lightbox__close"
              onClick={handleClose}
              aria-label="Close photo viewer"
            >
              ×
            </button>

            <button
              type="button"
              className="lightbox__nav lightbox__nav--prev"
              onClick={() =>
                setActiveIndex((prev) => (prev - 1 + gallery.length) % gallery.length)
              }
              aria-label="Previous photograph"
            >
              ‹
            </button>

            <figure className="lightbox__figure">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="lightbox__image"
              />
              <figcaption className="lightbox__caption">
                <span>{activePhoto.caption}</span>
                <span className="lightbox__counter">
                  {activeIndex + 1} / {gallery.length}
                </span>
              </figcaption>
            </figure>

            <button
              type="button"
              className="lightbox__nav lightbox__nav--next"
              onClick={() => setActiveIndex((prev) => (prev + 1) % gallery.length)}
              aria-label="Next photograph"
            >
              ›
            </button>
          </div>
        )}
      </dialog>
    </section>
  );
}
