import type { Module } from "./types";
import { defineLesson as lesson } from "./lesson-utils";

export const packagingDelivery: Module = {
  title: "Empacotamento e entrega",
  lessons: [
    lesson(
      "Estrutura de projeto e dependências",
      "Prepare um projeto reproduzível com ambiente isolado.",
      `from pathlib import Path\n\nestrutura = [\n    "pyproject.toml",\n    "README.md",\n    "src/tarefas/__init__.py",\n    "tests/",\n]\n\nfor caminho in estrutura:\n    print(caminho)`,
      {
        objective:
          "Reconhecer arquivos centrais de um projeto Python instalável.",
        concept:
          "pyproject.toml registra metadados e configuração das ferramentas. Um ambiente virtual isola dependências; instalação editável é útil durante desenvolvimento e requer configuração válida do projeto.",
        walkthrough: [
          "src separa código do diretório raiz.",
          "README explica instalação e uso.",
          "O comando pip depende de um backend e metadados declarados no projeto.",
        ],
        practice:
          "Descreva onde colocaria código, testes, dependências e instruções de uso.",
        answer:
          "Código fica no pacote em src; testes em tests; metadados e dependências em pyproject.toml; instruções em README.md.",
        review: "Qual vantagem prática de registrar dependências do projeto?",
        debugging:
          "Se a instalação editável falhar, leia os metadados do projeto e a mensagem do backend; não presuma que todo pyproject está completo.",
      },
    ),
    lesson(
      "Interfaces de terminal com argparse",
      "Receba opções e argumentos com validação consistente.",
      `import argparse\n\nparser = argparse.ArgumentParser()\nparser.add_argument("titulo")\nparser.add_argument("--prioridade", type=int, default=2)\nargs = parser.parse_args()\n\nprint(args.titulo)\nprint(args.prioridade)`,
      {
        objective:
          "Criar uma interface simples de linha de comando com argumento posicional e opção tipada.",
        concept:
          "argparse interpreta argumentos, gera ajuda automaticamente e informa erros de uso. A interface é um contrato: nomes, tipos, padrões e códigos de saída precisam ser considerados.",
        walkthrough: [
          "titulo é obrigatório e posicional.",
          "--prioridade é opcional e convertida para int.",
          "parse_args valida a chamada antes do programa usar os valores.",
        ],
        practice: "Adicione --concluida como uma opção booleana de ação.",
        answer: `Use parser.add_argument("--concluida", action="store_true"); então args.concluida será True quando a opção aparecer.`,
        review: "O que argparse oferece além de guardar texto digitado?",
        debugging:
          "Execute com --help e teste valores ausentes ou inválidos para entender o contrato da interface.",
      },
    ),
    lesson(
      "Documentação, build e publicação",
      "Prepare um artefato e documente como outra pessoa pode usá-lo.",
      `# checklist de entrega\n# 1. valide testes e qualidade\n# 2. descreva instalação no README\n# 3. configure pyproject.toml\n# 4. gere um build com ferramenta escolhida\n# 5. inspecione os arquivos gerados\n\n# Exemplo após instalar a ferramenta: \n# python -m build`,
      {
        objective:
          "Entender o fluxo de verificação, build e inspeção antes de distribuir um pacote.",
        concept:
          "Build transforma o projeto em artefatos distribuíveis. Publicar é uma decisão separada; revise metadados, licença, arquivos incluídos, dependências e credenciais antes de enviar a qualquer índice.",
        walkthrough: [
          "Testes verificam comportamentos importantes.",
          "README explica instalação, configuração e uso.",
          "O artefato gerado deve ser inspecionado antes de distribuir.",
        ],
        practice:
          "Monte uma lista de verificação para alguém instalar e executar seu projeto do zero.",
        answer:
          "Inclua versão de Python, criação do ambiente, instalação, configuração, comando de execução, testes e como reportar problemas.",
        review: "Por que gerar um pacote e publicá-lo são etapas distintas?",
        debugging:
          "Se arquivos faltarem no pacote, confira a configuração de build e inspecione o conteúdo do artefato antes de distribuir.",
      },
    ),
  ],
};
