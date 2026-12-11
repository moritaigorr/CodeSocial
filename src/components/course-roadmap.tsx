import { courseRoadmap } from "../data/course-roadmap";
import { roadmapStatus } from "../data/course-roadmap-status";

const levels = ["Fundamentos", "Intermediário", "Avançado"] as const;

export function CourseRoadmap() {
  return (
    <section className="course-roadmap" aria-labelledby="roadmap-title">
      <header className="roadmap-intro">
        <div>
          <p className="eyebrow">PERCURSO DE APRENDIZAGEM</p>
          <h2 id="roadmap-title">Trilha até o avançado</h2>
        </div>
        <p>
          As nove etapas têm aulas disponíveis. Abra os módulos abaixo para
          escolher uma aula e seguir a trilha.
        </p>
      </header>
      <div className="roadmap-levels">
        {levels.map((level) => (
          <section
            className="roadmap-level"
            key={level}
            aria-labelledby={`level-${level}`}
          >
            <h3 id={`level-${level}`}>
              {level === "Fundamentos" ? "Iniciante" : level}
            </h3>
            <ol>
              {courseRoadmap
                .filter((stage) => stage.level === level)
                .map((stage) => (
                  <li key={stage.title}>
                    <strong>{stage.title}</strong>
                    <p>{stage.summary}</p>
                    <span className="roadmap-status">
                      {roadmapStatus[stage.title]}
                    </span>
                  </li>
                ))}
            </ol>
          </section>
        ))}
      </div>
    </section>
  );
}
