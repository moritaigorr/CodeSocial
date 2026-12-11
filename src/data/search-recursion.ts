import type { Module } from "./types";
import { defineLesson as lesson } from "./lesson-utils";

export const searchRecursion: Module = {
  title: "Busca e recursão",
  lessons: [
    lesson(
      "Busca e ordenação",
      "Escolha operações de busca e ordenação adequadas ao problema.",
      `notas = [7, 4, 9, 6]\nencontrada = 9 in notas\nordenadas = sorted(notas)\nprint(encontrada, ordenadas)`,
      {
        objective:
          "Usar busca linear e ordenação padrão e comparar seus custos em linhas gerais.",
        concept:
          "in percorre uma lista até encontrar o valor ou chegar ao fim: O(n). sorted() não altera a entrada e tem custo geral O(n log n).",
        walkthrough: [
          "in responde com um booleano.",
          "sorted(notas) devolve uma nova lista crescente.",
          "A lista original permanece intacta.",
        ],
        practice: "Ordene palavras pelo tamanho usando sorted(lista, key=len).",
        answer:
          "Passe key=len a sorted. Se precisar desempatar palavras de mesmo tamanho, defina uma chave composta.",
        review:
          "Qual operação percorre elementos até encontrar uma correspondência?",
        debugging:
          "Se a lista original mudou, procure list.sort(), que altera a própria lista; sorted() retorna outra.",
      },
    ),
    lesson(
      "Recursão e custo de algoritmos",
      "Reconheça caso-base, chamada recursiva e crescimento do trabalho.",
      `def fatorial(n):\n    if n < 0:\n        raise ValueError("n deve ser não negativo")\n    if n <= 1:\n        return 1\n    return n * fatorial(n - 1)\n\nprint(fatorial(4))`,
      {
        objective: "Ler uma função que reduz o problema a uma instância menor.",
        concept:
          "Recursão precisa de caso-base e progresso rumo a ele. Para n não negativo, esta função faz O(n) chamadas e usa O(n) espaço na pilha.",
        walkthrough: [
          "fatorial(4) chama fatorial(3), 2 e 1.",
          "O caso-base retorna 1 e encerra as chamadas.",
          "Os retornos se multiplicam: 4 × 3 × 2 × 1.",
        ],
        practice: "Trace fatorial(3) e identifique quantas chamadas acontecem.",
        answer:
          "As chamadas são 3, 2 e 1. A última retorna 1; depois os resultados são 2 e 6.",
        review: "Quais duas propriedades evitam recursão sem fim?",
        debugging:
          "RecursionError costuma indicar caso-base ausente ou argumento que não se aproxima dele.",
      },
    ),
  ],
};
