import { courseRoadmap } from "../data/course-roadmap";

export function LandingModules() {
  return (
    <section className="landing-section landing-screen-section" id="modulos">
      <header className="section-heading">
        <h2>Trilha do básico ao avançado</h2>
        <p>
          Uma sequência para construir fundamentos sólidos e aplicá-los em
          projetos Python.
        </p>
      </header>
      <ol className="module-journey">
        {courseRoadmap.map((stage, index) => (
          <li className="module-stop" key={stage.title}>
            <span className="module-index" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="module-detail">
              <span className="module-level">{stage.level}</span>
              <h3>{stage.title}</h3>
              <p>{stage.summary}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="roadmap-note">
        Roteiro completo em construção. As aulas disponíveis hoje começam pelos
        fundamentos.
      </p>
    </section>
  );
}
