export type Lesson = {
  title: string;
  summary: string;
  code: string;
  codeKind?: "python" | "terminal";
  learning?: LearningContent;
};

export type LearningContent = {
  objective: string;
  concept: string;
  walkthrough: string[];
  practice: string;
  answer: string;
  review: string;
  debugging: string;
};

export type Module = {
  title: string;
  lessons: Lesson[];
};
