import { useEffect, useState } from 'react'

type CourseId = 'logic' | 'javascript' | 'database' | 'python'
type Lesson = { title: string; shortTitle: string; intro: string; concept: string; exampleTitle: string; example: string[]; code: string | null; tip: string; question: string; options: string[]; answer: number; hint: string; correct: string; retry: string }

const logicLessons: Lesson[] = [
  {
    title: 'O que é programar?',
    shortTitle: 'O que é programar?',
    intro: 'Programar é escrever instruções para um computador. Você escolhe o que precisa acontecer e organiza os passos para chegar lá.',
    concept: 'Pense em uma receita. Ela funciona porque cada passo está explicado e aparece na ordem certa. Um programa segue a mesma ideia.',
    exampleTitle: 'Uma receita para fazer café',
    example: ['Pegar uma xícara', 'Colocar o café', 'Adicionar água quente', 'Mexer e servir'],
    code: null,
    tip: 'O computador faz exatamente o que você pede. Instruções claras ajudam a evitar surpresas.',
    question: 'Qual sequência faz mais sentido para escovar os dentes?',
    options: ['Escovar, colocar pasta, pegar a escova', 'Pegar a escova, colocar pasta, escovar', 'Colocar pasta, escovar, pegar a escova'],
    answer: 1,
    hint: 'Antes de escovar, você precisa estar com a escova na mão e a pasta nela.',
    correct: 'Isso! Primeiro você pega a escova, depois coloca a pasta e então escova. A ordem transforma ações soltas em uma sequência que funciona.',
    retry: 'Ainda não. Imagine que você está fazendo cada ação agora. O que precisa estar na sua mão antes de começar a escovar?',
  },
  {
    title: 'Instruções e sequência',
    shortTitle: 'Instruções em ordem',
    intro: 'Um computador lê as instruções na ordem em que elas aparecem. Trocar a posição de um passo pode mudar o resultado.',
    concept: 'Na programação, cada linha costuma representar uma instrução. Vamos começar com `print()`, que mostra uma mensagem na tela.',
    exampleTitle: 'Três instruções em Python',
    example: ['print("Olá!")', 'print("Estou aprendendo")', 'print("Python")'],
    code: 'print("Olá!")\nprint("Estou aprendendo")\nprint("Python")',
    tip: 'Leia o código de cima para baixo. A saída aparece na mesma ordem das instruções.',
    question: 'O programa precisa mostrar “Bom dia!” antes de “Vamos programar!”. Qual código está na ordem certa?',
    options: ['print("Vamos programar!") e depois print("Bom dia!")', 'print("Bom dia!") e depois print("Vamos programar!")', 'As duas mensagens na mesma instrução, sem separação'],
    answer: 1,
    hint: 'A primeira mensagem que aparece no código é a primeira que o computador mostra.',
    correct: 'Perfeito! Como “Bom dia!” aparece primeiro no código, ela também aparece primeiro na tela.',
    retry: 'Confira a ordem pedida: “Bom dia!” deve aparecer primeiro. Qual opção começa com essa mensagem?',
  },
  {
    title: 'Pensando em passos',
    shortTitle: 'Divida o problema',
    intro: 'Problemas grandes ficam mais fáceis quando você divide o trabalho em pequenas ações que consegue conferir uma por uma.',
    concept: 'Esse planejamento antes do código é chamado de algoritmo: um conjunto de passos claros para resolver uma tarefa.',
    exampleTitle: 'Algoritmo para sair de casa',
    example: ['Conferir se está com a chave', 'Pegar a mochila', 'Abrir a porta', 'Sair e fechar a porta'],
    code: null,
    tip: 'Se um passo depende de outro, coloque primeiro aquilo de que você precisa.',
    question: 'Você quer enviar uma mensagem pelo celular. O que precisa acontecer antes de apertar “Enviar”?',
    options: ['Abrir a conversa e escrever a mensagem', 'Guardar o celular e esperar', 'Apertar “Enviar” e depois abrir a conversa'],
    answer: 0,
    hint: 'Para enviar uma mensagem, ela precisa estar escrita e a conversa precisa estar aberta.',
    correct: 'Boa! Abrir a conversa e escrever a mensagem são passos necessários antes de enviar.',
    retry: 'Pense no que o botão “Enviar” envia. A mensagem e a conversa precisam estar prontas primeiro.',
  },
  {
    title: 'Desafio: organize a rotina',
    shortTitle: 'Desafio final',
    intro: 'Hora de juntar tudo: leia o objetivo, pense nos passos necessários e escolha a sequência que realmente funciona.',
    concept: 'Você já praticou instruções, ordem e divisão de problemas. Use essas três ideias para resolver o desafio.',
    exampleTitle: 'Seu desafio',
    example: ['Objetivo: regar uma planta', 'Pense no que você precisa ter em mãos', 'Organize os passos até a água chegar à planta'],
    code: null,
    tip: 'Não tenha pressa. Imagine a cena acontecendo e procure o primeiro passo que torna os seguintes possíveis.',
    question: 'Qual sequência é a melhor para regar uma planta?',
    options: ['Pegar o regador, colocar água, regar a planta', 'Regar a planta, procurar o regador, colocar água', 'Colocar água na planta, pegar o regador, procurar a planta'],
    answer: 0,
    hint: 'Você vai precisar do regador e da água antes de conseguir regar.',
    correct: 'Você conseguiu! Organizou a tarefa em passos claros e na ordem certa. Essa é uma habilidade essencial para programar.',
    retry: 'Quase. Primeiro prepare o que vai usar; depois faça a ação principal. Qual opção segue essa ordem?',
  },
]

const javascriptLessons: Lesson[] = [
  { title: 'Sua primeira linha em JavaScript', shortTitle: 'Primeiro código', intro: 'JavaScript dá instruções ao navegador e também pode rodar em outros ambientes. Vamos começar mostrando uma mensagem.', concept: 'Uma função é uma ação pronta. `console.log()` escreve uma informação no console para ajudar a acompanhar o programa.', exampleTitle: 'Mostrando uma mensagem', example: ['console.log("Olá, mundo!")', 'O navegador executa a instrução', 'A mensagem aparece no console'], code: 'console.log("Olá, mundo!")', tip: 'O console ajuda a observar o que o programa está fazendo.', question: 'Qual linha mostra uma mensagem no console?', options: ['show("Olá")', 'console.log("Olá")', 'write.console("Olá")'], answer: 1, hint: 'Procure o nome do objeto do console e a função que registra uma mensagem.', correct: 'Isso! `console.log()` mostra a mensagem no console.', retry: 'Em JavaScript, usamos `console.log()` para registrar uma mensagem.' },
  { title: 'Variáveis e valores', shortTitle: 'Variáveis', intro: 'Variáveis guardam valores para que o programa possa usá-los mais tarde.', concept: '`const` cria uma referência que não será reatribuída. `let` permite atualizar o valor guardado.', exampleTitle: 'Guardando nome e pontos', example: ['const nome = "Lia"', 'let pontos = 0', 'pontos = pontos + 10'], code: 'const nome = "Lia"\nlet pontos = 0\npontos = pontos + 10', tip: 'Escolha nomes que expliquem o que cada valor representa.', question: 'Qual declaração faz sentido para uma pontuação que vai mudar?', options: ['let pontos = 0', 'const pontos = 0, depois alterar pontos', 'guardar pontos = 0'], answer: 0, hint: 'A pontuação será atualizada, então use uma declaração que permita reatribuição.', correct: 'Certo! `let` permite atualizar a variável pontos.', retry: 'Como pontos vai mudar, use `let`.' },
  { title: 'Decisões com if e else', shortTitle: 'Condições', intro: 'Um programa pode escolher o que fazer conforme uma condição seja verdadeira ou falsa.', concept: '`if` executa um bloco quando a condição é verdadeira. `else` oferece outro caminho.', exampleTitle: 'Verificando a idade', example: ['const idade = 18', 'if (idade >= 18) { ... }', 'else { ... }'], code: 'const idade = 18\nif (idade >= 18) {\n  console.log("Maior de idade")\n} else {\n  console.log("Menor de idade")\n}', tip: 'Leia a condição como uma pergunta que pode ser verdadeira ou falsa.', question: 'O que acontece quando `temperatura > 30` é verdadeiro?', options: ['O bloco dentro do if é executado', 'O programa apaga a variável', 'O navegador fecha'], answer: 0, hint: '`if` executa seu bloco quando a condição é verdadeira.', correct: 'Isso. O código dentro do `if` roda quando a condição é verdadeira.', retry: 'A condição decide se o bloco do `if` será executado.' },
  { title: 'Repetição e funções', shortTitle: 'Loops e funções', intro: 'Loops repetem tarefas e funções dão nome a um conjunto de instruções que você pode reutilizar.', concept: '`for` percorre uma sequência de repetições. Uma função pode receber dados e devolver um resultado.', exampleTitle: 'Somando dois números', example: ['function somar(a, b) {', '  return a + b', '}', 'somar(2, 3) devolve 5'], code: 'function somar(a, b) {\n  return a + b\n}\nconsole.log(somar(2, 3))', tip: 'Divida o programa em pequenas funções com uma responsabilidade clara.', question: 'Para executar o mesmo bloco várias vezes, qual recurso é adequado?', options: ['Um loop', 'Um comentário', 'Uma string'], answer: 0, hint: 'O nome desse recurso está relacionado a repetir instruções.', correct: 'Boa! Loops repetem um bloco de código.', retry: 'Use um loop quando quiser repetir instruções.' },
]

const databaseLessons: Lesson[] = [
  { title: 'Como os dados se organizam', shortTitle: 'Tabelas e registros', intro: 'Bancos de dados guardam informações de forma organizada para que um sistema possa consultar e atualizar esses dados.', concept: 'Em uma tabela, cada coluna descreve um tipo de dado e cada linha representa um registro, como uma pessoa ou produto.', exampleTitle: 'Tabela de livros', example: ['id: identificador', 'titulo: nome do livro', 'autor: quem escreveu', 'Cada linha representa um livro'], code: null, tip: 'Pense em uma planilha: colunas definem os campos e linhas guardam registros.', question: 'Em uma tabela de livros, o que uma linha representa?', options: ['Um livro', 'O nome de uma coluna', 'A tabela inteira'], answer: 0, hint: 'A linha reúne os valores de um único item.', correct: 'Isso! Cada linha representa um registro, neste caso, um livro.', retry: 'Uma linha reúne os campos preenchidos para um item.' },
  { title: 'Consultando com SELECT', shortTitle: 'Buscar informações', intro: 'Consultas permitem encontrar apenas as informações necessárias em uma tabela.', concept: '`SELECT` escolhe as colunas e `FROM` indica a tabela de onde os dados vêm. `WHERE` filtra os resultados.', exampleTitle: 'Encontrando livros de Ana', example: ['SELECT titulo', 'FROM livros', 'WHERE autor = "Ana";'], code: 'SELECT titulo\nFROM livros\nWHERE autor = \'Ana\';', tip: 'Leia a consulta de cima para baixo: o que mostrar, de onde buscar e como filtrar.', question: 'Qual comando SQL consulta dados de uma tabela?', options: ['SELECT', 'PAINT', 'REPEAT'], answer: 0, hint: 'É a palavra usada para selecionar as colunas que você quer ver.', correct: 'Certo! `SELECT` inicia uma consulta de leitura.', retry: '`SELECT` seleciona os dados que serão exibidos.' },
  { title: 'Adicionando e alterando dados', shortTitle: 'Inserir e atualizar', intro: 'Além de ler dados, aplicações precisam cadastrar novos registros e atualizar os que já existem.', concept: '`INSERT INTO` adiciona registros. `UPDATE` altera valores; use `WHERE` para limitar quais linhas serão afetadas.', exampleTitle: 'Atualizando um livro', example: ['UPDATE livros', 'SET titulo = "Novo título"', 'WHERE id = 3;'], code: 'UPDATE livros\nSET titulo = \'Novo título\'\nWHERE id = 3;', tip: 'Antes de atualizar, confira se a condição `WHERE` identifica o registro certo.', question: 'Qual cláusula limita a atualização a um registro específico?', options: ['WHERE', 'FROM', 'PRINT'], answer: 0, hint: 'Ela funciona como um filtro para escolher quais linhas serão alteradas.', correct: 'Isso! `WHERE` seleciona as linhas que serão atualizadas.', retry: 'Use `WHERE` para restringir a alteração.' },
  { title: 'Relacionando tabelas', shortTitle: 'Chaves e relações', intro: 'Separar dados em tabelas evita repetição. Chaves permitem relacionar registros entre essas tabelas.', concept: 'Uma chave primária identifica um registro. Uma chave estrangeira aponta para um registro em outra tabela; `JOIN` combina dados relacionados.', exampleTitle: 'Livros e editoras', example: ['editoras.id identifica cada editora', 'livros.editora_id aponta para editoras.id', 'JOIN reúne título e nome da editora'], code: 'SELECT livros.titulo, editoras.nome\nFROM livros\nJOIN editoras ON livros.editora_id = editoras.id;', tip: 'Relacione campos que representam o mesmo identificador.', question: 'Para que serve uma chave estrangeira?', options: ['Relacionar um registro a outro registro em outra tabela', 'Colorir uma tabela', 'Apagar todas as linhas'], answer: 0, hint: 'Ela aponta para uma chave primária em outra tabela.', correct: 'Perfeito! A chave estrangeira conecta registros relacionados.', retry: 'Ela guarda a referência para um registro relacionado.' },
]

const pythonLessons: Lesson[] = [
  { title: 'Seu primeiro programa em Python', shortTitle: 'Primeiro programa', intro: 'Python é uma linguagem usada para criar programas, automatizar tarefas e trabalhar com dados.', concept: '`print()` mostra informações na tela. Os comandos são executados na ordem em que aparecem.', exampleTitle: 'Exibindo uma mensagem', example: ['print("Olá, mundo!")', 'O Python executa print', 'A mensagem aparece na tela'], code: 'print("Olá, mundo!")', tip: 'Experimente mudar o texto entre aspas e executar novamente.', question: 'Qual função exibe uma mensagem em Python?', options: ['print()', 'show()', 'echo.text()'], answer: 0, hint: 'O nome da função em Python significa “imprimir”.', correct: 'Isso! `print()` exibe um valor.', retry: 'A função usada para exibir valores é `print()`.' },
  { title: 'Variáveis e tipos', shortTitle: 'Variáveis e tipos', intro: 'Uma variável associa um nome a um valor, como um texto, um número ou um valor verdadeiro/falso.', concept: 'Python identifica o tipo do valor automaticamente. Textos usam aspas; números podem ser inteiros ou decimais.', exampleTitle: 'Guardando dados', example: ['nome = "Bia"', 'idade = 12', 'estudando = True'], code: 'nome = "Bia"\nidade = 12\nestudando = True', tip: 'Use nomes claros e mantenha o mesmo tipo de dado para cada finalidade.', question: 'Qual destes valores é um texto em Python?', options: ['"Olá"', '42', 'True'], answer: 0, hint: 'Textos aparecem entre aspas.', correct: 'Certo! "Olá" é uma string, um valor de texto.', retry: 'A opção entre aspas é o texto.' },
  { title: 'Decisões com if', shortTitle: 'Condições', intro: 'Condições permitem executar instruções diferentes conforme os valores do programa.', concept: '`if` testa uma condição. `else` executa quando ela não é verdadeira. Em Python, a indentação marca cada bloco.', exampleTitle: 'Verificando a idade', example: ['idade = 18', 'if idade >= 18:', '    print("Maior de idade")'], code: 'idade = 18\nif idade >= 18:\n    print("Maior de idade")\nelse:\n    print("Menor de idade")', tip: 'Depois dos dois-pontos, indente as instruções que pertencem ao bloco.', question: 'O que a indentação indica em um bloco `if`?', options: ['Quais linhas pertencem ao bloco', 'O nome do arquivo', 'Que o programa terminou'], answer: 0, hint: 'O espaço no início das linhas organiza o bloco de instruções.', correct: 'Isso! A indentação mostra quais linhas são executadas dentro do `if`.', retry: 'A indentação define o conteúdo de cada bloco.' },
  { title: 'Repetições e funções', shortTitle: 'Loops e funções', intro: 'Loops repetem instruções. Funções agrupam passos que podem ser chamados pelo nome.', concept: '`for` percorre itens de uma sequência. `def` inicia uma função em Python.', exampleTitle: 'Criando uma saudação', example: ['def saudar(nome):', '    print("Olá,", nome)', 'saudar("Bia")'], code: 'def saudar(nome):\n    print("Olá,", nome)\n\nsaudar("Bia")', tip: 'Funções ajudam a evitar repetir o mesmo código em vários lugares.', question: 'Qual palavra inicia uma definição de função em Python?', options: ['def', 'func', 'make'], answer: 0, hint: 'É uma palavra curta que aparece antes do nome da função.', correct: 'Correto! `def` inicia uma função em Python.', retry: 'Use `def` para definir uma função.' },
]

const logicMoreLessons: Lesson[] = [
  { title: 'Condições compostas', shortTitle: 'Combinar condições', intro: 'Às vezes, uma decisão depende de mais de uma pergunta. Operadores lógicos ajudam a combinar essas condições.', concept: '`E` exige que as duas condições sejam verdadeiras. `OU` aceita que pelo menos uma seja verdadeira.', exampleTitle: 'Acesso a uma atividade', example: ['Tem conta? E está conectado?', 'Use E quando as duas condições precisam valer', 'Use OU quando uma alternativa já basta'], code: null, tip: 'Leia cada condição como uma pergunta independente antes de combiná-las.', question: 'Para entrar, a pessoa precisa ter conta e estar conectada. Qual operador representa isso?', options: ['E', 'OU', 'NÃO'], answer: 0, hint: 'As duas condições precisam ser verdadeiras ao mesmo tempo.', correct: 'Isso! O operador E exige que as duas condições sejam verdadeiras.', retry: 'Como as duas condições são obrigatórias, combine-as com E.' },
  { title: 'Listas e repetição', shortTitle: 'Repetir sobre dados', intro: 'Uma lista guarda vários valores. Um algoritmo pode percorrer esses valores para tratar cada um.', concept: 'A repetição transforma uma sequência de valores em uma sequência de ações, sem copiar o mesmo passo várias vezes.', exampleTitle: 'Somando três notas', example: ['notas = [8, 7, 10]', 'total = 0', 'Para cada nota, some ao total'], code: null, tip: 'Acompanhe o valor acumulado depois de cada repetição.', question: 'Para calcular o total de todos os itens de uma lista, o que o algoritmo deve fazer?', options: ['Percorrer os itens e somar cada valor', 'Somar só o primeiro item', 'Apagar a lista antes de ler'], answer: 0, hint: 'Cada item precisa contribuir uma vez para o total.', correct: 'Certo! Percorra a lista e acumule cada valor.', retry: 'Leia cada item e atualize o total a cada passo.' },
  { title: 'Planejando uma solução', shortTitle: 'Pseudocódigo', intro: 'Antes de escrever código, você pode descrever a solução com passos claros e independentes de uma linguagem.', concept: 'Pseudocódigo ajuda a conferir entradas, decisões e resultados antes de escolher a sintaxe.', exampleTitle: 'Encontrando o maior número', example: ['Receba uma lista de números', 'Guarde o primeiro como maior', 'Compare os demais e atualize o maior'], code: null, tip: 'Teste o plano com uma lista pequena, incluindo valores repetidos e negativos.', question: 'Ao procurar o maior número, o que deve acontecer quando um valor é maior que o atual?', options: ['Atualizar o maior guardado', 'Parar sem conferir os outros', 'Apagar o valor atual'], answer: 0, hint: 'O algoritmo precisa guardar o maior valor encontrado até aquele momento.', correct: 'Isso! Atualize o maior sempre que encontrar um valor superior.', retry: 'Compare cada valor com o maior atual e atualize quando necessário.' },
  { title: 'Eficiência de algoritmos', shortTitle: 'Pensar em eficiência', intro: 'Duas soluções podem chegar ao mesmo resultado, mas usar quantidades diferentes de trabalho e memória.', concept: 'Uma primeira análise observa como o número de passos cresce quando a entrada aumenta. Evitar repetições desnecessárias costuma ajudar.', exampleTitle: 'Procurando um nome', example: ['Lista pequena: conferir item por item é simples', 'Lista ordenada: descartar metade a cada etapa pode ser mais rápido', 'Escolha a estratégia conforme os dados disponíveis'], code: null, tip: 'Primeiro garanta que a solução está correta; depois procure o que pode ser simplificado.', question: 'Se uma lista está ordenada, qual estratégia pode reduzir as comparações?', options: ['Descartar metade da busca a cada etapa', 'Reiniciar do começo após cada item', 'Duplicar todos os elementos'], answer: 0, hint: 'Uma busca binária aproveita a ordenação para eliminar metade das opções.', correct: 'Boa! Em uma lista ordenada, a busca binária reduz bastante a área de procura.', retry: 'A ordenação permite descartar metade da lista em cada comparação.' },
]

const javascriptMoreLessons: Lesson[] = [
  { title: 'Arrays e coleções', shortTitle: 'Arrays', intro: 'Arrays agrupam valores em uma lista que pode ser consultada e transformada.', concept: 'O índice começa em zero. Métodos como `map()` criam uma nova lista a partir dos itens existentes.', exampleTitle: 'Transformando preços', example: ['const precos = [10, 20, 30]', 'const comDesconto = precos.map(preco => preco * 0.9)', 'Cada item recebe o mesmo cálculo'], code: 'const precos = [10, 20, 30]\nconst comDesconto = precos.map(preco => preco * 0.9)', tip: 'Prefira criar uma nova lista quando não precisa alterar a original.', question: 'Qual é o primeiro índice de um array JavaScript?', options: ['0', '1', '-1'], answer: 0, hint: 'Em JavaScript, a contagem de posições começa no zero.', correct: 'Certo! O primeiro elemento fica no índice 0.', retry: 'Arrays JavaScript começam no índice 0.' },
  { title: 'Interagindo com a página', shortTitle: 'Eventos e DOM', intro: 'O navegador representa a página como elementos que JavaScript pode encontrar e atualizar.', concept: 'O DOM é a estrutura da página. Eventos, como um clique, permitem responder às ações da pessoa.', exampleTitle: 'Reagindo a um clique', example: ['Encontre um botão pelo seletor', 'Escute o evento click', 'Atualize o texto da página'], code: 'const botao = document.querySelector("button")\nbotao.addEventListener("click", () => {\n  console.log("Clicou!")\n})', tip: 'Confirme que o elemento existe antes de tentar alterar o DOM.', question: 'Qual método registra uma função para responder a um clique?', options: ['addEventListener', 'queryAllClicks', 'onConsole'], answer: 0, hint: 'O nome do método contém “listener”, que escuta eventos.', correct: 'Isso! `addEventListener` associa uma função ao evento.', retry: 'Use `addEventListener` para ouvir o clique.' },
  { title: 'Trabalhando com respostas assíncronas', shortTitle: 'Promessas e async', intro: 'Algumas tarefas, como buscar dados pela internet, demoram e terminam depois que outras instruções já rodaram.', concept: '`fetch()` retorna uma Promise. `async` e `await` ajudam a escrever o fluxo assíncrono com clareza.', exampleTitle: 'Buscando dados', example: ['Aguarde a resposta com await', 'Converta o corpo para JSON', 'Trate possíveis erros'], code: 'async function carregar() {\n  const resposta = await fetch("/api/dados")\n  const dados = await resposta.json()\n  return dados\n}', tip: 'Uma chamada de rede pode falhar; inclua tratamento de erro no código real.', question: 'O que `await` faz dentro de uma função `async`?', options: ['Aguarda a Promise e obtém seu resultado', 'Transforma o valor em HTML', 'Repete a função para sempre'], answer: 0, hint: 'Pense em uma pausa naquele fluxo até a Promise terminar.', correct: 'Perfeito! `await` aguarda o resultado da Promise.', retry: '`await` espera uma Promise ser resolvida ou rejeitada.' },
  { title: 'Organizando e verificando o código', shortTitle: 'Módulos e testes', intro: 'Projetos maiores ficam mais fáceis de manter quando o código é dividido em módulos pequenos e testáveis.', concept: 'Módulos exportam valores para outras partes do projeto. Testes automatizados conferem se funções continuam produzindo os resultados esperados.', exampleTitle: 'Exportando uma função', example: ['Exporte uma função de um arquivo', 'Importe-a onde for necessária', 'Teste entradas comuns e limites'], code: 'export function dobrar(valor) {\n  return valor * 2\n}\n\nimport { dobrar } from "./matematica.js"', tip: 'Testes pequenos ajudam a localizar erros perto da função que os causou.', question: 'Qual é um benefício de separar código em módulos?', options: ['Reutilizar e organizar responsabilidades', 'Impedir qualquer teste', 'Deixar todas as variáveis globais'], answer: 0, hint: 'Módulos ajudam a dividir o projeto em partes com responsabilidades claras.', correct: 'Certo! Módulos tornam partes do projeto reutilizáveis e organizadas.', retry: 'A separação por módulos ajuda na organização e reutilização.' },
]

const databaseMoreLessons: Lesson[] = [
  { title: 'Filtros e agrupamentos', shortTitle: 'Agregações', intro: 'Consultas podem filtrar registros e resumir vários valores em um resultado menor.', concept: '`GROUP BY` reúne registros por um campo. Funções como `COUNT` e `AVG` calculam resumos.', exampleTitle: 'Contando livros por editora', example: ['FROM livros', 'Agrupe pelo campo editora_id', 'Conte quantos livros há em cada grupo'], code: 'SELECT editora_id, COUNT(*)\nFROM livros\nGROUP BY editora_id;', tip: 'Os campos selecionados precisam combinar com o agrupamento ou com uma função de agregação.', question: 'Qual função conta registros em uma consulta SQL?', options: ['COUNT', 'PAINT', 'ORDER'], answer: 0, hint: 'O nome em inglês significa “contar”.', correct: 'Isso! `COUNT` calcula a quantidade de registros.', retry: 'Use `COUNT` para contar linhas ou valores.' },
  { title: 'Modelando relações', shortTitle: 'Modelagem de dados', intro: 'Uma boa estrutura representa entidades e relações sem repetir os mesmos dados em muitos lugares.', concept: 'Separe conceitos diferentes em tabelas relacionadas. Restrições e chaves ajudam a manter os vínculos válidos.', exampleTitle: 'Pedidos e itens', example: ['Uma tabela pedidos guarda o pedido', 'Uma tabela itens guarda produtos e quantidades', 'Cada item aponta para seu pedido'], code: null, tip: 'Pergunte quais dados mudam juntos e quais entidades existem no problema.', question: 'Por que separar itens de pedido em outra tabela?', options: ['Um pedido pode ter vários itens sem repetir os dados do pedido', 'Para impedir que um pedido tenha produtos', 'Para guardar todos os dados em uma única célula'], answer: 0, hint: 'Considere que um pedido pode conter vários produtos.', correct: 'Certo! Uma relação um-para-muitos representa os itens sem duplicar o pedido inteiro.', retry: 'Separar itens facilita representar vários produtos ligados ao mesmo pedido.' },
  { title: 'Integridade e transações', shortTitle: 'Restrições e transações', intro: 'O banco pode proteger os dados com regras e garantir que operações relacionadas terminem juntas.', concept: 'Restrições como `NOT NULL` e `UNIQUE` rejeitam valores inválidos. Transações agrupam operações com commit ou rollback.', exampleTitle: 'Transferindo um valor', example: ['Debite uma conta', 'Credite a outra', 'Confirme tudo junto ou desfaça tudo'], code: 'BEGIN;\nUPDATE contas SET saldo = saldo - 10 WHERE id = 1;\nUPDATE contas SET saldo = saldo + 10 WHERE id = 2;\nCOMMIT;', tip: 'Transações evitam que apenas metade de uma operação crítica seja aplicada.', question: 'O que uma transação permite fazer se uma etapa falhar?', options: ['Desfazer as alterações do grupo', 'Manter apenas metade da operação', 'Apagar o esquema do banco'], answer: 0, hint: 'A palavra rollback representa voltar atrás nas mudanças não confirmadas.', correct: 'Isso! Um rollback desfaz alterações da transação ainda não confirmada.', retry: 'Use rollback para reverter as mudanças feitas dentro da transação.' },
  { title: 'Índices e consultas eficientes', shortTitle: 'Índices e desempenho', intro: 'Índices ajudam o banco a encontrar linhas sem percorrer a tabela inteira, mas também ocupam espaço e têm custo de atualização.', concept: 'Crie índices para consultas frequentes e confira o plano de execução para entender como o banco busca os dados.', exampleTitle: 'Acelerando uma busca', example: ['Uma consulta filtra frequentemente por email', 'Um índice pode acelerar essa busca', 'Mudanças na tabela também atualizam o índice'], code: 'CREATE INDEX idx_usuarios_email\nON usuarios (email);', tip: 'Não crie índices indiscriminadamente; escolha com base nas consultas reais.', question: 'Qual é um custo de manter um índice?', options: ['Usa espaço e pode deixar gravações mais lentas', 'Apaga os registros consultados', 'Substitui a necessidade de tabelas'], answer: 0, hint: 'Pense no trabalho adicional do banco quando uma linha é inserida ou alterada.', correct: 'Exato! Índices aceleram algumas leituras, mas usam espaço e exigem manutenção.', retry: 'Cada alteração precisa manter o índice atualizado, gerando custo.' },
]

const pythonMoreLessons: Lesson[] = [
  { title: 'Listas e dicionários', shortTitle: 'Coleções', intro: 'Coleções armazenam vários valores. Listas mantêm uma sequência; dicionários associam chaves a valores.', concept: 'Use uma lista para itens em ordem e um dicionário quando cada valor tiver um nome ou identificador.', exampleTitle: 'Guardando uma pessoa', example: ['notas = [8, 9, 7]', 'aluno = {"nome": "Bia", "ativa": True}', 'Acesse um campo pela chave'], code: 'notas = [8, 9, 7]\naluno = {"nome": "Bia", "ativa": True}\nprint(aluno["nome"])', tip: 'Escolha a coleção que representa melhor a forma como você consulta os dados.', question: 'Qual coleção associa uma chave a cada valor?', options: ['Dicionário', 'Lista', 'Número inteiro'], answer: 0, hint: 'Ela permite acessar um valor usando uma chave, como "nome".', correct: 'Isso! Dicionários associam chaves a valores.', retry: 'Use um dicionário para buscar valores por chave.' },
  { title: 'Repetindo e criando funções', shortTitle: 'Loops e funções', intro: 'Loops processam vários itens. Funções nomeiam uma tarefa para que ela possa ser chamada novamente.', concept: '`for` percorre elementos. `def` define uma função, e `return` devolve um resultado.', exampleTitle: 'Somando uma lista', example: ['def somar(valores):', '    total = 0', '    for valor in valores: total += valor', '    return total'], code: 'def somar(valores):\n    total = 0\n    for valor in valores:\n        total += valor\n    return total', tip: 'Prefira funções pequenas que recebam dados e devolvam resultados previsíveis.', question: 'O que `return` faz em uma função?', options: ['Devolve um resultado para quem chamou', 'Repete o bloco automaticamente', 'Cria uma nova tabela'], answer: 0, hint: 'A função termina e entrega um valor de volta.', correct: 'Certo! `return` devolve o resultado ao código que chamou a função.', retry: '`return` envia o valor calculado para quem chamou a função.' },
  { title: 'Arquivos e erros', shortTitle: 'Arquivos e exceções', intro: 'Programas podem ler e gravar arquivos. Exceções ajudam a responder a erros que ocorrem durante essas operações.', concept: '`with open(...)` fecha o arquivo automaticamente. `try` e `except` tratam situações esperadas, como um arquivo ausente.', exampleTitle: 'Lendo um arquivo de texto', example: ['Abra o arquivo em modo de leitura', 'Leia o conteúdo', 'Trate a possibilidade de o arquivo não existir'], code: 'try:\n    with open("notas.txt", encoding="utf-8") as arquivo:\n        texto = arquivo.read()\nexcept FileNotFoundError:\n    texto = "Arquivo não encontrado"', tip: 'Trate erros específicos e informe o que a pessoa pode fazer em seguida.', question: 'Qual bloco captura um erro em Python?', options: ['except', 'catchError', 'rescueAll'], answer: 0, hint: 'Ele aparece depois de `try` e define como lidar com a exceção.', correct: 'Isso! `except` trata uma exceção capturada.', retry: 'O bloco `except` define o que fazer quando ocorre um erro.' },
  { title: 'Módulos e testes', shortTitle: 'Projeto e testes', intro: 'Separar o programa em arquivos menores facilita manutenção. Testes verificam se as funções continuam corretas.', concept: 'Módulos podem ser importados por outros arquivos. Testes unitários conferem resultados para entradas conhecidas.', exampleTitle: 'Testando uma função', example: ['Defina uma função pequena', 'Chame com um caso conhecido', 'Compare o resultado esperado'], code: 'def dobrar(valor):\n    return valor * 2\n\nassert dobrar(4) == 8', tip: 'Inclua casos normais e valores limite nos testes.', question: 'O que um teste automatizado ajuda a conferir?', options: ['Se o resultado continua correto para entradas conhecidas', 'A cor do teclado', 'A velocidade da internet'], answer: 0, hint: 'O teste compara o resultado do programa com o resultado esperado.', correct: 'Boa! Testes detectam quando uma mudança quebra um comportamento esperado.', retry: 'Um teste automatizado compara resultados esperados com os obtidos.' },
]

const courses: Record<CourseId, { title: string; lessons: Lesson[] }> = {
  logic: { title: 'Lógica de programação', lessons: [...logicLessons, ...logicMoreLessons] },
  javascript: { title: 'JavaScript', lessons: [...javascriptLessons, ...javascriptMoreLessons] },
  database: { title: 'Banco de dados', lessons: [...databaseLessons, ...databaseMoreLessons] },
  python: { title: 'Python', lessons: [...pythonLessons, ...pythonMoreLessons] },
}

type Screen = 'home' | 'topics' | 'learn' | 'lesson'
type LevelId = 'beginner' | 'intermediate' | 'advanced'
const levels: { id: LevelId; title: string; description: string; start: number; end: number }[] = [
  { id: 'beginner', title: 'Iniciante', description: 'Primeiros conceitos e prática guiada.', start: 0, end: 4 },
  { id: 'intermediate', title: 'Intermediário', description: 'Combine conceitos e resolva problemas maiores.', start: 4, end: 6 },
  { id: 'advanced', title: 'Avançado', description: 'Aprofunde soluções e boas práticas.', start: 6, end: 8 },
]

function readProgress(courseId: CourseId) {
  try {
    const saved = localStorage.getItem(`codesocial-progress-${courseId}-v1`) ?? (courseId === 'logic' ? localStorage.getItem('codesocial-progress-v1') : null)
    if (saved) {
      const parsed: unknown = JSON.parse(saved)
      if (Array.isArray(parsed)) return parsed.filter((value): value is number => Number.isInteger(value) && value >= 0 && value < 8)
    }
    return courseId === 'logic' && localStorage.getItem('codesocial-lesson-1') === 'complete' ? [0] : []
  } catch {
    return []
  }
}

export default function App() {
  const [activeCourse, setActiveCourse] = useState<CourseId>(() => window.location.pathname.split('/')[2] in courses ? window.location.pathname.split('/')[2] as CourseId : 'logic')
  const [activeLevel, setActiveLevel] = useState<LevelId>(() => levels.some((level) => level.id === window.location.pathname.split('/')[3]) ? window.location.pathname.split('/')[3] as LevelId : 'beginner')
  const [screen, setScreen] = useState<Screen>(() => window.location.pathname.split('/')[4]?.startsWith('aula-') ? 'lesson' : window.location.pathname.startsWith('/aprender/') && window.location.pathname.split('/')[2] in courses ? 'learn' : window.location.pathname.startsWith('/aprender') ? 'topics' : window.location.pathname === '/aula' ? 'lesson' : 'home')
  const [completedByCourse, setCompletedByCourse] = useState<Record<CourseId, number[]>>(() => ({ logic: readProgress('logic'), javascript: readProgress('javascript'), database: readProgress('database'), python: readProgress('python') }))
  const [activeLesson, setActiveLesson] = useState(() => {
    const match = window.location.pathname.match(/\/aula-(\d+)$/)
    return match ? Math.max(0, Math.min(7, Number(match[1]) - 1)) : 0
  })
  const [answer, setAnswer] = useState<number | null>(null)
  const [showHint, setShowHint] = useState(false)
  const [moduleMessage, setModuleMessage] = useState(false)
  const lessons = courses[activeCourse].lessons
  const currentLevel = levels.find((level) => level.id === activeLevel)!
  const activeLevelLesson = activeLesson - currentLevel.start
  const completedLessons = completedByCourse[activeCourse]
  const lesson = lessons[activeLesson]
  const totalProgress = Math.round((completedLessons.length / lessons.length) * 100)

  useEffect(() => {
    if (screen === 'lesson') document.getElementById('lesson-active')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [screen, activeLesson])

  useEffect(() => {
    function restoreRoute() {
      const parts = window.location.pathname.split('/')
      const courseId = parts[2] as CourseId
      const level = levels.find((item) => item.id === parts[3])
      const match = parts[4]?.match(/^aula-(\d+)$/)
      if (courseId in courses) {
        setActiveCourse(courseId)
        if (level) setActiveLevel(level.id)
        if (match) {
          setActiveLesson(Math.max(0, Math.min(7, Number(match[1]) - 1)))
          setScreen('lesson')
        } else {
          setScreen('learn')
        }
      } else if (window.location.pathname.startsWith('/aprender')) {
        setScreen('topics')
      } else {
        setScreen('home')
      }
      setAnswer(null)
      setShowHint(false)
    }
    window.addEventListener('popstate', restoreRoute)
    return () => window.removeEventListener('popstate', restoreRoute)
  }, [])

  function openLesson(index: number) {
    if (index > completedLessons.length) return
    const nextLevel = levels.find((level) => index >= level.start && index < level.end)!.id
    setActiveLevel(nextLevel)
    setActiveLesson(index)
    setAnswer(null)
    setShowHint(false)
    window.history.pushState({}, '', `/aprender/${activeCourse}/${nextLevel}/aula-${index + 1}`)
    setScreen('lesson')
  }

  function selectCourse(courseId: CourseId) {
    setActiveCourse(courseId)
    setActiveLevel('beginner')
    setActiveLesson(0)
    setAnswer(null)
    setShowHint(false)
    setModuleMessage(false)
    window.history.pushState({}, '', `/aprender/${courseId}/beginner`)
    setScreen('learn')
  }

  function completeLesson() {
    if (answer !== lesson.answer) return
    const next = [...new Set([...completedLessons, activeLesson])].sort((a, b) => a - b)
    setCompletedByCourse((previous) => ({ ...previous, [activeCourse]: next }))
    try {
      localStorage.setItem(`codesocial-progress-${activeCourse}-v1`, JSON.stringify(next))
      if (activeCourse === 'logic') {
        localStorage.setItem('codesocial-progress-v1', JSON.stringify(next))
        localStorage.setItem('codesocial-lesson-1', 'complete')
      }
    } catch {
      // The lesson remains usable if local storage is unavailable.
    }
    if (activeLesson < lessons.length - 1) {
      const nextLesson = activeLesson + 1
      const nextLevel = levels.find((level) => nextLesson >= level.start && nextLesson < level.end)!.id
      setActiveLesson(nextLesson)
      setActiveLevel(nextLevel)
      window.history.pushState({}, '', `/aprender/${activeCourse}/${nextLevel}/aula-${nextLesson + 1}`)
      setAnswer(null)
      setShowHint(false)
    } else {
      setScreen('learn')
      window.history.pushState({}, '', `/aprender/${activeCourse}/${activeLevel}`)
      setModuleMessage(true)
      window.setTimeout(() => document.getElementById('trilha')?.scrollIntoView({ behavior: 'smooth' }), 50)
    }
  }

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#inicio" onClick={() => setScreen('home')} aria-label="CodeSocial, início">
          <span className="brand-mark">&lt;/&gt;</span><span>CodeSocial</span>
        </a>
        <nav aria-label="Navegação principal">
          <a href="/aprender" onClick={(event) => { event.preventDefault(); window.history.pushState({}, '', '/aprender'); setScreen('topics') }}>Aprender</a>
          <a className="nav-cta" href="/aprender" onClick={(event) => { event.preventDefault(); window.history.pushState({}, '', '/aprender'); setScreen('topics') }}>Começar <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      {screen === 'home' ? (
        <main id="inicio">
          <section className="hero page-width">
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-line" /> PROGRAMAÇÃO PARA COMEÇAR DO ZERO</p>
              <h1>Aprender a programar pode ser <span>simples.</span></h1>
              <div className="topics-marquee" aria-label="O que você vai aprender"><div className="topics-track">{[0,1].map((copy)=><div className="topics-group" key={copy} aria-hidden={copy===1}><span>Lógica</span><i/><span>Python</span><i/><span>Variáveis</span><i/><span>Condicionais</span><i/><span>Loops</span><i/><span>Funções</span><i/></div>)}</div></div>
              <p className="hero-description">Aulas curtas, exemplos do dia a dia e atividades para praticar. Aprenda no seu ritmo, sem cadastro.</p>
              <div className="hero-actions"><a className="button button-primary" href="/aprender" onClick={(event)=>{event.preventDefault();window.history.pushState({},'','/aprender');setScreen('topics')}}>Quero aprender <span aria-hidden="true">→</span></a></div>
              <div className="hero-proof"><span>GRÁTIS</span><i/><span>DO ZERO</span><i/><span>NO SEU TEMPO</span></div>
            </div>
            <div className="hero-mascot-wrap"><div className="mascot-orbit" aria-hidden="true"/><img className="hero-mascot" src="/mascote-bit.png" alt="Bit, mascote do CodeSocial, segurando um livro de programação"/><div className="mascot-greeting"><span>Oi, eu sou o Bit!</span><small>Vamos aprender juntos?</small></div><span className="mascot-spark spark-one" aria-hidden="true">✦</span><span className="mascot-spark spark-two" aria-hidden="true">✦</span></div>
          </section>
        </main>
      ) : screen === 'topics' ? (
        <main className="topics-page page-width">
          <div className="topics-intro">
            <button className="back-link" onClick={() => { window.history.pushState({}, '', '/'); setScreen('home') }}>← Início</button>
            <p className="eyebrow"><span className="eyebrow-line"/> ESCOLHA POR ONDE COMEÇAR</p>
            <h1>O que você quer aprender?</h1>
            <p>Escolha um tema e avance no seu ritmo. Você pode voltar e explorar outros assuntos depois.</p>
          </div>
          <div className="topic-cards">
            <button className="topic-card topic-card-ready" onClick={() => selectCourse('logic')}>
              <span className="topic-icon">01</span><span className="topic-status">TRILHA DISPONÍVEL</span>
              <strong>Lógica de programação</strong><span className="topic-description">Aprenda a organizar ideias, dividir problemas e criar instruções passo a passo.</span>
              <span className="topic-card-bottom">12 aulas · 3 níveis <b aria-hidden="true">→</b></span>
            </button>
            <button className="topic-card topic-card-ready" onClick={() => selectCourse('javascript')}>
              <span className="topic-icon">02</span><span className="topic-status">12 AULAS · 3 NÍVEIS</span>
              <strong>JavaScript</strong><span className="topic-description">Conheça a linguagem usada para criar interações e aplicações para a web.</span>
              <span className="topic-card-bottom">Fundamentos da linguagem <b aria-hidden="true">→</b></span>
            </button>
            <button className="topic-card topic-card-ready" onClick={() => selectCourse('database')}>
              <span className="topic-icon">03</span><span className="topic-status">12 AULAS · 3 NÍVEIS</span>
              <strong>Banco de dados</strong><span className="topic-description">Aprenda como organizar, consultar e relacionar informações.</span>
              <span className="topic-card-bottom">Dados e consultas <b aria-hidden="true">→</b></span>
            </button>
            <button className="topic-card topic-card-ready" onClick={() => selectCourse('python')}>
              <span className="topic-icon">04</span><span className="topic-status">12 AULAS · 3 NÍVEIS</span>
              <strong>Python</strong><span className="topic-description">Conheça uma linguagem versátil e escreva seus primeiros programas.</span>
              <span className="topic-card-bottom">Fundamentos da linguagem <b aria-hidden="true">→</b></span>
            </button>
          </div>
        </main>
      ) : (
        <main className={screen === 'lesson' ? 'lesson-page page-width' : 'learn-page page-width'}>
          {screen === 'lesson' ? <button className="back-link" onClick={() => { window.history.pushState({}, '', `/aprender/${activeCourse}/${activeLevel}`); setScreen('learn') }}>← Voltar para a trilha</button> : <button className="back-link" onClick={() => { window.history.pushState({}, '', '/aprender'); setScreen('topics') }}>Voltar aos temas</button>}
          {screen === 'learn' && (
          <div className="learn-heading"><p className="eyebrow"><span className="eyebrow-line"/> TRILHA DE APRENDIZADO</p><h1>{courses[activeCourse].title}</h1><p>Conclua as aulas em sequência para desbloquear o próximo nível.</p></div>
          )}

          {screen === 'learn' && (
          <section className="path-section page-width" id="trilha">
            <div className="section-heading">
              <div><p className="eyebrow"><span className="eyebrow-line"/> SUA TRILHA</p><h2>{courses[activeCourse].title}</h2></div>
              <p className="section-aside">Aulas com explicações, exemplos e<br/>atividades para praticar cada ideia.</p>
            </div>
            {moduleMessage && <div className="module-message" role="status"><span>🎉</span><p><strong>Trilha concluída!</strong><br/>Você pode revisar as aulas quando quiser.</p><button onClick={() => setModuleMessage(false)} aria-label="Fechar mensagem">×</button></div>}
            <div className="course-path" aria-label={`Trilha completa de ${courses[activeCourse].title}`}>
              {levels.map((level, levelIndex) => {
                const unlocked = completedLessons.length >= level.start
                const completed = completedLessons.length >= level.end
                const current = activeLevel === level.id
                const completedInLevel = completedLessons.filter((index) => index >= level.start && index < level.end).length
                return <section className={`course-level ${unlocked ? 'course-level-unlocked' : 'course-level-locked'} ${current ? 'course-level-current' : ''} ${completed ? 'course-level-complete' : ''}`} key={level.id} aria-label={`${level.title}: ${courses[activeCourse].title}`}>
                  <div className="course-level-heading">
                    <span className={`course-level-marker ${completed ? 'marker-done' : unlocked ? 'marker-unlocked' : ''}`} aria-hidden="true">{completed ? '✓' : unlocked ? String(levelIndex + 1).padStart(2, '0') : '🔒'}</span>
                    <div className="course-level-title"><p className="eyebrow">NÍVEL {String(levelIndex + 1).padStart(2, '0')}</p><h3>{level.title}: {courses[activeCourse].title}</h3><p>{level.description}</p></div>
                    <span className="course-level-status">{completed ? 'CONCLUÍDO' : current ? 'NÍVEL ATUAL' : unlocked ? `${completedInLevel}/${level.end - level.start} AULAS` : `BLOQUEADO · ${level.start} AULAS`}</span>
                  </div>
                  <ol className="course-level-lessons">
                    {lessons.slice(level.start, level.end).map((item, localIndex) => {
                      const courseIndex = level.start + localIndex
                      const available = courseIndex <= completedLessons.length
                      const done = completedLessons.includes(courseIndex)
                      return <li key={item.shortTitle}>
                        <button className={`course-lesson ${available ? 'course-lesson-available' : 'course-lesson-locked'} ${done ? 'course-lesson-done' : ''} ${activeLesson === courseIndex ? 'course-lesson-current' : ''}`} onClick={() => openLesson(courseIndex)} disabled={!available} aria-current={activeLesson === courseIndex ? 'step' : undefined}>
                          <span className="course-lesson-marker" aria-hidden="true">{done ? '✓' : available ? String(localIndex + 1).padStart(2, '0') : '🔒'}</span>
                          <span className="course-lesson-copy"><b>{item.shortTitle}</b><small>{item.intro}</small></span>
                          <span className="course-lesson-status">{done ? 'CONCLUÍDA' : available ? 'COMEÇAR' : 'BLOQUEADA'}</span>
                        </button>
                      </li>
                    })}
                  </ol>
                </section>
              })}
            </div>            <div className="path-foot"><span>{String(completedLessons.length).padStart(2, '0')} / {lessons.length} aulas</span><span className="path-progress"><i style={{ width: `${totalProgress}%` }}/></span><span>{totalProgress}% concluído</span></div>
          </section>
          )}
          {screen === 'lesson' && (
            <div className="lesson-inline lesson page-width" id="lesson-active"><div className="lesson-layout">
            <aside className="lesson-sidebar">
              <a className="lesson-home-link" href={`/aprender/${activeCourse}/${activeLevel}`} onClick={(event) => { event.preventDefault(); window.history.pushState({}, '', `/aprender/${activeCourse}/${activeLevel}`); setScreen('learn') }}>‹ Minha trilha</a>
              <p className="eyebrow"><span className="eyebrow-line"/> {currentLevel.title.toLocaleUpperCase('pt-BR')}</p>
              <h2>{courses[activeCourse].title}</h2>
              <div className="lesson-progress" aria-label={`${completedLessons.length} de ${lessons.length} aulas concluídas`}><span style={{ width: `${(completedLessons.length / lessons.length) * 100}%` }}/></div>
              <p className="sidebar-caption">{completedLessons.length} DE {lessons.length} AULAS CONCLUÍDAS</p>
              <ol>{lessons.map((item, index) => {
                const locked = index > completedLessons.length
                const done = completedLessons.includes(index)
                return <li key={item.shortTitle} className={index === activeLesson ? 'current' : done ? 'lesson-done' : ''}><button onClick={() => openLesson(index)} disabled={locked} aria-current={index === activeLesson ? 'step' : undefined}><span>{done ? '✓' : locked ? '○' : String(index + 1).padStart(2, '0')}</span>{item.shortTitle}{locked && <small>Após a aula anterior</small>}</button></li>
              })}</ol>
              <div className="sidebar-encouragement"><img src="/mascote-bit.png" alt=""/><p><strong>Oi, sou o Bit!</strong>Aprender leva tempo. Você está no caminho certo.</p></div>
            </aside>

            <article className="lesson-content">
              <div className="lesson-heading"><p className="eyebrow">AULA {String(activeLesson + 1).padStart(2, '0')} <span className="lesson-heading-dot">·</span> {lessons.length} AULAS</p><h1>{lesson.title}</h1><p className="lesson-lead">{lesson.intro}</p></div>
              <section className="concept-card"><div className="concept-icon">💡</div><div><h2>A ideia principal</h2><p>{lesson.concept}</p></div></section>
              <section className="example-card"><div className="example-heading"><span className="example-icon">✦</span><div><span className="example-label">EXEMPLO EXPLICADO</span><h2>{lesson.exampleTitle}</h2></div></div>{lesson.code ? <pre className="lesson-code"><code>{lesson.code}</code><span>O computador executa uma linha por vez, de cima para baixo.</span></pre> : <ol className="example-steps">{lesson.example.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, '0')}</span><p>{step}</p></li>)}</ol>}</section>
              <aside className="gentle-tip"><span>🌿</span><p><strong>Dica para lembrar</strong>{lesson.tip}</p></aside>

              <section className="exercise-card" aria-labelledby="exercise-title">
                <div className="exercise-topline"><span className="exercise-label">AGORA É SUA VEZ</span><span className="exercise-count">ATIVIDADE {String(activeLevelLesson + 1).padStart(2, '0')} DE {currentLevel.end - currentLevel.start}</span></div>
                <h2 id="exercise-title">{lesson.question}</h2>
                <p className="exercise-instruction">Escolha uma resposta. Se ficar em dúvida, peça uma dica.</p>
                <div className="answer-options">{lesson.options.map((option, index) => {
                  const selected = answer === index
                  const correct = selected && index === lesson.answer
                  const wrong = selected && index !== lesson.answer
                  return <button key={option} className={`answer-option ${correct ? 'answer-correct' : ''} ${wrong ? 'answer-wrong' : ''}`} onClick={() => setAnswer(index)} aria-pressed={selected}><span className="answer-letter">{String.fromCharCode(65 + index)}</span><span>{option}</span><span className="answer-mark" aria-hidden="true">{correct ? '✓' : wrong ? '↻' : '→'}</span></button>
                })}</div>
                {answer !== null && <p className={`answer-feedback ${answer === lesson.answer ? 'feedback-good' : 'feedback-try'}`} role="status"><span>{answer === lesson.answer ? '✨' : '💛'}</span>{answer === lesson.answer ? lesson.correct : lesson.retry}</p>}
                {showHint && <p className="hint-message" role="status"><span>💡</span>{lesson.hint}</p>}
                <div className="exercise-actions"><button className="hint-button" onClick={() => setShowHint(!showHint)} aria-expanded={showHint}>{showHint ? 'Esconder dica' : 'Preciso de uma dica'} <span aria-hidden="true">{showHint ? '−' : '?'}</span></button><button className="button button-primary lesson-next" disabled={answer !== lesson.answer} onClick={completeLesson}>{activeLesson === lessons.length - 1 ? 'Concluir trilha' : 'Entendi, próxima aula'} <span aria-hidden="true">→</span></button></div>
              </section>
              <p className="lesson-footer-note">Sem pressa. Você pode voltar e rever esta aula quando quiser.</p>
            </article>
          </div>
</div>
          )}
        </main>
      )}
    </>
  )
}
