import { courseRoadmap } from "../data/course-roadmap";

const roadmapGroups = [
  {
    level: "Fundamentos",
    title: "Iniciante",
    image: "/trilha-iniciante-v2.png",
  },
  {
    level: "Intermediário",
    title: "Intermediário",
    image: "/trilha-intermediario-v2.png",
  },
  {
    level: "Avançado",
    title: "Avançado",
    image: "/trilha-avancado-v2.png",
  },
].map((group) => ({
  ...group,
  modules: courseRoadmap.filter((stage) => stage.level === group.level),
}));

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
        {roadmapGroups.map((group, index) => (
          <section
            className="roadmap-group"
            aria-labelledby={`roadmap-level-${index + 1}`}
            key={group.level}
          >
            <div className="roadmap-group-heading">
              <h3 id={`roadmap-level-${index + 1}`}>{group.title}</h3>
              <figure className="roadmap-group-artwork" aria-hidden="true">
                <img src={group.image} alt="" />
              </figure>
            </div>
            <ol className="module-journey" start={index * 3 + 1}>
              {group.modules.map((stage, moduleIndex) => (
                <li
                  className="module-stop"
                  key={stage.title}
                  value={index * 3 + moduleIndex + 1}
                >
                  <span className="module-index" aria-hidden="true">
                    {String(index * 3 + moduleIndex + 1).padStart(2, "0")}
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
