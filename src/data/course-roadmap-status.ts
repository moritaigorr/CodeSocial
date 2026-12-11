import { courseRoadmap } from "./course-roadmap";

export type RoadmapStatus =
  "Disponível" | "Parcialmente disponível" | "Planejado";

type RoadmapTitle = (typeof courseRoadmap)[number]["title"];

export const roadmapStatus = Object.fromEntries(
  courseRoadmap.map((stage) => [stage.title, "Disponível"]),
) as Record<RoadmapTitle, RoadmapStatus>;
