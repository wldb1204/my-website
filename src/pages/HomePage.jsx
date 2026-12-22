import { useCallback, useState } from "react";
import { archive, awards, images, interests, process, profile, projects, skills, tools } from "../data/portfolio.js";
import ImageLightbox from "../components/ImageLightbox.jsx";
import Visual from "../components/Visual.jsx";

function SectionLabel({ number, children, note }) {
  return (
    <div className="section-label">
      <p className="section-kicker"><span>{number}</span> / {children}</p>
      {note && <span className="section-note">{note}</span>}
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <Visual src={images.hero} alt="Yellow Lamborghini Huracán STO in an automotive setting" className="hero-visual" eager />
      <div className="hero-shade" />
      <div className="hero-content">
        <p className="eyebrow"><span className="status-dot" /> INDEPENDENT PORTFOLIO <span>— 2026</span></p>
        <h1 id="hero-title">HEO JI<br /><span>YOU.</span></h1>
        <div className="hero-bottom">
          <p className="hero-role">CREATIVE<br />BRAND MARKETER</p>
          <p className="hero-intro">TURNING VISIONS INTO<br />DESIRABLE BRANDS.<span>CREATING STORIES. BUILDING IDENTITIES.</span></p>
          <a className="round-link" href="#about" aria-label="Explore the portfolio">↓</a>
        </div>
      </div>
      <div className="hero-foot">
        <p>18 YEARS OLD <i /> SOUTH KOREA <i /> PORTFOLIO 2026</p>
        <a href="#about"><span className="scroll-line" /> SCROLL TO EXPLORE</a>
      </div>
      <p className="hero-image-note">AUTOMOTIVE VISUAL REFERENCE · CC BY-SA 4.0</p>
    </section>
  );
}

function Manifesto() {
  return (
    <section className="manifesto section-wrap" aria-label="Personal brand statement">
      <SectionLabel number="HJY" note="A PERSONAL BRAND POINT OF VIEW">THE VISION</SectionLabel>
      <div className="manifesto-grid">
        <h2>TURNING VISIONS<br />INTO <em>DESIRABLE</em><br />BRANDS.</h2>
        <div className="manifesto-aside">
          <span className="accent-rule" />
          <p>브랜드의 본질적인 가치를 발견하고, 창의적인 아이디어와 전략으로 사람들의 감성을 움직입니다.</p>
          <span className="manifesto-secondary">CREATING STORIES.<br />BUILDING IDENTITIES.</span>
          <span className="micro-copy">18 YEARS OLD · CURIOUS BY DESIGN<br />SOUTH KOREA</span>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about section-wrap" id="about" aria-labelledby="about-title">
      <SectionLabel number="01" note="HEO JI YOU · 허지유">ABOUT ME</SectionLabel>
      <div className="about-grid">
        <div className="about-copy">
          <h2 id="about-title">BEHIND<br />THE <em>VISION.</em></h2>
          <p className="about-lead">안녕하세요. 브랜드의 가치를 발견하고 사람들의 감성을 움직이는 마케팅을 기획하는 허지유입니다.</p>
          <p>저는 단순히 제품을 홍보하는 것을 넘어 브랜드만의 정체성과 스토리를 사람들에게 전달하는 일에 관심이 있습니다.</p>
          <p>창의적인 아이디어와 전략적인 사고를 바탕으로 사람들의 기억에 남는 브랜드 경험을 만드는 것이 저의 목표입니다.</p>
          <blockquote>“I believe great brands are not simply seen. They are remembered, experienced, and felt.”</blockquote>
          <div className="about-signoff"><span>HEO JI YOU · 허지유</span><span>18 — ALWAYS IN PROGRESS</span></div>
        </div>
        <div className="profile-placeholder" role="img" aria-label="Profile photo placeholder. A personal photo will be added later.">
          <span className="placeholder-corner corner-tl" />
          <span className="placeholder-corner corner-tr" />
          <span className="placeholder-corner corner-bl" />
          <span className="placeholder-corner corner-br" />
          <span className="placeholder-mark" aria-hidden="true">+</span>
          <span className="placeholder-label">PERSONAL PORTRAIT<br />TO BE ADDED</span>
          <span className="placeholder-number">H / J / Y</span>
          <span className="placeholder-bottom">A SPACE FOR THE PERSON BEHIND THE IDEAS</span>
        </div>
      </div>
    </section>
  );
}

function Profile() {
  const rows = [
    ["NAME", `${profile.name} · ${profile.koreanName}`],
    ["AGE", profile.age],
    ["POSITION", profile.position],
    ["LOCATION", profile.location],
    ["INTEREST", profile.interest],
    ["FOCUS", profile.focus],
  ];
  return (
    <section className="profile section-wrap" id="profile" aria-labelledby="profile-title">
      <SectionLabel number="02">PROFILE</SectionLabel>
      <div className="profile-heading">
        <h2 className="section-title" id="profile-title">PERSONAL<br /><em>PROFILE.</em></h2>
        <p>YOUNG BY AGE.<br />FORWARD BY NATURE.</p>
      </div>
      <dl className="profile-facts">
        {rows.map(([label, value], index) => (
          <div className="profile-row" key={label}>
            <dt><span>{String(index + 1).padStart(2, "0")}</span>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Philosophy() {
  const principles = [
    ["THINK", "DIFFERENTLY", "익숙한 관점에서 벗어나 새로운 브랜드 가능성을 발견합니다."],
    ["CREATE", "EMOTION", "사람들의 감성과 연결되는 콘텐츠를 만듭니다."],
    ["BUILD", "CONNECTIONS", "브랜드와 소비자 사이에 의미 있는 관계를 만듭니다."],
  ];
  return (
    <section className="philosophy section-wrap" id="philosophy" aria-labelledby="philosophy-title">
      <SectionLabel number="03" note="A POINT OF VIEW, NOT A FORMULA">MY PHILOSOPHY</SectionLabel>
      <h2 className="philosophy-title" id="philosophy-title">“PEOPLE DON’T JUST BUY PRODUCTS.<br />THEY CONNECT WITH <em>STORIES.</em>”</h2>
      <div className="philosophy-grid">
        {principles.map(([first, second, description], index) => (
          <article className="philosophy-card" key={first}>
            <span className="philosophy-number">0{index + 1}</span>
            <h3>{first}<br /><em>{second}</em></h3>
            <p>{description}</p>
            <span className="card-cross" aria-hidden="true">↗</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function Awards() {
  return (
    <section className="awards section-wrap" id="awards" aria-labelledby="awards-title">
      <SectionLabel number="04" note="FICTIONAL SCENARIOS · NOT RECEIVED">ACHIEVEMENTS &amp; RECOGNITION</SectionLabel>
      <div className="awards-heading">
        <h2 className="section-title" id="awards-title">CONCEPTUAL<br /><em>AWARDS.</em></h2>
        <p>PORTFOLIO EXERCISE ONLY.<br />THESE ARE NOT REAL AWARDS OR ACHIEVEMENTS.</p>
      </div>
      <ol className="awards-list">
        {awards.map((award, index) => (
          <li className="award-row" key={award.title}>
            <span className="award-year">{award.year}</span>
            <span className="award-index">0{index + 1}</span>
            <div className="award-copy">
              <h3>{award.title}</h3>
              <p>{award.distinction}</p>
            </div>
            <span className="award-stamp">CONCEPT</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Experience() {
  return (
    <section className="experience section-wrap" id="experience" aria-labelledby="experience-title">
      <SectionLabel number="05" note="AREAS OF CURIOSITY · NOT EMPLOYMENT HISTORY">EXPLORING THE INDUSTRY</SectionLabel>
      <div className="experience-heading">
        <h2 className="section-title" id="experience-title">STAY CURIOUS.<br /><em>LOOK CLOSER.</em></h2>
        <p>아직 실제 근무 경력은 없습니다.<br />관찰하고 질문하며 브랜드와 마케팅을 배우고 있습니다.</p>
      </div>
      <div className="interest-grid">
        {interests.map((interest, index) => (
          <div className="interest-item" key={interest}>
            <span>0{index + 1}</span><p>{interest}</p><b aria-hidden="true">↗</b>
          </div>
        ))}
      </div>
      <p className="experience-note">A STARTING POINT FOR LEARNING, RESEARCH, AND INDEPENDENT CONCEPT WORK.</p>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <a className="project-visual-link" href={`#/project/${project.slug}`} aria-label={`View project ${project.title}`}>
        <Visual src={project.image} alt={project.imageAlt} className="project-visual" />
        <span className="project-image-label">PROJECT {project.number} · CONCEPT PROJECT</span>
        <span className="project-image-arrow" aria-hidden="true">↗</span>
      </a>
      <div className="project-card-info">
        <span className="project-number">{project.number} / 03</span>
        <p className="project-category">{project.category}</p>
        <h3><span>{project.name}</span>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <p className="key-message">“{project.keyMessage}”</p>
        <ul className="tag-list">
          {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        <a className="text-link" href={`#/project/${project.slug}`}>VIEW PROJECT <span aria-hidden="true">↗</span></a>
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section className="projects section-wrap" id="projects" aria-labelledby="projects-title">
      <SectionLabel number="06" note="THREE SPECULATIVE CAMPAIGN WORLDS">SELECTED WORKS</SectionLabel>
      <div className="projects-heading">
        <h2 className="section-title" id="projects-title">BUILT FOR<br /><em>THE UNEXPECTED.</em></h2>
        <p className="concept-notice"><strong>CONCEPT PROJECTS</strong><br />독립적으로 기획한 가상 캠페인입니다. Lamborghini와의 공식 협업, 실제 집행 또는 승인된 브랜드 자료가 아닙니다.</p>
      </div>
      <div className="project-list">
        {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>
    </section>
  );
}

function CreativeProcess() {
  return (
    <section className="creative-process section-wrap" id="process" aria-labelledby="process-title">
      <SectionLabel number="07" note="FROM A QUESTION TO A CONNECTION">HOW I THINK</SectionLabel>
      <h2 className="section-title" id="process-title">A PROCESS<br />WITH <em>PURPOSE.</em></h2>
      <div className="process-grid">
        {process.map((step) => (
          <article className="process-step" key={step.number}>
            <span>{step.number}</span><h3>{step.title}</h3><p>{step.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="skills section-wrap" id="skills" aria-labelledby="skills-title">
      <SectionLabel number="08" note="AREAS I’M BUILDING">WHAT I DO</SectionLabel>
      <div className="skills-heading">
        <h2 className="section-title" id="skills-title">MAKE IT<br /><em>MEAN SOMETHING.</em></h2>
        <p>전략과 크리에이티브를 연결해<br />브랜드다운 경험을 고민합니다.</p>
      </div>
      <div className="skills-grid">
        {skills.map(([name, description], index) => (
          <article className="skill-item" key={name}>
            <span className="skill-index">0{index + 1}</span>
            <div><h3>{name}</h3><p>{description}</p></div>
            <span className="skill-arrow" aria-hidden="true">↗</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function Tools() {
  return (
    <section className="tools section-wrap" id="tools" aria-labelledby="tools-title">
      <SectionLabel number="09" note="EDIT THE LIST TO MATCH YOUR EXPERIENCE">MY CREATIVE TOOLS</SectionLabel>
      <div className="tools-heading">
        <h2 className="section-title" id="tools-title">TOOLS FOR<br /><em>MAKING.</em></h2>
        <p>Suggested toolkit — update this list to reflect tools you actually use. No proficiency levels are implied.</p>
      </div>
      <div className="tools-list">
        {tools.map((tool) => (
          <div className="tool-row" key={tool.category}>
            <span>{tool.category}</span><p>{tool.names}</p><b aria-hidden="true">↗</b>
          </div>
        ))}
      </div>
      <p className="tool-disclaimer">EDITABLE CONTENT · PLEASE CONFIRM BEFORE PUBLISHING AS PERSONAL EXPERIENCE.</p>
    </section>
  );
}

function VisualArchive() {
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const closeLightbox = useCallback(() => setLightboxIndex(-1), []);
  const changeLightbox = useCallback((indexOrUpdater) => {
    setLightboxIndex((current) => typeof indexOrUpdater === "function" ? indexOrUpdater(current) : indexOrUpdater);
  }, []);

  return (
    <section className="archive section-wrap" id="archive" aria-labelledby="archive-title">
      <SectionLabel number="10" note="AUTOMOTIVE FORM · LIGHT · COLOR">VISUAL INSPIRATION</SectionLabel>
      <div className="archive-heading">
        <h2 className="section-title" id="archive-title">A STUDY IN<br /><em>DESIRE.</em></h2>
        <p>IMAGE ARCHIVE / CLICK TO EXPLORE<br />INDEPENDENT VISUAL REFERENCES</p>
      </div>
      <div className="archive-grid">
        {archive.map((item, index) => (
          <button className={`archive-item ${item.shape}`} type="button" key={item.label} onClick={() => setLightboxIndex(index)} aria-label={`Open image: ${item.alt}`}>
            <Visual src={item.src} alt={item.alt} />
            <span className="archive-label">{item.label}</span>
            <span className="archive-expand" aria-hidden="true">↗</span>
          </button>
        ))}
      </div>
      <p className="archive-disclaimer">REFERENCE PHOTOGRAPHY ONLY · NOT OFFICIAL LAMBORGHINI CAMPAIGN CREATIVE.</p>
      {lightboxIndex >= 0 && (
        <ImageLightbox images={archive} index={lightboxIndex} onChange={changeLightbox} onClose={closeLightbox} />
      )}
    </section>
  );
}

function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="contact-inner">
        <SectionLabel number="11" note="HEO JI YOU · 허지유">LET’S CONNECT</SectionLabel>
        <h2 id="contact-title">LET’S CREATE<br />SOMETHING<br /><em>EXTRAORDINARY.</em></h2>
        <div className="contact-bottom">
          <p>“Every great brand starts with a bold idea.”</p>
          <div className="contact-holds">
            <span>EMAIL <b>TO BE ADDED</b></span>
            <span>SOCIAL <b>TO BE ADDED</b></span>
          </div>
        </div>
        <p className="contact-name">HEO JI YOU<span> · CREATIVE BRAND MARKETER</span></p>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <main id="main" className="page-transition">
      <Hero />
      <div className="marquee" aria-label="Brand strategy, creative direction, stories that move">
        <div className="marquee-track" aria-hidden="true">
          <span>BRAND STRATEGY <b>✳</b> CREATIVE DIRECTION <b>✳</b> STORIES THAT MOVE <b>✳</b> BRAND STRATEGY <b>✳</b> CREATIVE DIRECTION <b>✳</b> STORIES THAT MOVE <b>✳</b></span>
          <span>BRAND STRATEGY <b>✳</b> CREATIVE DIRECTION <b>✳</b> STORIES THAT MOVE <b>✳</b> BRAND STRATEGY <b>✳</b> CREATIVE DIRECTION <b>✳</b> STORIES THAT MOVE <b>✳</b></span>
        </div>
      </div>
      <Manifesto />
      <About />
      <Profile />
      <Philosophy />
      <Awards />
      <Experience />
      <Projects />
      <CreativeProcess />
      <Skills />
      <Tools />
      <VisualArchive />
      <Contact />
    </main>
  );
}
