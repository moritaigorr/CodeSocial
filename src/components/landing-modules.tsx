import { courseRoadmap } from "../data/course-roadmap";

const roadmapGroups = ["Fundamentos", "Intermediário", "Avançado"].map(
  (level) => ({
    level,
    start: courseRoadmap.findIndex((stage) => stage.level === level) + 1,
    modules: courseRoadmap.filter((stage) => stage.level === level),
  }),
);

export function LandingModules() {
  return (
    <section className="landing-section landing-screen-section" id="modulos">
      <header className="section-heading roadmap-heading">
        <h1>Trilha do básico ao avançado</h1>
        <p>
          Uma sequência para construir fundamentos sólidos e aplicá-los em
          projetos Python.
        </p>
        <p className="roadmap-note">
          Roteiro completo em construção. As aulas disponíveis hoje começam
          pelos fundamentos.
        </p>
      </header>
      <div className="roadmap-groups">
        {roadmapGroups.map((group) => (
          <section
            className="roadmap-group"
            aria-labelledby={`roadmap-level-${group.start}`}
            key={group.level}
          >
            <h3 id={`roadmap-level-${group.start}`}>{group.level}</h3>
            <ol className="module-journey" start={group.start}>
              {group.modules.map((stage, index) => (
                <li
                  className="module-stop"
                  key={stage.title}
                  value={group.start + index}
                >
                  <span className="module-index" aria-hidden="true">
                    {String(group.start + index).padStart(2, "0")}
                  </span>
                  <div className="module-detail">
                    <h4>{stage.title}</h4>
                    <p>{stage.summary}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </section>
  );
}
