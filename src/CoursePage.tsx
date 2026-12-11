import { useMemo, useState } from "react";
import { allLessons, modules } from "./data/course";
import { CourseHeader, CourseFooter } from "./components/course-chrome";
import { CourseIntro } from "./components/course-intro";
import { Curriculum } from "./components/curriculum";
import { LessonPanel } from "./components/lesson-panel";
import { ProgressOverview } from "./components/progress-overview";
import { CourseRoadmap } from "./components/course-roadmap";

export default function CoursePage() {
  const [activeLesson, setActiveLesson] = useState(0);
  const [expandedModule, setExpandedModule] = useState(0);
  const [completed, setCompleted] = useState<number[]>([]);
  const [showExecutionHelp, setShowExecutionHelp] = useState(false);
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
    setShowExecutionHelp(false);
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
    setShowExecutionHelp(false);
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
        <CourseRoadmap />
        <div className="learning-grid">
          <Curriculum
            activeLesson={activeLesson}
            completed={completed}
            expandedModule={expandedModule}
            onSelectLesson={selectLesson}
            onToggleModule={(index) =>
              setExpandedModule(expandedModule === index ? -1 : index)
            }
          />
          <LessonPanel
            activeLesson={activeLesson}
            completed={completed}
            copied={copied}
            current={current}
            currentModule={currentModule}
            onCopyCode={copyCode}
            onFinishLesson={finishLesson}
            onShowExecutionHelp={() => setShowExecutionHelp((value) => !value)}
            showExecutionHelp={showExecutionHelp}
          />
        </div>
        <CourseFooter />
      </main>
    </div>
  );
}
