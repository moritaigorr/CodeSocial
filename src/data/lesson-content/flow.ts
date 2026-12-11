import type { LearningContent } from "../types";

export const flowContent: Record<string, LearningContent> = {
  "Operadores em Python": {
    objective:
      "Combinar valores com operadores e guardar o resultado de uma expressão.",
    concept:
      "Operadores aritméticos calculam valores. A ordem das operações importa; parênteses deixam a intenção explícita. Comparações produzem bool.",
    walkthrough: [
      "preco * quantidade multiplica os dois números.",
      "total guarda o resultado calculado.",
      "A especificação .2f formata o valor com duas casas decimais.",
      "preco > 40 compara valores e resulta em True ou False.",
    ],
    practice: "Mude a quantidade para 3 e estime o total antes de calcular.",
    answer:
      "45.90 × 3 = 137.70. A formatação :.2f mantém duas casas na saída, mas não arredonda o valor original da variável.",
    review:
      "Explique por que total é calculado antes de ser interpolado na f-string.",
    debugging:
      "Use = para atribuir e == para comparar igualdade. Quando o resultado parecer estranho, imprima cada valor intermediário.",
  },
  "Entrada e saída de dados": {
    objective: "Receber texto digitado e reutilizá-lo na resposta do programa.",
    concept:
      "input() mostra uma pergunta e retorna o que foi digitado como str. Mesmo que a pessoa digite números, a conversão para int ou float precisa ser explícita.",
    walkthrough: [
      "A chamada input() pausa para receber uma resposta.",
      "O texto retornado fica associado ao nome nome.",
      "A f-string usa esse valor para compor a saudação.",
    ],
    practice:
      "Peça o nome e a cidade da pessoa e exiba uma frase com as duas respostas.",
    answer:
      "Guarde cada input() em uma variável e use as duas na mesma f-string. Para calcular com entrada numérica, converta com int() ou float().",
    review:
      "Que tipo input() retorna? Como você transformaria a resposta em um inteiro?",
    debugging:
      "Se uma operação numérica gerar TypeError, converta o texto de input() com int() ou float() antes do cálculo.",
  },
  "Decisões com if e else": {
    objective:
      "Usar uma condição para selecionar entre dois caminhos de execução.",
    concept:
      "if avalia uma expressão booleana. O bloco indentado roda quando a condição é verdadeira; else cobre o outro caso.",
    walkthrough: [
      "temperatura > 25 produz True ou False.",
      "Os dois-pontos iniciam o bloco associado ao if.",
      "A indentação marca quais instruções pertencem a cada caminho.",
    ],
    practice:
      "Troque o limite para 30 e preveja a mensagem exibida para temperatura = 28.",
    answer:
      "28 > 30 é falso, então o bloco de else é executado e aparece a mensagem de dia agradável.",
    review:
      "Descreva o que acontece quando uma condição de if resulta em False.",
    debugging:
      "Se o bloco não rodar como esperado, confira a condição, os dois-pontos e se as linhas do bloco têm a mesma indentação.",
  },
  "Repetições com for e while": {
    objective:
      "Escolher entre percorrer valores conhecidos com for ou repetir até uma condição mudar com while.",
    concept:
      "for percorre uma sequência conhecida. while repete enquanto a condição for verdadeira; atualize o estado no bloco para evitar um loop infinito.",
    walkthrough: [
      "range(1, 4) gera 1, 2 e 3; o limite final não entra na sequência.",
      "O segundo loop continua enquanto tentativas for menor que 3.",
      "tentativas += 1 muda o estado e aproxima a condição de False.",
    ],
    practice:
      "Reescreva a contagem de 1 a 5 com while e confirme que ela termina.",
    answer:
      "Inicie numero = 1; enquanto numero <= 5, exiba o valor e incremente numero. Sem o incremento, a condição nunca muda.",
    review:
      "Quando for é mais direto que while? O que precisa mudar para while terminar?",
    debugging:
      "Se while nunca terminar, verifique se a variável usada na condição muda dentro do loop e se o limite está correto.",
  },
};
