export function CourseHeader() {
  return (
    <header className="topbar">
      <a className="brand" href="#inicio" aria-label="Código Claro, início">
        <span className="brand-mark">c</span>
        <span>Código Claro</span>
      </a>
      <nav className="primary-nav" aria-label="Navegação principal">
        <a className="nav-active" href="#curso">
          Curso
        </a>
        <a href="#projetos">Projetos</a>
        <a href="#recursos">Recursos</a>
      </nav>
      <button className="profile-button" aria-label="Perfil de estudante">
        <span>MC</span>
        <i />
      </button>
    </header>
  );
}

export function CourseFooter() {
  return (
    <footer className="page-footer">
      <span>Aprender é construir, linha por linha.</span>
      <span>PYTHON PARA QUEM ESTÁ COMEÇANDO</span>
    </footer>
  );
}
