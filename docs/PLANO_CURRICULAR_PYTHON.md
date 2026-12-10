# Plano curricular de Python: do básico ao avançado

Este roteiro organiza a evolução pretendida do curso Pyra. Ele não significa que
todas as aulas abaixo já estejam publicadas: a versão disponível começa pelos
fundamentos e tem cinco módulos e doze aulas. A landing identifica essa diferença.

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
- Para práticas idiomáticas e modelo de dados, consulte Raymond Hettinger,
  _Transforming Code into Beautiful, Idiomatic Python_:
  <https://us.pycon.org/2013/schedule/presentation/126/>; e Luciano Ramalho,
  _Fluent Python_, 2ª edição: <https://www.oreilly.com/library/view/fluent-python-2nd/9781492056348/titlepage01.html>.

O roteiro reúne fundamentos gerais de programação com ferramentas importantes da
linguagem. Especialização profissional também exige prática e aprofundamento em
uma área de aplicação, como desenvolvimento web, dados ou automação.
