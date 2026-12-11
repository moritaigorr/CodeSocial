import type { Module } from "./types";
import { defineLesson as lesson } from "./lesson-utils";

export const objectsLanguage: Module = {
  title: "Objetos e recursos da linguagem",
  lessons: [
    lesson(
      "Classes, instâncias e métodos",
      "Modele dados relacionados com estado e comportamento.",
      `class Tarefa:\n    def __init__(self, titulo):\n        self.titulo = titulo\n        self.concluida = False\n\n    def concluir(self):\n        self.concluida = True\n\ntarefa = Tarefa("Estudar")\ntarefa.concluir()`,
      {
        objective:
          "Definir uma classe simples e criar instâncias independentes.",
        concept:
          "A classe descreve atributos e métodos; cada instância guarda seu próprio estado. self referencia a instância atual. Use classes quando estado e operações relacionadas formarem um conceito útil.",
        walkthrough: [
          "__init__ configura cada novo objeto.",
          "self.titulo e self.concluida pertencem à instância.",
          "concluir altera somente a tarefa chamada.",
        ],
        practice:
          "Adicione um método que retorne uma descrição com título e estado.",
        answer:
          "Defina descricao(self) e retorne uma f-string que use self.titulo e self.concluida.",
        review: "Qual diferença entre a classe Tarefa e tarefa?",
        debugging:
          "Se todos os objetos compartilharem um valor mutável sem querer, confira se ele foi definido como atributo de classe em vez de dentro de __init__.",
      },
    ),
    lesson(
      "Composição e dataclasses",
      "Combine objetos pequenos e reduza código repetitivo de dados.",
      `from dataclasses import dataclass\n\n@dataclass\nclass Categoria:\n    nome: str\n\n@dataclass\nclass Tarefa:\n    titulo: str\n    categoria: Categoria\n\nitem = Tarefa("Ler", Categoria("Estudos"))\nprint(item.categoria.nome)`,
      {
        objective:
          "Representar uma relação entre objetos e usar dataclass para dados simples.",
        concept:
          "Composição significa um objeto usar outro como parte de seu estado. @dataclass gera métodos comuns, como inicialização e representação; não substitui decisões de modelagem.",
        walkthrough: [
          "Categoria guarda seu próprio nome.",
          "Tarefa recebe uma Categoria, sem herdar dela.",
          "Acesso encadeado chega ao nome da categoria.",
        ],
        practice:
          "Acrescente um campo prioridade à tarefa e crie uma instância com prioridade 2.",
        answer:
          "Adicione prioridade: int à dataclass e informe esse argumento ao construir Tarefa.",
        review: "Quando composição expressa melhor a relação que herança?",
        debugging:
          "TypeError ao criar dataclass costuma indicar campo obrigatório ausente ou argumento incompatível com os campos declarados.",
      },
    ),
    lesson(
      "Iteráveis, iteradores e geradores",
      "Produza valores sob demanda com yield.",
      `def contar_ate(limite):\n    numero = 1\n    while numero <= limite:\n        yield numero\n        numero += 1\n\nfor valor in contar_ate(3):\n    print(valor)`,
      {
        objective: "Criar um gerador e percorrer seus valores uma vez.",
        concept:
          "Um iterável pode fornecer um iterador; o gerador produzido por yield calcula valores sob demanda e pausa entre eles. Isso pode economizar memória para sequências grandes.",
        walkthrough: [
          "A chamada retorna um gerador sem percorrer o loop todo.",
          "Cada avanço executa até o próximo yield.",
          "Ao terminar, o iterador não reinicia sozinho.",
        ],
        practice:
          "Faça um gerador que produza os quadrados de 1 até um limite.",
        answer:
          "Use um for em range(1, limite + 1) e aplique yield numero ** 2 em cada passo.",
        review: "Por que um gerador pode consumir menos memória que uma lista?",
        debugging:
          "Se uma segunda passagem não produzir valores, lembre que geradores são iteradores de uso único; crie outro ou materialize com list().",
      },
    ),
    lesson(
      "Protocolos e gerenciadores de contexto",
      "Entenda contratos de comportamento e recursos com ciclo de vida.",
      `from contextlib import contextmanager\n\n@contextmanager\ndef recurso(nome):\n    print(f"abrindo {nome}")\n    try:\n        yield nome\n    finally:\n        print(f"fechando {nome}")\n\nwith recurso("arquivo") as valor:\n    print(valor)`,
      {
        objective:
          "Reconhecer o contrato de um context manager e o papel de __enter__/__exit__.",
        concept:
          "with garante a etapa de encerramento mesmo se o bloco falhar. O protocolo de contexto define esse comportamento; contextmanager adapta uma função com yield. Protocol, da tipagem, descreve interfaces estruturais sem exigir herança.",
        walkthrough: [
          "A primeira parte prepara o recurso.",
          "yield entrega o valor ao bloco with.",
          "finally executa a limpeza inclusive se o bloco levantar exceção.",
        ],
        practice:
          "Adapte o exemplo para mostrar uma mensagem no início e no fim de uma operação.",
        answer:
          "Mantenha a limpeza em finally; assim ela acontece nos caminhos normal e excepcional.",
        review: "O que with garante ao sair do bloco?",
        debugging:
          "Se a limpeza não acontece, verifique se ela está depois do yield e dentro de finally.",
      },
    ),
  ],
};
