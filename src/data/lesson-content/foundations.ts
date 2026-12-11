import type { LearningContent } from "../types";

export const foundationContent: Record<string, LearningContent> = {
  "O que é Python e como instalar": {
    objective:
      "Preparar o ambiente e reconhecer como iniciar um programa Python.",
    concept:
      "Python é uma linguagem interpretada: você escreve instruções e o interpretador as lê e executa. No terminal, python --version confere a instalação; em alguns ambientes o comando é python3 ou py.",
    walkthrough: [
      "python --version mostra qual interpretador responde ao comando.",
      "python primeiro_programa.py pede ao interpretador para executar esse arquivo.",
    ],
    practice:
      "Confira a versão instalada e diga, com suas palavras, o que cada comando faz.",
    answer:
      "O primeiro comando consulta a versão; o segundo executa o arquivo indicado. Se python não for reconhecido, confira se o ambiente usa python3 ou py. O arquivo precisa existir na pasta atual ou ter um caminho válido.",
    review:
      "Sem consultar a aula, explique a diferença entre escrever um arquivo e executá-lo.",
    debugging:
      "Se python não for reconhecido, tente python3 ou py e confira se Python está instalado e disponível no PATH.",
  },
  "Seu primeiro programa": {
    objective:
      "Escrever instruções em sequência e produzir uma saída com print().",
    concept:
      "O Python executa estas linhas de cima para baixo. print() recebe um valor e o apresenta na saída; textos precisam estar entre aspas.",
    walkthrough: [
      "A primeira chamada exibe o texto Olá, mundo!.",
      "A segunda chamada roda depois e exibe outra linha.",
    ],
    practice:
      "Adicione uma terceira chamada print() com algo que você quer aprender a programar.",
    answer:
      'Uma nova linha como print("Quero aprender Python") aparece depois das duas saídas existentes.',
    review:
      "Preveja a ordem de saída antes de executar um programa com três chamadas print().",
    debugging:
      "Se aparecer SyntaxError, confira se cada texto tem aspas de abertura e fechamento e se os parênteses estão completos.",
  },
  "Variáveis e tipos de dados": {
    objective:
      "Guardar valores em nomes e distinguir texto, inteiros, decimais e booleanos.",
    concept:
      "Uma atribuição associa um nome a um valor. O tipo informa quais operações fazem sentido: str para texto, int para inteiros, float para decimais e bool para verdadeiro/falso.",
    walkthrough: [
      "nome recebe texto entre aspas; idade recebe um inteiro.",
      "altura recebe um float e estudando recebe True.",
      "As f-strings inserem os valores dentro do texto exibido.",
    ],
    practice:
      "Crie variáveis para cidade e ano, depois mostre ambas usando uma f-string.",
    answer:
      'Use nomes descritivos, por exemplo cidade = "Recife" e ano = 2026; então print(f"{cidade} — {ano}").',
    review:
      "Sem olhar o exemplo, cite os quatro tipos e um valor correspondente para cada um.",
    debugging:
      "NameError geralmente indica um nome digitado diferente do nome atribuído. Python diferencia maiúsculas de minúsculas.",
  },
};
