import { modules } from "../data/course";
import { Icon } from "./icons";

type CurriculumModuleProps = {
  activeLesson: number;
  completed: number[];
  expanded: boolean;
  moduleIndex: number;
  onSelectLesson: (moduleIndex: number, lessonIndex: number) => void;
  onToggle: (moduleIndex: number) => void;
};

export function CurriculumModule({
  activeLesson,
  completed,
  expanded,
  moduleIndex,
  onSelectLesson,
  onToggle,
}: CurriculumModuleProps) {
  const module = modules[moduleIndex];
  const firstLessonIndex = modules
    .slice(0, moduleIndex)
    .reduce((sum, item) => sum + item.lessons.length, 0);
  const isComplete = module.lessons.every((_, index) =>
    completed.includes(firstLessonIndex + index),
  );

  return (
    <section className={`module ${expanded ? "module-open" : ""}`}>
      <button
        className="module-heading"
        aria-expanded={expanded}
        onClick={() => onToggle(moduleIndex)}
      >
        <span className={`module-number ${isComplete ? "number-done" : ""}`}>
          {isComplete ? (
            <Icon name="check" />
          ) : (
            String(moduleIndex + 1).padStart(2, "0")
          )}
        </span>
        <span className="module-name">{module.title}</span>
        <span className={`module-chevron ${expanded ? "chevron-open" : ""}`}>
          <Icon name="chevron" />
        </span>
      </button>
      {expanded && (
        <ol className="lesson-list">
          {module.lessons.map((lesson, lessonIndex) => {
            const globalIndex = firstLessonIndex + lessonIndex;
            const isActive = activeLesson === globalIndex;
            const isDone = completed.includes(globalIndex);
            return (
              <li key={lesson.title}>
                <button
                  className={`lesson-link ${isActive ? "lesson-active" : ""} ${isDone ? "lesson-done" : ""}`}
                  onClick={() => onSelectLesson(moduleIndex, lessonIndex)}
                  aria-current={isActive ? "step" : undefined}
                >
                  <span className="lesson-status">
                    {isDone ? <Icon name="check" /> : isActive ? <i /> : <b />}
                  </span>
                  <span>{lesson.title}</span>
                </button>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
