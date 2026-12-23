import { useState, useLayoutEffect, useRef } from 'react';
import '../styles/ImageLightbox.css';

// images : [{ src, alt, thumb? }]. Le <dialog> natif gère le piège du focus, Échap et le retour du focus.
export const ImageLightbox = ({ images, initialIndex = 0, onClose }) => {
  const dialogRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isZoomed, setIsZoomed] = useState(false);
  const hasSeveral = images.length > 1;

  // useLayoutEffect : le nettoyage passe avant le retrait du DOM, donc le focus revient au bouton d’origine.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = '';
    };
  }, []);

  const show = (index) => {
    setCurrentIndex((index + images.length) % images.length);
    setIsZoomed(false);
  };

  const handleKeyDown = (e) => {
    if (!hasSeveral) return;
    if (e.key === 'ArrowLeft') show(currentIndex - 1);
    if (e.key === 'ArrowRight') show(currentIndex + 1);
  };

  const current = images[currentIndex];

  return (
    <dialog
      ref={dialogRef}
      className="lightbox-overlay"
      aria-label="Image agrandie"
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      onKeyDown={handleKeyDown}
    >
      <div className="lightbox-container">
        <button type="button" className="lightbox-close" onClick={onClose} aria-label="Fermer">
          ✕
        </button>

        {hasSeveral && (
          <button type="button" className="lightbox-nav lightbox-prev" onClick={() => show(currentIndex - 1)} aria-label="Image précédente">
            ‹
          </button>
        )}

        <button
          type="button"
          className="lightbox-content"
          onClick={() => setIsZoomed(!isZoomed)}
          aria-pressed={isZoomed}
          aria-label={`Zoomer : ${current.alt}`}
        >
          <img
            src={current.src}
            alt={current.alt}
            className={`lightbox-media ${isZoomed ? 'zoomed' : ''}`}
          />
        </button>

        {hasSeveral && (
          <>
            <button type="button" className="lightbox-nav lightbox-next" onClick={() => show(currentIndex + 1)} aria-label="Image suivante">
              ›
            </button>
            <p className="lightbox-counter" aria-live="polite">
              <span className="sr-only">Image </span>{currentIndex + 1} / {images.length}
            </p>
            <div className="lightbox-thumbnails">
              {images.map((image, index) => (
                <button
                  type="button"
                  key={image.src}
                  className={`lightbox-thumbnail ${index === currentIndex ? 'active' : ''}`}
                  onClick={() => show(index)}
                  aria-label={`Afficher l'image ${index + 1}`}
                  aria-current={index === currentIndex}
                >
                  <img src={image.thumb ?? image.src} alt="" className="thumbnail-preview" />
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </dialog>
  );
};
