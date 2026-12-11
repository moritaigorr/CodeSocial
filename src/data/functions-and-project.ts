import type { Module } from "./types";

export const functionsAndProject: Module[] = [
  {
    title: "Funções",
    lessons: [
      {
        title: "Criando funções",
        summary:
          "Dê nomes a blocos reutilizáveis e mantenha o código fácil de entender.",
        code: 'def saudar(nome):\n    return f"Olá, {nome}!"\n\nprint(saudar("Ana"))',
      },
      {
        title: "Parâmetros e retornos",
        summary:
          "Envie dados para funções e devolva resultados para o programa.",
        code: "def calcular_total(preco, quantidade):\n    return preco * quantidade\n\ntotal = calcular_total(45.90, 2)\nprint(total)",
      },
    ],
  },
  {
    title: "Projetos",
    lessons: [
      {
        title: "Projeto: lista de tarefas",
        summary:
          "Junte os fundamentos em uma aplicação de terminal para organizar tarefas.",
        code: 'tarefas = []\n\ndef adicionar_tarefa(titulo):\n    tarefas.append(titulo)\n\nadicionar_tarefa("Praticar Python")\nprint(tarefas)',
      },
    ],
  },
];
