import { FaqDialog } from "./faq-dialog";

export function CourseHeader({ isLanding = false }: { isLanding?: boolean }) {
  const onRoadmap =
    window.location.pathname === "/trilha" ||
    window.location.pathname.startsWith("/modulos/");
  return (
    <header className="topbar">
      <a className="brand" href="/" aria-label="Pyra, início">
        <img className="brand-logo" src="/pyra-logo.png" alt="" />
      </a>
      <nav className="primary-nav" aria-label="Navegação principal">
        <a
          className={!isLanding && !onRoadmap ? "nav-active" : undefined}
          href="/#curso"
          aria-current={!isLanding && !onRoadmap ? "page" : undefined}
        >
          Curso
        </a>
        <a
          className={onRoadmap ? "nav-active" : undefined}
          href="/trilha"
          aria-current={onRoadmap ? "page" : undefined}
        >
          Trilha
        </a>
        <FaqDialog />
      </nav>
    </header>
  );
}

export function CourseFooter() {
  return (
    <footer className="page-footer">
      <span>Aprender é construir, linha por linha.</span>
    </footer>
  );
}
