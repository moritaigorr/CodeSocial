import { allLessons } from "./course";

const storageKey = "pyra-course-progress";

type SavedProgress = { activeLesson: number; completed: number[] };

export function restoreCourseProgress(): SavedProgress {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? "null");
    if (!saved || typeof saved !== "object")
      return { activeLesson: 0, completed: [] };
    return {
      activeLesson: Number.isInteger(saved.activeLesson)
        ? Math.min(Math.max(saved.activeLesson, 0), allLessons.length - 1)
        : 0,
      completed: Array.isArray(saved.completed)
        ? saved.completed.filter(
            (index: unknown) =>
              typeof index === "number" &&
              Number.isInteger(index) &&
              index >= 0 &&
              index < allLessons.length,
          )
        : [],
    };
  } catch {
    return { activeLesson: 0, completed: [] };
  }
}

export function saveCourseProgress(progress: SavedProgress) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  } catch {
    // Keep the course usable when browser storage is unavailable.
  }
}
