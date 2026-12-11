import { courseRoadmap } from "./course-roadmap";

export type RoadmapStatus =
  "Disponível" | "Parcialmente disponível" | "Planejado";

type RoadmapTitle = (typeof courseRoadmap)[number]["title"];

export const roadmapStatus: Record<RoadmapTitle, RoadmapStatus> = {
  "Fundamentos da linguagem": "Disponível",
  "Decisões, repetições e funções": "Disponível",
  "Coleções e algoritmos": "Disponível",
  "Arquivos, erros e módulos": "Disponível",
  "Objetos e recursos da linguagem": "Disponível",
  "Testes e qualidade de código": "Disponível",
  "APIs e bancos de dados": "Disponível",
  "Desempenho e concorrência": "Disponível",
  "Empacotamento e entrega": "Disponível",
};
