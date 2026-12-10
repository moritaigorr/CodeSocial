import { useMemo, useState } from "react";
import { allLessons, modules } from "./data/course";
import { CourseHeader, CourseFooter } from "./components/course-chrome";
import { CourseIntro } from "./components/course-intro";
import { Curriculum } from "./components/curriculum";
import { LessonPanel } from "./components/lesson-panel";
import { ProgressOverview } from "./components/progress-overview";

export default function CoursePage() {
  const [activeLesson, setActiveLesson] = useState(2);
  const [expandedModule, setExpandedModule] = useState(0);
  const [completed, setCompleted] = useState<number[]>([0, 1]);
  const [ranCode, setRanCode] = useState(false);
  const [copied, setCopied] = useState(false);
  const current = allLessons[activeLesson];
  const currentModule = useMemo(
    () => modules.findIndex((module) => module.lessons.includes(current)),
    [current],
  );

  function selectLesson(moduleIndex: number, lessonIndex: number) {
    const previousLessons = modules
      .slice(0, moduleIndex)
      .reduce((sum, module) => sum + module.lessons.length, 0);
    setActiveLesson(previousLessons + lessonIndex);
    setExpandedModule(moduleIndex);
    setRanCode(false);
  }

  function finishLesson() {
    setCompleted((value) =>
      value.includes(activeLesson) ? value : [...value, activeLesson],
    );
    if (activeLesson < allLessons.length - 1) {
      const nextLesson = activeLesson + 1;
      setActiveLesson(nextLesson);
      setExpandedModule(
        modules.findIndex((module) =>
          module.lessons.includes(allLessons[nextLesson]),
        ),
      );
    }
    setRanCode(false);
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(current.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="app-shell">
      <CourseHeader />
      <main className="page" id="curso">
        <CourseIntro />
        <ProgressOverview completedCount={completed.length} />
        <div className="learning-grid">
          <LessonPanel
            activeLesson={activeLesson}
            completed={completed}
            copied={copied}
            current={current}
            currentModule={currentModule}
            onCopyCode={copyCode}
            onFinishLesson={finishLesson}
            onToggleRun={() => setRanCode((value) => !value)}
            ranCode={ranCode}
          />
          <Curriculum
            activeLesson={activeLesson}
            completed={completed}
            expandedModule={expandedModule}
            onSelectLesson={selectLesson}
            onToggleModule={(index) =>
              setExpandedModule(expandedModule === index ? -1 : index)
            }
          />
        </div>
        <CourseFooter />
      </main>
    </div>
  );
}
