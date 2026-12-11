import { useState } from "react";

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

export function FaqAccordion() {
  const [expanded, setExpanded] = useState<number[]>([]);

  return questions.map(([question, answer], index) => {
    const isExpanded = expanded.includes(index);
    const answerId = `faq-answer-${index}`;
    return (
      <section className="faq-item" key={question}>
        <button
          className="faq-question"
          aria-expanded={isExpanded}
          aria-controls={answerId}
          onClick={() =>
            setExpanded((items) =>
              isExpanded
                ? items.filter((item) => item !== index)
                : [...items, index],
            )
          }
        >
          {question}
          <span className="faq-chevron" aria-hidden="true">
            ⌄
          </span>
        </button>
        <div
          className={`faq-answer${isExpanded ? " is-open" : ""}`}
          id={answerId}
          aria-hidden={!isExpanded}
        >
          <div className="faq-answer-inner">
            <p>{answer}</p>
          </div>
        </div>
      </section>
    );
  });
}
