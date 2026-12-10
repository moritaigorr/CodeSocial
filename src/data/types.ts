export type Lesson = {
  title: string;
  summary: string;
  code: string;
};

export type Module = {
  title: string;
  lessons: Lesson[];
};
