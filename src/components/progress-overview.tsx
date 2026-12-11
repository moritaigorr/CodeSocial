import { allLessons } from "../data/course";

export function ProgressOverview({
  completedCount,
}: {
  completedCount: number;
}) {
  const progress = Math.round((completedCount / allLessons.length) * 100);

  return (
    <section className="progress-section" aria-label="Progresso do curso">
      <div className="progress-heading">
        <div>
          <span>Progresso nesta sessão</span>
          <strong>
            {completedCount} <small>de {allLessons.length} aulas</small>
          </strong>
        </div>
        <span className="progress-percent">{progress}%</span>
      </div>
      <progress
        className="progress-track"
        aria-label="Aulas concluídas"
        max={100}
        value={progress}
      />
    </section>
  );
}
