export function CourseHeader({ isLanding = false }: { isLanding?: boolean }) {
  return (
    <header className="topbar">
      <a className="brand" href="/" aria-label="Pyra, início">
        <img className="brand-logo" src="/pyra-logo.png" alt="" />
      </a>
      <nav className="primary-nav" aria-label="Navegação principal">
        <a
          className={isLanding ? undefined : "nav-active"}
          href="/#curso"
          aria-current={isLanding ? undefined : "page"}
        >
          Curso
        </a>
      </nav>
    </header>
  );
}

export function CourseFooter() {
  return (
    <footer className="page-footer">
      <span>Aprender é construir, linha por linha.</span>
      <span>PYTHON DO ZERO AO AVANÇADO</span>
    </footer>
  );
}
