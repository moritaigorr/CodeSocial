import type { Module } from "./types";
import { defineLesson as lesson } from "./lesson-utils";

export const filesErrorsModules: Module = {
  title: "Arquivos, erros e módulos",
  lessons: [
    lesson(
      "Exceções e validação de entrada",
      "Trate falhas esperadas sem esconder erros de programação.",
      `texto = "42"\ntry:\n    idade = int(texto)\nexcept ValueError:\n    print("Digite um número inteiro")\nelse:\n    print(f"Idade: {idade}")`,
      {
        objective:
          "Capturar uma exceção específica e separar sucesso de falha.",
        concept:
          "try envolve a operação arriscada; except trata o erro esperado. else roda quando não houve exceção. Evite except genérico que oculta defeitos.",
        walkthrough: [
          "int(texto) pode gerar ValueError.",
          "O except trata apenas esse formato inválido.",
          "else exibe o resultado apenas quando a conversão funcionou.",
        ],
        practice:
          "Converta uma entrada em float e mostre uma mensagem compreensível se ela não for numérica.",
        answer:
          "Coloque float(texto) em try e capture ValueError. Deixe o caminho de sucesso em else.",
        review:
          "Por que capturar ValueError é mais seguro que capturar qualquer exceção?",
        debugging:
          "Não use exceções para mascarar bugs. Leia o tipo e a linha do traceback antes de decidir o que tratar.",
      },
    ),
    lesson(
      "Arquivos de texto e caminhos",
      "Leia e grave texto com fechamento seguro do arquivo.",
      `from pathlib import Path\n\ncaminho = Path("notas.txt")\ncaminho.write_text("estudar Python\\n", encoding="utf-8")\nconteudo = caminho.read_text(encoding="utf-8")\nprint(conteudo.strip())`,
      {
        objective: "Ler e gravar texto usando pathlib e codificação explícita.",
        concept:
          "Path representa caminhos de modo portátil. Seus métodos abrem e fecham o arquivo durante a operação; para fluxos maiores, use with open(...).",
        walkthrough: [
          "Path nomeia o arquivo relativo à pasta atual.",
          "write_text grava UTF-8 e substitui o conteúdo anterior.",
          "read_text devolve uma string; strip remove a quebra final neste exemplo.",
        ],
        practice:
          "Grave duas linhas e leia o arquivo de volta, preservando a quebra entre elas.",
        answer: `Passe uma string com \\n entre as linhas e use encoding="utf-8" tanto ao gravar quanto ao ler.`,
        review:
          "O que acontece se write_text for chamado novamente no mesmo caminho?",
        debugging:
          "FileNotFoundError pode indicar diretório inexistente; confira o caminho e a pasta de trabalho do processo.",
      },
    ),
    lesson(
      "JSON e CSV",
      "Escolha um formato de arquivo adequado a objetos ou tabelas.",
      `import json\n\ntarefa = {"titulo": "Estudar", "concluida": False}\ntexto = json.dumps(tarefa, ensure_ascii=False)\nrestaurada = json.loads(texto)\nprint(restaurada["titulo"])`,
      {
        objective:
          "Serializar e reconstruir dados simples em JSON e reconhecer CSV como formato tabular.",
        concept:
          "JSON preserva estruturas como objetos, listas, números e booleanos. CSV representa linhas e colunas; use o módulo csv para lidar com delimitadores e aspas corretamente.",
        walkthrough: [
          "dumps converte o dicionário em texto JSON.",
          "ensure_ascii=False mantém caracteres acentuados legíveis.",
          "loads reconstrói um dicionário Python.",
        ],
        practice:
          "Converta uma lista de duas tarefas em JSON e reconstrua a lista.",
        answer:
          "Use json.dumps(lista, ensure_ascii=False) e depois json.loads(texto). Para tabelas CSV, prefira csv.DictReader/DictWriter.",
        review: "Quando CSV representa melhor os dados que JSON?",
        debugging:
          "JSON inválido gera JSONDecodeError. Strings precisam de aspas duplas no formato JSON; não use eval().",
      },
    ),
    lesson(
      "Módulos, imports e ambientes virtuais",
      "Divida o programa e isole suas dependências.",
      `# arquivo calculos.py\ndef dobro(valor):\n    return valor * 2\n\n# em outro arquivo\nfrom calculos import dobro\nprint(dobro(5))\n\n# terminal: python -m venv .venv`,
      {
        objective:
          "Importar funções de um módulo próprio e entender a função de um ambiente virtual.",
        concept:
          "Um arquivo .py pode ser importado como módulo. Ambientes virtuais isolam pacotes de um projeto; o comando para ativá-los varia entre Windows, macOS e Linux.",
        walkthrough: [
          "calculos.py define uma função reutilizável.",
          "from calculos import dobro traz o nome para o segundo arquivo.",
          "venv cria um ambiente isolado, mas não instala dependências por si só.",
        ],
        practice:
          "Crie um módulo conversoes.py com uma função e importe-a em outro arquivo.",
        answer:
          "Mantenha os arquivos em local importável, defina a função e importe pelo nome sem a extensão .py.",
        review: "Qual problema um ambiente virtual ajuda a evitar?",
        debugging:
          "ModuleNotFoundError pode indicar nome/pasta incorretos ou ambiente virtual diferente daquele em que o pacote foi instalado.",
      },
    ),
  ],
};
