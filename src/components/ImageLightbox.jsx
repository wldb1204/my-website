import { useEffect, useRef } from "react";
import Visual from "./Visual.jsx";

export default function ImageLightbox({ images, index, onChange, onClose }) {
  const image = images[index];
  const closeButton = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    closeButton.current?.focus();
    return () => previousFocus?.focus?.();
  }, [images.length]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onChange((index + 1) % images.length);
      if (event.key === "ArrowLeft") onChange((index - 1 + images.length) % images.length);
      if (event.key === "Tab") {
        const dialog = document.querySelector(".lightbox");
        const focusable = dialog?.querySelectorAll("button:not(:disabled)");
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.body.classList.add("lightbox-open");
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.classList.remove("lightbox-open");
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [images.length, index, onChange, onClose]);

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Visual archive image" onClick={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <button ref={closeButton} className="lightbox-close" type="button" onClick={onClose} aria-label="Close image viewer">×</button>
      <button className="lightbox-arrow lightbox-previous" type="button" onClick={() => onChange((index - 1 + images.length) % images.length)} aria-label="Previous image">←</button>
      <figure className="lightbox-figure">
        <Visual src={image.src} alt={image.alt} className="lightbox-visual" eager />
        <figcaption>{String(index + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")} <span>{image.label || image.alt}</span></figcaption>
      </figure>
      <button className="lightbox-arrow lightbox-next" type="button" onClick={() => onChange((index + 1) % images.length)} aria-label="Next image">→</button>
    </div>
  );
}
