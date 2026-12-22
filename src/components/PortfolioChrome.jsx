import { useEffect, useState } from "react";
import { imageCredits } from "../data/portfolio.js";

const navigation = [
  ["HOME", "top"],
  ["ABOUT", "about"],
  ["AWARDS", "awards"],
  ["PROJECTS", "projects"],
  ["SKILLS", "skills"],
  ["CONTACT", "contact"],
];

export function IntroLoader() {
  const [visible, setVisible] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      && !sessionStorage.getItem("hjy-portfolio-intro-seen"),
  );
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!visible) return undefined;
    document.body.classList.add("intro-active");
    sessionStorage.setItem("hjy-portfolio-intro-seen", "true");
    const leaveTimer = window.setTimeout(() => setLeaving(true), 1050);
    const removeTimer = window.setTimeout(() => setVisible(false), 1550);
    return () => {
      document.body.classList.remove("intro-active");
      window.clearTimeout(leaveTimer);
      window.clearTimeout(removeTimer);
    };
  }, [visible]);

  if (!visible) return null;
  return (
    <div className={`intro-loader${leaving ? " intro-loader-leave" : ""}`} role="status" aria-label="Loading portfolio">
      <div className="loader-copy">
        <span className="loader-name">HEO JI YOU</span>
        <span className="loader-role">CREATIVE BRAND MARKETER</span>
        <span className="loader-line" aria-hidden="true" />
      </div>
      <p className="loader-status">INITIALIZING EXPERIENCE<span>...</span></p>
    </div>
  );
}

export function Header({ isProjectPage }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(isProjectPage ? "projects" : "top");

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 24);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });

    if (!isProjectPage && "IntersectionObserver" in window) {
      const observedSections = navigation
        .map(([, id]) => document.getElementById(id))
        .filter(Boolean);
      const observer = new IntersectionObserver(
        (entries) => {
          const visibleSection = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (visibleSection) setActive(visibleSection.target.id);
        },
        { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.1, 0.35] },
      );
      observedSections.forEach((section) => observer.observe(section));
      return () => {
        window.removeEventListener("scroll", updateScroll);
        observer.disconnect();
      };
    }

    return () => window.removeEventListener("scroll", updateScroll);
  }, [isProjectPage]);

  const closeMenu = () => {
    setMenuOpen(false);
    document.body.classList.remove("menu-open");
  };
  const toggleMenu = () => {
    const nextOpen = !menuOpen;
    setMenuOpen(nextOpen);
    document.body.classList.toggle("menu-open", nextOpen);
  };

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <header className={`site-header${scrolled || isProjectPage ? " is-scrolled" : ""}${menuOpen ? " menu-is-open" : ""}`}>
      <a className="wordmark" href="#top" onClick={closeMenu} aria-label="HEO JI YOU, home">HJY<span>.</span></a>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="primary-nav"
        onClick={toggleMenu}
      >
        <span className="menu-toggle-label">{menuOpen ? "CLOSE" : "MENU"}</span>
        <span className="menu-icon" aria-hidden="true"><i /><i /></span>
      </button>
      <nav className={`primary-nav${menuOpen ? " is-open" : ""}`} id="primary-nav" aria-label="Main navigation">
        {navigation.map(([label, id], index) => (
          <a
            key={id}
            className={active === id ? "is-active" : ""}
            href={`#${id}`}
            onClick={closeMenu}
            aria-current={active === id ? "location" : undefined}
          >
            <span className="nav-number">{String(index + 1).padStart(2, "0")}</span>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <a className="wordmark footer-mark" href="#top">HJY<span>.</span></a>
      <p>HEO JI YOU. <span>CREATIVE BRAND MARKETER.</span></p>
      <a className="back-top" href="#top">BACK TO TOP <span aria-hidden="true">↑</span></a>
      <small className="footer-legal">PORTFOLIO 2026 · © 2026 HEO JI YOU. ALL RIGHTS RESERVED.</small>
      <div className="image-credits">
        <span>IMAGE CREDITS — CC BY-SA 4.0:</span>{" "}
        {imageCredits.map((credit, index) => (
          <span key={`${credit.name}-${credit.source}`}>
            {index > 0 && " · "}
            <a href={credit.source} target="_blank" rel="noreferrer">{credit.name}</a>
          </span>
        ))}{" "}
        · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">LICENSE</a>
        <p>Independent visual references. Not affiliated with or endorsed by Automobili Lamborghini S.p.A.</p>
      </div>
    </footer>
  );
}

export function CustomCursor() {
  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    if (!finePointer.matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const cursor = document.querySelector(".custom-cursor");
    if (!cursor) return undefined;

    const move = (event) => {
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
      cursor.classList.add("cursor-visible");
    };
    const enter = (event) => {
      if (event.target.closest("a, button, summary")) cursor.classList.add("cursor-hover");
    };
    const leave = (event) => {
      if (event.target.closest("a, button, summary")) cursor.classList.remove("cursor-hover");
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", enter);
    document.addEventListener("pointerout", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", enter);
      document.removeEventListener("pointerout", leave);
    };
  }, []);

  return <div className="custom-cursor" aria-hidden="true"><span /></div>;
}
