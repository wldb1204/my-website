import { useCallback, useState } from "react";
import { projects } from "../data/portfolio.js";
import ImageLightbox from "../components/ImageLightbox.jsx";
import Visual from "../components/Visual.jsx";

function DetailSection({ number, title, children, className = "" }) {
  return (
    <section className={`detail-section ${className}`}>
      <span className="detail-section-number">{number}</span>
      <div><h2>{title}</h2>{children}</div>
    </section>
  );
}

export default function ProjectPage({ project }) {
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const closeLightbox = useCallback(() => setLightboxIndex(-1), []);
  const changeLightbox = useCallback((indexOrUpdater) => {
    setLightboxIndex((current) => typeof indexOrUpdater === "function" ? indexOrUpdater(current) : indexOrUpdater);
  }, []);
  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <main id="main" className="detail-page page-transition">
      <section className="detail-cover">
        <Visual src={project.image} alt={project.imageAlt} className="detail-cover-image" eager />
        <div className="detail-cover-shade" />
        <div className="detail-cover-copy">
          <a className="back-to-projects" href="#projects">← BACK TO SELECTED WORKS</a>
          <p className="eyebrow"><span className="status-dot" /> PROJECT {project.number} / CONCEPT PROJECT</p>
          <p className="detail-brand">{project.name}</p>
          <h1>{project.title}</h1>
          <p className="detail-category">{project.category}</p>
          <p className="detail-key-message">“{project.keyMessage}”</p>
        </div>
        <p className="detail-cover-index">INDEPENDENT CAMPAIGN STUDY · 2026</p>
      </section>

      <div className="detail-body section-wrap">
        <p className="concept-notice"><strong>CONCEPT PROJECT</strong> This is an independently developed fictional campaign concept, not an official Lamborghini collaboration, commissioned campaign, or executed project.</p>
        <DetailSection number="01" title="OVERVIEW" className="detail-overview">
          <p className="detail-lead">{project.overview}</p>
          <p className="detail-category-inline">{project.category}</p>
        </DetailSection>
        <div className="detail-two-column">
          <DetailSection number="02" title="BACKGROUND"><p>{project.background}</p></DetailSection>
          <DetailSection number="03" title="OBJECTIVE"><p>{project.objective}</p></DetailSection>
        </div>
        <div className="detail-two-column">
          <DetailSection number="04" title="TARGET AUDIENCE"><p>{project.audience}</p></DetailSection>
          <DetailSection number="05" title="KEY INSIGHT"><blockquote>“{project.insight}”</blockquote></DetailSection>
        </div>
        <DetailSection number="06" title="BRAND STRATEGY" className="detail-feature">
          <p>{project.strategy}</p>
          <ul className="tag-list">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        </DetailSection>
        <DetailSection number="07" title="CREATIVE CONCEPT" className="detail-concept">
          <p className="detail-big-quote">{project.keyMessage}</p>
          <p>{project.concept}</p>
        </DetailSection>
        <DetailSection number="08" title="CAMPAIGN EXECUTION">
          <ol className="execution-list">
            {project.execution.map((item, index) => (
              <li key={item}><span>0{index + 1}</span><p>{item}</p></li>
            ))}
          </ol>
        </DetailSection>
        <div className="detail-two-column detail-content-impact">
          <DetailSection number="09" title="CONTENT DIRECTION"><p>{project.contentDirection}</p></DetailSection>
          <DetailSection number="10" title="EXPECTED IMPACT"><p>{project.impact}</p></DetailSection>
        </div>
        <section className="detail-gallery" aria-labelledby="detail-gallery-title">
          <div className="section-label">
            <p className="section-kicker"><span>11</span> / VISUAL GALLERY</p>
            <span className="section-note">VISUAL RESEARCH · CC BY-SA 4.0</span>
          </div>
          <h2 id="detail-gallery-title">CAMPAIGN<br /><em>ATMOSPHERE.</em></h2>
          <div className="detail-gallery-grid">
            {project.gallery.map((image, index) => (
              <button type="button" className={`detail-gallery-item gallery-${index + 1}`} key={`${project.slug}-${image.src}`} onClick={() => setLightboxIndex(index)} aria-label={`Enlarge: ${image.alt}`}>
                <Visual src={image.src} alt={image.alt} />
                <span>0{index + 1} / VISUAL REFERENCE</span>
              </button>
            ))}
          </div>
        </section>
        <div className="next-project">
          <span>12 / NEXT PROJECT</span>
          <a href={`#/project/${nextProject.slug}`}>
            <span>{nextProject.number} — {nextProject.name}</span>
            <strong>{nextProject.title}</strong>
            <b aria-hidden="true">↗</b>
          </a>
        </div>
      </div>
      {lightboxIndex >= 0 && (
        <ImageLightbox images={project.gallery} index={lightboxIndex} onChange={changeLightbox} onClose={closeLightbox} />
      )}
    </main>
  );
}
