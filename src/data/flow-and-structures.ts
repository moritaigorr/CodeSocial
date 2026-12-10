import type { Module } from "./types";

export const flowAndStructures: Module[] = [
  {
    title: "Controle de fluxo",
    lessons: [
      {
        title: "Decisões com if e else",
        summary:
          "Use condições para escolher qual caminho seu programa deve seguir.",
        code: 'temperatura = 28\n\nif temperatura > 25:\n    print("Está um dia quente")\nelse:\n    print("Está um dia agradável")',
      },
      {
        title: "Repetições com for e while",
        summary:
          "Repita instruções com controle e percorra sequências de dados.",
        code: 'for numero in range(1, 4):\n    print(f"Etapa {numero}")',
      },
    ],
  },
  {
    title: "Estruturas de dados",
    lessons: [
      {
        title: "Listas e tuplas",
        summary:
          "Agrupe valores e escolha a estrutura certa para cada coleção.",
        code: 'tarefas = ["estudar", "praticar", "revisar"]\nfor tarefa in tarefas:\n    print(tarefa)',
      },
      {
        title: "Dicionários e conjuntos",
        summary: "Organize informações relacionadas com chaves e valores.",
        code: 'pessoa = {"nome": "Ana", "cidade": "Recife"}\nprint(pessoa["nome"])',
      },
    ],
  },
];
