import { allLessons } from "../data/course";

export function CourseIntro() {
  return (
    <section className="course-intro">
      <div className="intro-copy">
        <p className="eyebrow">
          TRILHA DE APRENDIZADO <span>·</span> {allLessons.length} AULAS
        </p>
        <h1>Curso de Python</h1>
        <p className="intro-description">
          Aprenda com exemplos guiados, prática e um projeto de terminal.
        </p>
      </div>
    </section>
  );
}
