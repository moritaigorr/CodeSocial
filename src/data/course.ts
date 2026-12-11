import { foundations } from "./foundations";
import { flowAndStructures } from "./flow-and-structures";
import { functionsAndProject } from "./functions-and-project";
import { collectionContent } from "./lesson-content/collections";
import { flowContent } from "./lesson-content/flow";
import { foundationContent } from "./lesson-content/foundations";
import { functionContent } from "./lesson-content/functions";
import { collectionsAlgorithms } from "./collections-algorithms";
import { filesErrorsModules } from "./files-errors-modules";
import { objectsLanguage } from "./objects-language";
import { testingQuality } from "./testing-quality";
import { apisDatabases } from "./apis-databases";
import { performanceConcurrency } from "./performance-concurrency";
import { packagingDelivery } from "./packaging-delivery";
import { searchRecursion } from "./search-recursion";

export { type Lesson, type Module } from "./types";

const lessonContent = {
  ...foundationContent,
  ...flowContent,
  ...collectionContent,
  ...functionContent,
};

export const modules = [
  foundations,
  ...flowAndStructures,
  ...functionsAndProject,
  collectionsAlgorithms,
  searchRecursion,
  filesErrorsModules,
  objectsLanguage,
  testingQuality,
  apisDatabases,
  performanceConcurrency,
  packagingDelivery,
].map((module) => ({
  ...module,
  lessons: module.lessons.map((lesson) => ({
    ...lesson,
    learning: lessonContent[lesson.title] ?? lesson.learning,
  })),
}));

export const allLessons = modules.flatMap((module) => module.lessons);
