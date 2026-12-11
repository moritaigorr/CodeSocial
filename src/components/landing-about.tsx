const steps = ["Estude", "Pratique", "Construa"];
const descriptions = [
  "Entenda os conceitos com exemplos.",
  "Experimente no código e investigue erros.",
  "Aplique o que aprendeu em um projeto.",
];
export function LandingAbout() {
  return (
    <>
      <section className="landing-section" id="recursos">
        <header className="section-heading">
          <h2>Como funciona</h2>
          <p>Aprenda em três etapas: estude, pratique e construa.</p>
        </header>
        <div className="learning-steps">
          {steps.map((step, index) => (
            <article key={step}>
              <span>0{index + 1}</span>
              <h3>{step}</h3>
              <p>{descriptions[index]}</p>
            </article>
          ))}
        </div>
        <section className="project-feature" id="projeto">
          <div>
            <span className="section-label">PROJETO DO CURSO</span>
            <h2>Gerenciador de tarefas no terminal</h2>
            <p>
              O roteiro propõe evoluir uma lista de tarefas no terminal,
              incluindo armazenamento de dados, testes e documentação.
            </p>
          </div>
          <a className="button-secondary" href="/#curso">
            Começar curso <span aria-hidden="true">→</span>
          </a>
        </section>
      </section>
    </>
  );
}
