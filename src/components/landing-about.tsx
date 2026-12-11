const steps = [
  {
    title: "Entenda",
    description: "Veja os conceitos em exemplos curtos e claros.",
  },
  {
    title: "Pratique",
    description: "Escreva código e investigue quando algo não funcionar.",
  },
  {
    title: "Construa",
    description: "Combine os fundamentos em pequenos projetos de terminal.",
  },
];

export function LandingAbout() {
  return (
    <>
      <section className="landing-section" id="recursos">
        <header className="section-heading">
          <h2>Aprenda fazendo</h2>
          <p>Entenda a ideia, teste no código e use o que aprendeu.</p>
        </header>
        <div className="learning-steps">
          {steps.map((step, index) => (
            <article key={step.title}>
              <span>0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
        <section className="project-feature" id="projeto">
          <div>
            <span className="section-label">PROJETO PRÁTICO</span>
            <h2>Lista de tarefas no terminal</h2>
            <p>
              Comece organizando tarefas com listas e funções. Mais adiante,
              aprenda arquivos, testes e documentação para ampliar seus
              projetos.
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
