import { modules } from "../data/course";
import { lessonPath, modulePath, moduleSlug } from "../data/module-routes";
import { CourseFooter, CourseHeader } from "./course-chrome";

export function ModulePage() {
  const slug = window.location.pathname.split("/").at(-1);
  const moduleIndex = modules.findIndex(
    (module) => moduleSlug(module.title) === slug,
  );
  const module = modules[moduleIndex];

  return (
    <div className="app-shell module-page-shell">
      <CourseHeader />
      <main className="page module-page">
        {module ? (
          <ModuleContent moduleIndex={moduleIndex} />
        ) : (
          <section
            className="module-empty"
            aria-labelledby="module-empty-title"
          >
            <h1 id="module-empty-title">Módulo não encontrado</h1>
            <a className="button-secondary" href="/trilha">
              Voltar para a trilha
            </a>
          </section>
        )}
        <CourseFooter />
      </main>
    </div>
  );
}

function ModuleContent({ moduleIndex }: { moduleIndex: number }) {
  const module = modules[moduleIndex];
  return (
    <article className="module-detail" aria-labelledby="module-title">
      <nav className="module-breadcrumb" aria-label="Você está aqui">
        <a href="/trilha">Trilha</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{module.title}</span>
      </nav>
      <header className="module-detail-heading">
        <p className="eyebrow">
          MÓDULO {String(moduleIndex + 1).padStart(2, "0")} ·{" "}
          {module.lessons.length} AULAS
        </p>
        <h1 id="module-title">{module.title}</h1>
        <p>{module.lessons[0].summary}</p>
      </header>
      <section
        className="module-lessons"
        aria-labelledby="module-lessons-title"
      >
        <h2 id="module-lessons-title">Aulas deste módulo</h2>
        <ol>
          {module.lessons.map((lesson, lessonIndex) => (
            <li key={lesson.title}>
              <a href={lessonPath(moduleIndex, lessonIndex)}>
                <span className="module-lesson-number" aria-hidden="true">
                  {String(lessonIndex + 1).padStart(2, "0")}
                </span>
                <span className="module-lesson-copy">
                  <strong>{lesson.title}</strong>
                  <span>{lesson.summary}</span>
                </span>
                <span className="module-lesson-arrow" aria-hidden="true">
                  →
                </span>
              </a>
            </li>
          ))}
        </ol>
      </section>
      <ModuleNavigation moduleIndex={moduleIndex} />
    </article>
  );
}

function ModuleNavigation({ moduleIndex }: { moduleIndex: number }) {
  return (
    <nav className="module-pagination" aria-label="Navegar entre módulos">
      {moduleIndex > 0 && (
        <a href={modulePath(modules[moduleIndex - 1].title)}>
          ← {modules[moduleIndex - 1].title}
        </a>
      )}
      {moduleIndex < modules.length - 1 && (
        <a href={modulePath(modules[moduleIndex + 1].title)}>
          {modules[moduleIndex + 1].title} →
        </a>
      )}
    </nav>
  );
}
