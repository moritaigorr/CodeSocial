const steps = ["Estude", "Pratique", "Construa"];
const descriptions = [
  "Entenda os conceitos com exemplos.",
  "Experimente no código e investigue erros.",
  "Aplique o que aprendeu em um projeto.",
];
const questions = [
  ["O curso é gratuito?", "Sim. O projeto é 100% gratuito."],
  [
    "Preciso saber programar?",
    "Não. O conteúdo começa pelos fundamentos de Python.",
  ],
  ["Por onde começo?", "Abra o curso e siga as aulas na ordem dos módulos."],
  [
    "O que vou aprender?",
    "As aulas disponíveis ensinam fundamentos, controle de fluxo, estruturas de dados e funções. A trilha também apresenta as próximas etapas planejadas até tópicos avançados.",
  ],
  [
    "Preciso instalar Python?",
    "Sim. A primeira aula mostra como preparar o ambiente e executar um arquivo Python.",
  ],
  [
    "O curso já está completo do básico ao avançado?",
    "Ainda não. As aulas publicadas cobrem os fundamentos iniciais; o restante da trilha é o plano de conteúdo que será desenvolvido.",
  ],
  [
    "Qual projeto vou desenvolver?",
    "O conteúdo atual introduz uma lista de tarefas no terminal. O roteiro propõe evoluí-la para um gerenciador mais completo, com salvamento de dados, testes e documentação.",
  ],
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
      <section className="landing-section faq-section" id="faq">
        <header className="section-heading">
          <h2>Dúvidas frequentes</h2>
          <p>Informações para começar a estudar.</p>
        </header>
        <div className="faq-content">
          <figure className="faq-illustration" aria-hidden="true">
            <img src="/pyra-learning-faq.png" alt="" />
          </figure>
          <div className="faq-list">
            {questions.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
