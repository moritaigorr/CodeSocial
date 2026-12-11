import type { LearningContent } from "../types";

export const functionContent: Record<string, LearningContent> = {
  "Criando funções": {
    objective: "Definir uma função reutilizável e chamá-la pelo nome.",
    concept:
      "def associa um nome a um bloco. A função só executa quando é chamada; return encerra a chamada e entrega um resultado.",
    walkthrough: [
      "def saudar(nome) declara a função e seu parâmetro.",
      "A f-string monta um texto usando o argumento recebido.",
      'print(saudar("Ana")) chama a função e exibe o retorno.',
    ],
    practice:
      "Crie uma função que receba uma cidade e retorne uma frase de boas-vindas.",
    answer:
      'Defina def boas_vindas(cidade): e retorne f"Bem-vinda a {cidade}!". Depois chame a função com um texto.',
    review: "Qual é a diferença entre definir uma função e chamar uma função?",
    debugging:
      "Se o nome da função não for reconhecido, confira se ela foi definida antes da chamada e se a grafia é idêntica.",
  },
  "Parâmetros e retornos": {
    objective:
      "Enviar mais de um valor para uma função e usar o resultado calculado.",
    concept:
      "Parâmetros nomeiam entradas que a função recebe. return envia um resultado ao ponto em que a função foi chamada.",
    walkthrough: [
      "preco e quantidade são parâmetros da função.",
      "O return calcula e devolve o produto.",
      "A chamada pode guardar esse valor ou passá-lo a outra operação.",
    ],
    practice:
      "Adapte a função para receber um desconto percentual e retornar o total após o desconto.",
    answer:
      "Calcule subtotal = preco * quantidade e retorne subtotal * (1 - desconto / 100). Documente se desconto chega como 10 ou 0.10.",
    review: "O que acontece com o resultado se você retirar o return?",
    debugging:
      "Se aparecer TypeError por argumento ausente, compare a quantidade de parâmetros com os valores enviados na chamada.",
  },
  "Projeto: lista de tarefas": {
    objective:
      "Reunir lista, função, argumento e saída em um pequeno programa de terminal.",
    concept:
      "Decompor uma ação em função nomeada torna a intenção explícita. Este exemplo mantém os dados em memória; ao encerrar o programa, eles não são persistidos.",
    walkthrough: [
      "tarefas começa como uma lista vazia.",
      "adicionar_tarefa recebe um título e altera a lista.",
      "A chamada de exemplo adiciona um item antes da impressão.",
    ],
    practice:
      "Crie uma função listar_tarefas() que exiba cada item com um loop.",
    answer:
      "Percorra tarefas dentro da nova função e use print(tarefa). Uma lista vazia não deve causar erro: o loop simplesmente não terá iterações.",
    review: "Por que esta versão perde as tarefas quando o processo termina?",
    debugging:
      "Se a lista continuar vazia, confira se adicionar_tarefa foi chamada e se o título foi enviado como argumento.",
  },
};
