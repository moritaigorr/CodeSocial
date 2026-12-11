import type { Module } from "./types";
import { defineLesson as lesson } from "./lesson-utils";

export const testingQuality: Module = {
  title: "Testes e qualidade de código",
  lessons: [
    lesson(
      "Testes automatizados com unittest",
      "Transforme comportamentos esperados em verificações repetíveis.",
      `import unittest\n\ndef dobro(valor):\n    return valor * 2\n\nclass TesteDobro(unittest.TestCase):\n    def test_valor_positivo(self):\n        self.assertEqual(dobro(3), 6)\n\nif __name__ == "__main__":\n    unittest.main()`,
      {
        objective:
          "Escrever e executar um teste unitário para um comportamento pequeno.",
        concept:
          "Um teste prepara entradas, executa a unidade e compara o resultado esperado. Testes pequenos localizam regressões; não provam que todo comportamento está correto.",
        walkthrough: [
          "dobro é a função sob teste.",
          "assertEqual compara resultado real e esperado.",
          "unittest.main() descobre e executa os testes ao rodar o arquivo.",
        ],
        practice: "Adicione testes para dobro(0) e dobro(-2).",
        answer:
          "Crie métodos test_ separados e use assertEqual(dobro(0), 0) e assertEqual(dobro(-2), -4).",
        review: "O que um teste de regressão ajuda a detectar?",
        debugging:
          "Se nenhum teste for encontrado, confira o prefixo test_ e se o arquivo foi executado com o interpretador esperado.",
      },
    ),
    lesson(
      "Depuração e logging",
      "Investigue falhas com evidências e mensagens úteis.",
      `import logging\n\nlogging.basicConfig(level=logging.INFO)\n\ndef dividir(a, b):\n    logging.info("Calculando divisão")\n    return a / b\n\ntry:\n    print(dividir(10, 0))\nexcept ZeroDivisionError:\n    logging.exception("Não foi possível dividir")`,
      {
        objective:
          "Distinguir investigação de depuração e registrar contexto sem expor dados sensíveis.",
        concept:
          "Um traceback aponta a sequência de chamadas e o ponto da falha. logging permite níveis e destinos; mensagens devem ajudar a diagnosticar sem registrar senhas ou dados privados.",
        walkthrough: [
          "INFO registra uma etapa normal.",
          "ZeroDivisionError é capturado no limite que decide como responder.",
          "exception inclui o traceback no registro.",
        ],
        practice:
          "Registre um aviso quando uma entrada estiver vazia e trate o caso de forma explícita.",
        answer:
          "Valide a entrada, use logging.warning() para o contexto e retorne ou solicite um valor válido conforme o contrato da função.",
        review:
          "Por que logging é mais apropriado que vários prints em um programa maior?",
        debugging:
          "Reproduza a falha, leia o traceback de baixo para cima e altere uma hipótese por vez.",
      },
    ),
    lesson(
      "Anotações de tipo",
      "Documente os tipos esperados sem confundir anotação com validação.",
      `def calcular_media(valores: list[float]) -> float:\n    if not valores:\n        raise ValueError("A lista não pode estar vazia")\n    return sum(valores) / len(valores)\n\nprint(calcular_media([7.0, 9.0]))`,
      {
        objective: "Adicionar anotações de entrada e retorno a uma função.",
        concept:
          "Type hints descrevem intenções e ajudam ferramentas de análise e editores. O Python não valida automaticamente esses tipos em tempo de execução.",
        walkthrough: [
          "list[float] documenta a coleção esperada.",
          "-> float indica o tipo de retorno previsto.",
          "A validação explícita continua necessária para lista vazia.",
        ],
        practice:
          "Anote uma função que recebe um nome e retorna uma saudação em texto.",
        answer:
          "Use def saudar(nome: str) -> str: e retorne uma f-string. As anotações não impedem que outro tipo seja passado em execução.",
        review:
          "Uma anotação de tipo, sozinha, rejeita uma entrada inválida em tempo de execução?",
        debugging:
          "Compare as anotações com valores reais e mensagens da ferramenta de tipos; não trate hints como validação de dados externos.",
      },
    ),
    lesson(
      "Estilo, documentação e refatoração",
      "Melhore a leitura sem alterar o comportamento observado.",
      `def total_com_desconto(preco, percentual):\n    """Retorna o preço após aplicar um percentual de desconto."""\n    fator = 1 - percentual / 100\n    return preco * fator\n\nprint(total_com_desconto(100, 15))`,
      {
        objective:
          "Usar nomes claros, docstrings e funções pequenas para tornar intenção explícita.",
        concept:
          "PEP 8 orienta convenções de estilo. Refatorar reorganiza a estrutura preservando comportamento; testes ajudam a conferir essa preservação.",
        walkthrough: [
          "O nome descreve o cálculo.",
          "A docstring explica o contrato da função.",
          "fator separa uma parte do cálculo e facilita leitura.",
        ],
        practice:
          "Refatore uma expressão longa em uma função com nome e docstring, sem mudar sua saída.",
        answer:
          "Escolha um nome que descreva o resultado, documente entradas e retorno e compare os resultados antes e depois com um teste.",
        review: "Como diferenciar refatoração de mudança de comportamento?",
        debugging:
          "Se um teste falhar durante a refatoração, compare entradas, saídas e efeitos colaterais antes de continuar.",
      },
    ),
  ],
};
