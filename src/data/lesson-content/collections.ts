import type { LearningContent } from "../types";

export const collectionContent: Record<string, LearningContent> = {
  "Listas e tuplas": {
    objective: "Agrupar itens em uma sequência e percorrê-los com um loop.",
    concept:
      "Listas são sequências mutáveis; tuplas são sequências imutáveis. Escolha pela necessidade de alterar os itens, não por estilo.",
    walkthrough: [
      "A lista guarda três textos em uma única variável.",
      "for visita cada elemento na ordem.",
      "tarefa recebe um elemento por vez; a tupla coordenadas pode ser consultada por índice.",
    ],
    practice:
      "Inclua uma nova tarefa e imprima a quantidade de itens com len().",
    answer:
      "append() acrescenta um item à lista. len(tarefas) retorna a quantidade atual de elementos.",
    review: "Qual é a diferença de mutabilidade entre list e tuple?",
    debugging:
      "Se houver IndexError, confira o tamanho da sequência: os índices começam em zero. Tuplas não aceitam append().",
  },
  "Dicionários e conjuntos": {
    objective:
      "Relacionar chaves a valores com dict e reconhecer valores únicos com set.",
    concept:
      "Dicionários representam associações entre chave e valor. Conjuntos guardam elementos únicos, sem prometer uma ordem de exibição.",
    walkthrough: [
      "pessoa usa textos como chaves e valores correspondentes.",
      'pessoa["nome"] busca o valor associado à chave nome.',
      "O set linguagens remove o texto repetido; len() conta os dois valores únicos.",
      "Uma chave ausente gera KeyError; get() permite definir um padrão.",
    ],
    practice:
      "Adicione a profissão ao dicionário e consulte com get() para tratar uma chave ausente.",
    answer:
      'Use pessoa["profissao"] = "estudante"; pessoa.get("idade", "não informada") evita KeyError para uma chave opcional.',
    review: "Quando um dicionário é mais útil que uma lista?",
    debugging:
      "Se uma chave não existir, use get() com um valor padrão ou confira as chaves disponíveis com pessoa.keys().",
  },
};
