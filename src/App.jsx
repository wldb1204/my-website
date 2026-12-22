import { useEffect, useState } from "react";
import { CustomCursor, Footer, Header, IntroLoader } from "./components/PortfolioChrome.jsx";
import HomePage from "./pages/HomePage.jsx";
import ProjectPage from "./pages/ProjectPage.jsx";
import { projects } from "./data/portfolio.js";

function readRoute() {
  const match = window.location.hash.match(/^#\/project\/([^/]+)$/);
  if (!match) return { slug: null };
  return { slug: decodeURIComponent(match[1]) };
}

export default function App() {
  const [route, setRoute] = useState(readRoute);
  const project = projects.find((item) => item.slug === route.slug);
  const isProjectPage = Boolean(route.slug && project);

  useEffect(() => {
    const handleHashChange = () => {
      const nextRoute = readRoute();
      setRoute(nextRoute);
      if (!nextRoute.slug) {
        const targetId = window.location.hash.slice(1);
        window.requestAnimationFrame(() => {
          if (targetId && targetId !== "/" && targetId !== "#") {
            document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
          } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        });
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    };
    window.addEventListener("hashchange", handleHashChange);
    if (!route.slug && window.location.hash && !window.location.hash.startsWith("#/project/")) {
      const targetId = window.location.hash.slice(1);
      window.requestAnimationFrame(() => document.getElementById(targetId)?.scrollIntoView());
    }
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [route.slug]);

  useEffect(() => {
    document.querySelectorAll(
      ".manifesto-grid, .about-copy, .profile-placeholder, .profile-row, .philosophy-card, .award-row, .interest-item, .project-card, .process-step, .skill-item, .tool-row, .archive-item, .contact-inner, .detail-section, .detail-gallery-item",
    ).forEach((element) => element.setAttribute("data-reveal", ""));
    const revealTargets = document.querySelectorAll("[data-reveal]");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      revealTargets.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }
    if (!("IntersectionObserver" in window)) {
      revealTargets.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealTargets.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [route.slug]);

  useEffect(() => {
    document.title = isProjectPage
      ? `${project.title} — HEO JI YOU`
      : "HEO JI YOU — Creative Brand Marketer";
  }, [isProjectPage, project]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <IntroLoader />
      <Header isProjectPage={isProjectPage} />
      <div className="app-content">
        {isProjectPage ? <ProjectPage key={project.slug} project={project} /> : <HomePage />}
      </div>
      <Footer />
      <CustomCursor />
    </>
  );
}
