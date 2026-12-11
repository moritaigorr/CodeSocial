import { allLessons } from "../data/course";

export function CourseIntro() {
  return (
    <section className="course-intro">
      <div className="intro-copy">
        <p className="eyebrow">
          TRILHA DE APRENDIZADO <span>·</span> {allLessons.length} AULAS
        </p>
        <h1>
          Python, do zero ao
          <br className="desktop-break" /> avançado.
        </h1>
        <p className="intro-description">
          Aprenda Python com exemplos guiados, prática e um projeto de terminal.
        </p>
      </div>
      <div className="intro-aside">
        <span className="python-symbol">Py</span>
        <span>
          Fundamentos
          <br /> até tópicos avançados
        </span>
      </div>
    </section>
  );
}
