import type { LearningContent } from "../data/types";

export function LessonConcept({ content }: { content: LearningContent }) {
  return (
    <div className="lesson-learning">
      <section aria-labelledby="lesson-objective">
        <h3 id="lesson-objective">Objetivo da aula</h3>
        <p>{content.objective}</p>
      </section>
      <section aria-labelledby="lesson-concept">
        <h3 id="lesson-concept">Entenda o conceito</h3>
        <p>{content.concept}</p>
      </section>
      <section aria-labelledby="lesson-walkthrough">
        <h3 id="lesson-walkthrough">Como pensar neste exemplo</h3>
        <ol>
          {content.walkthrough.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>
    </div>
  );
}

export function LessonPractice({ content }: { content: LearningContent }) {
  return (
    <section
      className="lesson-practice"
      aria-labelledby="lesson-practice-title"
    >
      <h3 id="lesson-practice-title">Pratique</h3>
      <p>{content.practice}</p>
      <details>
        <summary>Ver uma possível abordagem</summary>
        <p>{content.answer}</p>
      </details>
      <p className="lesson-review">
        <strong>Retome depois:</strong> {content.review}
      </p>
      <details className="lesson-debugging">
        <summary>Se algo der errado</summary>
        <p>{content.debugging}</p>
      </details>
    </section>
  );
}
