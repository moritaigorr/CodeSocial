import type { Module } from "./types";
import { defineLesson as lesson } from "./lesson-utils";

export const apisDatabases: Module = {
  title: "APIs e bancos de dados",
  lessons: [
    lesson(
      "HTTP e APIs REST",
      "Entenda requisições, respostas e códigos de status.",
      `from urllib.request import Request, urlopen\n\nrequisicao = Request(\n    "https://example.com/dados",\n    headers={"Accept": "application/json"},\n)\n\n# Exemplo didático: execute apenas com uma API adequada.\n# with urlopen(requisicao, timeout=5) as resposta:\n#     print(resposta.status)`,
      {
        objective:
          "Reconhecer o ciclo requisição/resposta e os limites de um cliente HTTP.",
        concept:
          "Uma API HTTP define recursos, métodos e formatos. Códigos 2xx indicam sucesso, 4xx problemas na requisição e 5xx falha no servidor. A URL de exemplo não é uma API real.",
        walkthrough: [
          "Request descreve uma chamada e seu cabeçalho Accept.",
          "urlopen envia a requisição e pode falhar por rede ou protocolo.",
          "Timeout limita quanto tempo esperar; respostas também precisam ser fechadas.",
        ],
        practice:
          "Explique que status você esperaria para recurso inexistente e para falha no servidor.",
        answer:
          "404 é um exemplo comum de recurso inexistente (4xx); 500 é erro interno do servidor (5xx). APIs podem definir outros códigos válidos.",
        review: "Por que uma chamada de rede precisa de timeout?",
        debugging:
          "Trate erros de rede e status HTTP com mensagens úteis; não repita chamadas sem limite nem exponha tokens nos logs.",
      },
    ),
    lesson(
      "JSON, configuração e validação",
      "Interprete respostas externas e valide os dados antes de usar.",
      `import json\nimport os\n\nresposta = '{"itens": [{"nome": "livro"}]}'\ndados = json.loads(resposta)\nitens = dados.get("itens", [])\ntoken = os.environ.get("API_TOKEN")\n\nif not isinstance(itens, list):\n    raise ValueError("Formato inesperado")\nprint(itens[0]["nome"])`,
      {
        objective:
          "Decodificar JSON e verificar sua estrutura antes de acessar campos.",
        concept:
          "JSON válido ainda pode ter formato diferente do esperado. Valide tipos e campos obrigatórios na fronteira do sistema; leia configuração sensível de variáveis de ambiente, não de código versionado.",
        walkthrough: [
          "loads pode falhar se o texto não for JSON válido.",
          "get fornece padrão para chave opcional.",
          "A verificação de lista valida uma parte do contrato antes do uso.",
        ],
        practice:
          "Verifique se o primeiro item também é um dicionário e contém nome.",
        answer: `Confira se itens não está vazio, se itens[0] é dict e se "nome" existe antes de acessar. Em produção, valide cada item e trate o erro na fronteira.`,
        review: "Por que JSON parseável não significa dado confiável?",
        debugging:
          "KeyError e TypeError apontam suposições incorretas sobre campos ou tipos recebidos; examine a estrutura real com segurança.",
      },
    ),
    lesson(
      "SQLite e consultas seguras",
      "Consulte dados relacionais com parâmetros SQL.",
      `from contextlib import closing\nimport sqlite3\n\nwith closing(sqlite3.connect(":memory:")) as conexao:\n    with conexao:\n        conexao.execute("CREATE TABLE tarefa (titulo TEXT)")\n        conexao.execute("INSERT INTO tarefa VALUES (?)", ("Estudar",))\n        linhas = conexao.execute("SELECT titulo FROM tarefa").fetchall()\n        print(linhas)`,
      {
        objective:
          "Criar uma tabela simples e enviar valores como parâmetros SQL.",
        concept:
          "SQLite é um banco relacional local. Placeholders separam valores do comando SQL e evitam montar consultas com concatenação de entrada externa.",
        walkthrough: [
          "connect abre um banco em memória para este exemplo.",
          "execute cria tabela e insere um valor com placeholder ?.",
          "fetchall retorna as linhas da consulta.",
        ],
        practice: "Adicione uma coluna concluida e selecione título e estado.",
        answer:
          "Declare concluida como INTEGER e inclua o campo no INSERT e SELECT. Para valores booleanos, defina um mapeamento claro entre bool e 0/1.",
        review: "Por que passar parâmetros em vez de concatenar texto SQL?",
        debugging:
          "Confira nomes de tabela/coluna e a quantidade de placeholders e valores enviados.",
      },
    ),
    lesson(
      "Persistência e operações CRUD",
      "Organize criar, consultar, atualizar e remover registros.",
      `from contextlib import closing\nimport sqlite3\n\nwith closing(sqlite3.connect("tarefas.db")) as conexao:\n    with conexao:\n        conexao.execute(\n            "CREATE TABLE IF NOT EXISTS tarefas "\n            "(id INTEGER PRIMARY KEY, titulo TEXT, feita INTEGER)"\n        )\n        conexao.execute(\n            "INSERT INTO tarefas (titulo, feita) VALUES (?, ?)",\n            ("Revisar", 0),\n        )`,
      {
        objective:
          "Reconhecer operações CRUD e usar uma transação simples com o context manager da conexão.",
        concept:
          "CRUD significa criar, consultar, atualizar e excluir. O bloco with da conexão confirma alterações se terminar bem e faz rollback se ocorrer exceção não tratada.",
        walkthrough: [
          "CREATE TABLE IF NOT EXISTS permite preparar o esquema repetidamente.",
          "INSERT cria uma linha com valores vinculados.",
          "closing fecha a conexão; o bloco interno gerencia commit e rollback.",
        ],
        practice:
          "Escreva uma consulta SELECT para listar as tarefas ainda não concluídas.",
        answer:
          "Use SELECT id, titulo FROM tarefas WHERE feita = ? e passe (0,) como parâmetro.",
        review: "Quais quatro ações formam CRUD?",
        debugging:
          "Faça backup antes de alterações destrutivas; verifique WHERE em UPDATE/DELETE para evitar mudar todas as linhas.",
      },
    ),
  ],
};
