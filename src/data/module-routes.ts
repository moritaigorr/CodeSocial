import { modules } from "./course";

export function moduleSlug(title: string) {
  return title
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const modulePath = (title: string) => `/modulos/${moduleSlug(title)}`;

export function lessonPath(moduleIndex: number, lessonIndex: number) {
  const module = modules[moduleIndex];
  return `/curso?modulo=${moduleSlug(module.title)}&aula=${lessonIndex}`;
}

export function courseSelectionFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const moduleIndex = modules.findIndex(
    (module) => moduleSlug(module.title) === params.get("modulo"),
  );
  if (moduleIndex < 0)
    return { moduleIndex: 0, lessonIndex: 0, activeLesson: 0 };
  const requestedLesson = Number(params.get("aula"));
  const lessonIndex = Number.isInteger(requestedLesson)
    ? Math.min(
        Math.max(requestedLesson, 0),
        modules[moduleIndex].lessons.length - 1,
      )
    : 0;
  const activeLesson =
    modules
      .slice(0, moduleIndex)
      .reduce((count, module) => count + module.lessons.length, 0) +
    lessonIndex;
  return { moduleIndex, lessonIndex, activeLesson };
}
