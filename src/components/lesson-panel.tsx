import type { Lesson } from "../data/types";
import { allLessons, modules } from "../data/course";
import { Icon } from "./icons";
import { CodeEditor } from "./code-editor";
import { LessonConcept, LessonPractice } from "./lesson-learning-guide";

type LessonPanelProps = {
  activeLesson: number;
  completed: number[];
  copied: boolean;
  current: Lesson;
  currentModule: number;
  onCopyCode: () => void;
  onFinishLesson: () => void;
  onShowExecutionHelp: () => void;
  showExecutionHelp: boolean;
};

export function LessonPanel({
  activeLesson,
  completed,
  copied,
  current,
  currentModule,
  onCopyCode,
  onFinishLesson,
  onShowExecutionHelp,
  showExecutionHelp,
}: LessonPanelProps) {
  const isCompleted = completed.includes(activeLesson);

  return (
    <section className="lesson-panel" aria-labelledby="lesson-title">
      <div className="lesson-meta">
        <span>
          AULA {activeLesson + 1} DE {allLessons.length}
        </span>
        <span className="meta-dot" />
        <span>{modules[currentModule]?.title.toUpperCase()}</span>
      </div>
      <h2 id="lesson-title">{current.title}</h2>
      <p className="lesson-summary">{current.summary}</p>
      {current.learning && <LessonConcept content={current.learning} />}
      <CodeEditor
        code={current.code}
        codeKind={current.codeKind}
        copied={copied}
        onCopyCode={onCopyCode}
        onShowExecutionHelp={onShowExecutionHelp}
        showExecutionHelp={showExecutionHelp}
      />
      <div className="lesson-note">
        <span className="note-icon">i</span>
        <p>
          <strong>Experimente:</strong> copie o exemplo, altere os valores e
          execute-o no seu ambiente para observar o que muda.
        </p>
      </div>
      {current.learning && <LessonPractice content={current.learning} />}
      <div className="lesson-bottom">
        <span>Quando estiver pronto, avance para a próxima aula.</span>
        <button className="complete-button" onClick={onFinishLesson}>
          {isCompleted ? "Continuar aula" : "Concluir aula"}
          <Icon name="arrow" />
        </button>
      </div>
    </section>
  );
}
