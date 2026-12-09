export type Lesson = {
  title: string
  summary: string
  code: string
}

export type Module = {
  title: string
  lessons: Lesson[]
}

// Conteúdo organizado em módulos para manter um padrão ao ampliar o curso.
export const modules: Module[] = [
  {
    title: 'Fundamentos',
    lessons: [
      { title: 'O que é Python e como instalar', summary: 'Conheça a linguagem, prepare seu ambiente e entenda como executar um arquivo Python.', code: 'python --version\npython primeiro_programa.py' },
      { title: 'Seu primeiro programa', summary: 'Escreva suas primeiras instruções e veja como o Python executa o código em sequência.', code: 'print("Olá, mundo!")\nprint("Meu primeiro programa")' },
      { title: 'Variáveis e tipos de dados', summary: 'Entenda o que são variáveis, como armazenar dados e conheça os principais tipos de Python.', code: '# Variáveis e tipos de dados em Python\n\nnome = "Ana"\nidade = 25\naltura = 1.68\nestudando = True\n\nprint(f"Nome: {nome}")\nprint(f"Idade: {idade}")\nprint(f"Altura: {altura}")\nprint(f"Estudando Python: {estudando}")' },
      { title: 'Operadores em Python', summary: 'Faça cálculos e compare valores usando operadores aritméticos e de comparação.', code: 'preco = 45.90\nquantidade = 2\ntotal = preco * quantidade\n\nprint(f"Total: R$ {total:.2f}")' },
      { title: 'Entrada e saída de dados', summary: 'Receba informações de uma pessoa e apresente respostas personalizadas.', code: 'nome = input("Como você se chama? ")\nprint(f"Boas-vindas, {nome}!")' },
    ],
  },
  {
    title: 'Controle de fluxo',
    lessons: [
      { title: 'Decisões com if e else', summary: 'Use condições para escolher qual caminho seu programa deve seguir.', code: 'temperatura = 28\n\nif temperatura > 25:\n    print("Está um dia quente")\nelse:\n    print("Está um dia agradável")' },
      { title: 'Repetições com for e while', summary: 'Repita instruções com controle e percorra sequências de dados.', code: 'for numero in range(1, 4):\n    print(f"Etapa {numero}")' },
    ],
  },
  {
    title: 'Estruturas de dados',
    lessons: [
      { title: 'Listas e tuplas', summary: 'Agrupe valores e escolha a estrutura certa para cada coleção.', code: 'tarefas = ["estudar", "praticar", "revisar"]\nfor tarefa in tarefas:\n    print(tarefa)' },
      { title: 'Dicionários e conjuntos', summary: 'Organize informações relacionadas com chaves e valores.', code: 'pessoa = {"nome": "Ana", "cidade": "Recife"}\nprint(pessoa["nome"])' },
    ],
  },
  {
    title: 'Funções',
    lessons: [
      { title: 'Criando funções', summary: 'Dê nomes a blocos reutilizáveis e mantenha o código fácil de entender.', code: 'def saudar(nome):\n    return f"Olá, {nome}!"\n\nprint(saudar("Ana"))' },
      { title: 'Parâmetros e retornos', summary: 'Envie dados para funções e devolva resultados para o programa.', code: 'def calcular_total(preco, quantidade):\n    return preco * quantidade' },
    ],
  },
  {
    title: 'Projetos',
    lessons: [
      { title: 'Projeto: lista de tarefas', summary: 'Junte os fundamentos em uma aplicação de terminal para organizar tarefas.', code: 'tarefas = []\n\ndef adicionar_tarefa(titulo):\n    tarefas.append(titulo)\n\nadicionar_tarefa("Praticar Python")\nprint(tarefas)' },
    ],
  },
]

export const allLessons = modules.flatMap((module) => module.lessons)
