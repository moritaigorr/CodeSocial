import type { Module } from "./types";
import { defineLesson as lesson } from "./lesson-utils";

export const collectionsAlgorithms: Module = {
  title: "Coleções avançadas",
  lessons: [
    lesson(
      "Compreensões de coleções",
      "Transforme e filtre sequências com expressões concisas.",
      `precos = [10, 20, 30]\ncom_imposto = [preco * 1.1 for preco in precos]\nbaratos = [preco for preco in precos if preco < 25]\nprint(com_imposto, baratos)`,
      {
        objective:
          "Criar uma lista a partir de valores existentes, aplicando transformação ou filtro.",
        concept:
          "Uma compreensão reúne expressão, laço e, opcionalmente, condição. Ela cria outra coleção; não altera a lista original.",
        walkthrough: [
          "A expressão preco * 1.1 é calculada para cada item.",
          "O filtro mantém apenas itens abaixo de 25.",
          "A ordem acompanha a sequência de entrada.",
        ],
        practice:
          "Crie uma lista com os quadrados dos números pares entre 1 e 8.",
        answer:
          "Use [numero ** 2 for numero in range(1, 9) if numero % 2 == 0]. Para uma regra difícil de ler, prefira um loop explícito.",
        review:
          "Uma compreensão modifica a coleção original? O que a condição faz?",
        debugging:
          "Confira se a expressão vem antes do for e se o filtro vem depois de if. Um nome diferente causa NameError.",
      },
    ),
    lesson(
      "Referências, cópias e mutabilidade",
      "Entenda quando duas variáveis apontam para a mesma lista.",
      `original = ["ler", "praticar"]\nreferencia = original\ncopia = original.copy()\nreferencia.append("revisar")\nprint(original)\nprint(copia)`,
      {
        objective:
          "Prever efeitos de alterações em listas compartilhadas e fazer uma cópia rasa.",
        concept:
          "Atribuir uma lista a outro nome cria uma referência ao mesmo objeto. copy() cria uma lista nova, mas cópias aninhadas ainda compartilham os itens internos.",
        walkthrough: [
          "original e referencia apontam para a mesma lista.",
          "append() altera o objeto compartilhado.",
          "copia recebeu uma lista distinta antes da alteração.",
        ],
        practice:
          "Adicione um item a referencia e explique por que ele também aparece em original.",
        answer:
          "referencia = original não copia valores. Use original.copy() para uma cópia rasa.",
        review: "Quando copy() não basta para separar uma estrutura aninhada?",
        debugging:
          "Se uma função alterar uma lista inesperadamente, confira quais referências receberam o objeto.",
      },
    ),
  ],
};
