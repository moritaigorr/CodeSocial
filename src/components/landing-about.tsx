const steps = ["Estude", "Pratique", "Construa"];
const descriptions = [
  "Entenda um conceito por vez: para que serve, como funciona e em que situações usar. Acompanhe exemplos comentados antes de escrever seu próprio código.",
  "Altere os exemplos, experimente entradas diferentes e investigue mensagens de erro. Ao avançar, transforme esses casos em testes para conferir o comportamento.",
  "Evolua um projeto em etapas: comece com comandos simples, depois organize os dados, divida o código e verifique cada recurso antes de seguir.",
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
      <section className="landing-section landing-screen-section" id="recursos">
        <header className="section-heading">
          <h2>Como funciona</h2>
          <p>
            Estude um conceito, experimente no código e aplique o que aprendeu
            em um projeto que cresce junto com você.
          </p>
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
              Você vai criar uma aplicação para adicionar, listar, editar,
              concluir e remover tarefas. Depois, vai incluir categorias,
              prioridades, prazos, busca e filtros. Os dados poderão ser salvos
              primeiro em JSON e depois em SQLite. No percurso, o código será
              dividido em módulos, protegido com validações e testes
              automatizados, e acompanhado de type hints e documentação.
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
