import { courseRoadmap } from "../data/course-roadmap";
import { modulePath } from "../data/module-routes";

const roadmapGroups = [
  {
    level: "Fundamentos",
    title: "Iniciante",
  },
  {
    level: "Intermediário",
    title: "Intermediário",
  },
  {
    level: "Avançado",
    title: "Avançado",
  },
].map((group) => ({
  ...group,
  modules: courseRoadmap.flatMap((stage, moduleIndex) =>
    stage.level === group.level ? [{ ...stage, moduleIndex }] : [],
  ),
}));

export function LandingModules() {
  return (
    <section className="landing-section landing-screen-section" id="modulos">
      <header className="section-heading roadmap-heading">
        <h1>Conteúdo do curso</h1>
        <p>Confira os temas estudados em cada etapa.</p>
      </header>
      <div className="roadmap-groups">
        {roadmapGroups.map((group, index) => (
          <section
            className="roadmap-group"
            aria-labelledby={`roadmap-level-${index + 1}`}
            key={group.level}
          >
            <h3 id={`roadmap-level-${index + 1}`}>{group.title}</h3>
            <ol className="module-journey">
              {group.modules.map((stage) => (
                <li
                  className="module-stop"
                  key={stage.title}
                  value={stage.moduleIndex + 1}
                >
                  <a
                    className="roadmap-module-link"
                    href={modulePath(stage.title)}
                  >
                    <span className="module-index" aria-hidden="true">
                      {String(stage.moduleIndex + 1).padStart(2, "0")}
                    </span>
                    <span className="roadmap-module-content">
                      <h4>{stage.title}</h4>
                      <span>{stage.summary}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </section>
  );
}
