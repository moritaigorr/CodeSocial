# Plano curricular de Python: do básico ao avançado

Este roteiro organiza o curso Pyra do primeiro programa a tópicos avançados.
As nove etapas abaixo têm aulas disponíveis: são 13 módulos e 38 aulas guiadas.
O projeto de terminal é um fio condutor didático, mas as aulas não significam que
uma aplicação completa com persistência já esteja pronta na interface.

## Etapas propostas

1. **Fundamentos da linguagem:** ambiente, valores, tipos, variáveis, operadores,
   entrada e saída e primeiros programas.
2. **Decisões, repetições e funções:** booleanos, condicionais, laços, parâmetros,
   retornos, escopo e decomposição de problemas.
3. **Coleções e algoritmos:** listas, tuplas, conjuntos, dicionários, compreensão,
   mutabilidade, busca, ordenação, recursão e análise de custo.
4. **Arquivos, erros e módulos:** exceções, texto, JSON, CSV, módulos, pacotes,
   ambientes virtuais e dependências.
5. **Objetos e recursos da linguagem:** classes quando úteis, composição,
   dataclasses, modelo de dados, protocolos, iteradores, geradores e context managers.
6. **Testes e qualidade:** testes automatizados, depuração, type hints, estilo,
   documentação, logging e manutenção.
7. **APIs e bancos de dados:** HTTP e REST, JSON, SQL/SQLite, validação, erros e
   configuração.
8. **Desempenho e concorrência:** complexidade, profiling e escolha entre async,
   threads ou processos conforme o tipo de trabalho.
9. **Empacotamento e entrega:** estrutura instalável, metadados do projeto,
   dependências, interface de terminal, documentação e publicação.

## Aulas publicadas por etapa

1. **Fundamentos da linguagem — 5 aulas:** ambiente, primeiro programa,
   variáveis e tipos, operadores, entrada e saída.
2. **Decisões, repetições e funções — 5 aulas:** condicionais, laços, criação de
   funções, parâmetros e retornos, projeto inicial de lista de tarefas.
3. **Coleções e algoritmos — 6 aulas:** listas e tuplas, dicionários e conjuntos,
   compreensões, referências e cópias, busca e ordenação, recursão e custo.
4. **Arquivos, erros e módulos — 4 aulas:** exceções, arquivos de texto,
   JSON/CSV, módulos e ambientes virtuais.
5. **Objetos e recursos da linguagem — 4 aulas:** classes, composição e
   dataclasses, geradores, protocolos e gerenciadores de contexto.
6. **Testes e qualidade — 4 aulas:** unittest, depuração e logging, type hints,
   estilo, documentação e refatoração.
7. **APIs e bancos de dados — 4 aulas:** HTTP/REST, validação e configuração,
   consultas SQLite seguras, persistência e CRUD.
8. **Desempenho e concorrência — 3 aulas:** complexidade e profiling, threads e
   processos, asyncio.
9. **Empacotamento e entrega — 3 aulas:** estrutura e dependências, CLI com
   argparse, documentação, build e distribuição.

Cada aula publicada contém objetivo, explicação, exemplo trabalhado, exercício,
uma possível abordagem, pergunta de retomada e ajuda para depuração. A interface
não executa os exemplos nem verifica exercícios automaticamente; alguns exemplos
de API usam endereços ilustrativos e precisam de um serviço real para executar.

## Projeto integrador

O projeto é um gerenciador de tarefas de terminal, construído por incrementos:
operações básicas (adicionar, listar, editar, concluir e remover); organização por
categorias, prioridades e prazos; busca e filtros; persistência primeiro em JSON e
depois em SQLite; separação em módulos; validações; testes; type hints e documentação.
As etapas futuras do projeto são uma proposta didática, não funcionalidades já
disponíveis no curso.

## Base consultada

- Harvard CS50P introduz variáveis, funções, condicionais, laços, exceções, testes,
  bibliotecas, arquivos, expressões regulares e classes:
  <https://cs50.harvard.edu/python/syllabus/>.
- MIT 6.0001 inclui decomposição, estruturas, recursão, testes, depuração,
  orientação a objetos, eficiência e algoritmos de busca e ordenação:
  <https://www.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/pages/syllabus/>.
- UC Berkeley CS61A enfatiza abstração e técnicas funcionais e orientadas a objetos
  para lidar com complexidade: <https://cs61a.org/fa26/syllabus/>.
- A documentação oficial cobre módulos e pacotes, classes, testes, anotações de
  tipo e concorrência: <https://docs.python.org/3/tutorial/modules.html>,
  <https://docs.python.org/3/tutorial/classes.html>,
  <https://docs.python.org/3/library/unittest.html>,
  <https://docs.python.org/3/library/typing.html> e
  <https://docs.python.org/3/library/concurrency.html>.
- PEP 8 e o guia oficial de empacotamento sustentam convenções e distribuição:
  <https://peps.python.org/pep-0008/> e
  <https://packaging.python.org/en/latest/tutorials/packaging-projects/>.
- A documentação oficial de Python fundamenta exceções, arquivos, `sqlite3`,
  `unittest`, `dataclasses`, `contextlib`, `argparse`, `asyncio` e
  `concurrent.futures`: <https://docs.python.org/3/tutorial/> e
  <https://docs.python.org/3/library/>. O guia de empacotamento da PyPA trata
  `pyproject.toml`, backends e geração de artefatos:
  <https://packaging.python.org/en/latest/tutorials/packaging-projects/>.
- Para práticas idiomáticas e modelo de dados, consulte Raymond Hettinger,
  _Transforming Code into Beautiful, Idiomatic Python_:
  <https://us.pycon.org/2013/schedule/presentation/126/>; e Luciano Ramalho,
  _Fluent Python_, 2ª edição: <https://www.oreilly.com/library/view/fluent-python-2nd/9781492056348/titlepage01.html>.

O roteiro reúne fundamentos gerais de programação com ferramentas importantes da
linguagem. Especialização profissional também exige prática e aprofundamento em
uma área de aplicação, como desenvolvimento web, dados ou automação.

## Princípios didáticos consultados

- Distribuir pequenas retomadas ao longo da trilha e pedir que a pessoa recupere
  ideias sem reler imediatamente. Prática de teste e prática distribuída estão
  entre as estratégias de maior utilidade avaliadas na revisão de Dunlosky et al.
- Começar com exemplos trabalhados e explicar o papel de cada etapa; reduzir o
  apoio conforme os fundamentos aparecem em novos problemas. Abdul-Rahman e du
  Boulay relacionam exemplos trabalhados ao esforço cognitivo ao aprender programação.
- Alternar leitura, previsão de saída, pequenas modificações e escrita de código.
  Problemas de Parsons podem reduzir a dificuldade inicial, mas não substituem
  a prática de escrever soluções completas.
- Ensinar depuração explicitamente: localizar uma suposição, prever o
  comportamento, ler o erro e mudar uma coisa de cada vez. Feedback deve indicar
  o próximo passo, em vez de somente marcar certo ou errado.
- O roteiro cobre fundamentos de desenvolvimento, programação, algoritmos,
  qualidade e entrega, em linha com as áreas de conhecimento do CS2023; não é
  uma certificação nem equivale a um currículo universitário completo.

Fontes para os princípios de ensino:

- Dunlosky et al., _Improving Students' Learning With Effective Learning
  Techniques_ (2013): <https://doi.org/10.1177/1529100612453266>.
- Abdul-Rahman e du Boulay, _Learning programming via worked-examples: Relation
  of learning styles to cognitive load_ (2014):
  <https://doi.org/10.1016/j.chb.2013.09.007>.
- ITiCSE Working Group, _Parsons Problems and Beyond_ (2022):
  <https://doi.org/10.1145/3571785.3574127>.
- Becker et al., _Decoding Debugging Instruction_ (2024):
  <https://doi.org/10.1145/3690652>.
- ACM/IEEE-CS/AAAI, _CS2023 Software Development Fundamentals_:
  <https://csed.acm.org/software-development-fundamentals/>.
