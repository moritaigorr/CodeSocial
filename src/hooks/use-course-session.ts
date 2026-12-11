import { useState } from "react";
import { allLessons, modules } from "../data/course";
import { courseSelectionFromUrl } from "../data/module-routes";
import {
  restoreCourseProgress,
  saveCourseProgress,
} from "../data/course-progress";
import { copyToClipboard } from "../data/copy-to-clipboard";

export function useCourseSession() {
  const [restored] = useState(restoreCourseProgress);
  const [start] = useState(() =>
    window.location.search ? courseSelectionFromUrl() : null,
  );
  const [activeLesson, setActiveLesson] = useState(
    start?.activeLesson ?? restored.activeLesson,
  );
  const [expandedModule, setExpandedModule] = useState(
    start?.moduleIndex ??
      modules.findIndex((module) =>
        module.lessons.includes(allLessons[restored.activeLesson]),
      ),
  );
  const [completed, setCompleted] = useState<number[]>(restored.completed);
  const [showExecutionHelp, setShowExecutionHelp] = useState(false);
  const [copied, setCopied] = useState(false);
  const current = allLessons[activeLesson];
  const currentModule = modules.findIndex((module) =>
    module.lessons.includes(current),
  );

  function selectLesson(moduleIndex: number, lessonIndex: number) {
    const previousLessons = modules
      .slice(0, moduleIndex)
      .reduce((sum, module) => sum + module.lessons.length, 0);
    const selected = previousLessons + lessonIndex;
    setActiveLesson(selected);
    setExpandedModule(moduleIndex);
    saveCourseProgress({ activeLesson: selected, completed });
    setShowExecutionHelp(false);
  }

  function finishLesson() {
    const nextCompleted = completed.includes(activeLesson)
      ? completed
      : [...completed, activeLesson];
    const nextLesson = Math.min(activeLesson + 1, allLessons.length - 1);
    setCompleted(nextCompleted);
    saveCourseProgress({ activeLesson: nextLesson, completed: nextCompleted });
    setActiveLesson(nextLesson);
    setExpandedModule(
      modules.findIndex((module) =>
        module.lessons.includes(allLessons[nextLesson]),
      ),
    );
    setShowExecutionHelp(false);
  }

  async function copyCode() {
    setCopied(await copyToClipboard(current.code));
    window.setTimeout(() => setCopied(false), 1600);
  }

  return {
    activeLesson,
    completed,
    copied,
    current,
    currentModule,
    expandedModule,
    finishLesson,
    selectLesson,
    setExpandedModule,
    setShowExecutionHelp,
    showExecutionHelp,
    copyCode,
  };
}
