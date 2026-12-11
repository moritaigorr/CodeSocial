import type { Module } from "./types";

export const foundations: Module = {
  title: "Fundamentos",
  lessons: [
    {
      title: "O que é Python e como instalar",
      codeKind: "terminal",
      summary:
        "Conheça a linguagem, prepare seu ambiente e entenda como executar um arquivo Python.",
      code: "python --version\npython primeiro_programa.py",
    },
    {
      title: "Seu primeiro programa",
      summary:
        "Escreva suas primeiras instruções e veja como o Python executa o código em sequência.",
      code: 'print("Olá, mundo!")\nprint("Meu primeiro programa")',
    },
    {
      title: "Variáveis e tipos de dados",
      summary:
        "Entenda o que são variáveis, como armazenar dados e conheça os principais tipos de Python.",
      code: '# Variáveis e tipos de dados em Python\n\nnome = "Ana"\nidade = 25\naltura = 1.68\nestudando = True\n\nprint(f"Nome: {nome}")\nprint(f"Idade: {idade}")\nprint(f"Altura: {altura}")\nprint(f"Estudando Python: {estudando}")',
    },
    {
      title: "Operadores em Python",
      summary:
        "Faça cálculos e compare valores usando operadores aritméticos e de comparação.",
      code: 'preco = 45.90\nquantidade = 2\ntotal = preco * quantidade\n\nprint(f"Total: R$ {total:.2f}")\nprint(preco > 40)',
    },
    {
      title: "Entrada e saída de dados",
      summary:
        "Receba informações de uma pessoa e apresente respostas personalizadas.",
      code: 'nome = input("Como você se chama? ")\nprint(f"Boas-vindas, {nome}!")',
    },
  ],
};
