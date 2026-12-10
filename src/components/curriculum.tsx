import { allLessons, modules } from "../data/course";
import { CurriculumModule } from "./curriculum-module";

type CurriculumProps = {
  activeLesson: number;
  completed: number[];
  expandedModule: number;
  onSelectLesson: (moduleIndex: number, lessonIndex: number) => void;
  onToggleModule: (moduleIndex: number) => void;
};

export function Curriculum(props: CurriculumProps) {
  const {
    activeLesson,
    completed,
    expandedModule,
    onSelectLesson,
    onToggleModule,
  } = props;

  return (
    <aside className="curriculum" aria-labelledby="curriculum-heading">
      <div className="curriculum-title">
        <div>
          <span className="curriculum-overline">SUA JORNADA</span>
          <h2 id="curriculum-heading">Conteúdo do curso</h2>
        </div>
        <span className="curriculum-count">{allLessons.length} aulas</span>
      </div>
      <div className="module-list">
        {modules.map((module, moduleIndex) => (
          <CurriculumModule
            key={module.title}
            activeLesson={activeLesson}
            completed={completed}
            expanded={expandedModule === moduleIndex}
            moduleIndex={moduleIndex}
            onSelectLesson={onSelectLesson}
            onToggle={onToggleModule}
          />
        ))}
      </div>
      <div className="curriculum-footer">
        <span className="footer-line" />
        <span>UM PASSO DE CADA VEZ</span>
        <span className="footer-line" />
      </div>
    </aside>
  );
}
