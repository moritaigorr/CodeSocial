import { foundations } from "./foundations";
import { flowAndStructures } from "./flow-and-structures";
import { functionsAndProject } from "./functions-and-project";

export { type Lesson, type Module } from "./types";

export const modules = [
  foundations,
  ...flowAndStructures,
  ...functionsAndProject,
];

export const allLessons = modules.flatMap((module) => module.lessons);
