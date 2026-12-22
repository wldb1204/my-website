import { useState } from "react";

export default function Visual({ src, alt, className = "", onClick, eager = false }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`visual ${className}${failed ? " visual-failed" : ""}`}>
      {!failed && (
        <img
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          onError={() => setFailed(true)}
        />
      )}
      {failed && <span className="visual-fallback">VISUAL STUDY · IMAGE UNAVAILABLE</span>}
      {onClick && (
        <button className="visual-open" type="button" onClick={onClick} aria-label={`Enlarge image: ${alt}`}>
          <span aria-hidden="true">↗</span>
        </button>
      )}
    </div>
  );
}
