import type { LearningContent, Lesson } from "./types";

export function defineLesson(
  title: string,
  summary: string,
  code: string,
  learning: LearningContent,
): Lesson {
  return { title, summary, code, learning };
}
