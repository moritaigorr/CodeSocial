import { modules } from "./course";

export const courseRoadmap = modules.map((module, index) => ({
  level: index < 5 ? "Fundamentos" : index < 10 ? "Intermediário" : "Avançado",
  title: module.title,
  summary: module.lessons[0]?.summary ?? "",
}));
