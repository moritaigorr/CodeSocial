# Catálogo visual — Pyra v1.1

## LandingPage

Página pública de entrada. Composição: Header com wordmark Pyra, hero com a
ilustração da estudante e serpente, CTA primário e acesso à trilha,
etapas de aprendizagem, projeto do curso e Footer. A implementação fica em
`src/components/landing-page.tsx`.

| Item           | Contrato                                                                                                          |
| -------------- | ----------------------------------------------------------------------------------------------------------------- |
| API            | Sem props. Dados de módulos e aulas vêm de `src/data/course.ts`.                                                  |
| Ações          | “Começar agora” abre `/#curso`; “Ver trilha completa” abre `/trilha`.                                             |
| Estados        | FAQ fechado/aberto via `details`; entrada sutil do hero e feedback de hover/active nos botões, com foco visível.  |
| Responsivo     | Hero em duas colunas no desktop e empilhado no mobile; navegação mantém seus links acessíveis em telas estreitas. |
| Acessibilidade | Um H1, landmarks semânticos, `summary` nativo e foco visível.                                                     |
| Tokens         | Tipografia, superfícies, bordas, botões, raios, espaçamentos e duração de movimento Pyra.                         |

O hero entra uma vez com opacidade e deslocamento vertical breve. Botões elevam
levemente no hover e retornam ao pressionar; navegação e perguntas do FAQ
transicionam a cor. `prefers-reduced-motion` desativa a entrada e reduz as
transições, sem esconder conteúdo.

## CourseHeader

`isLanding?: boolean` alterna o estado do cabeçalho público. O wordmark de Pyra vem de
`public/pyra-logo.png`. Na landing, remove o item
ativo; na rota `/#curso`, destaca o link Curso. A navegação compartilhada mantém
os links Curso e Trilha; Trilha fica ativa em `/trilha`. O botão “Dúvidas frequentes” abre o FaqDialog.

## LandingModules e LandingAbout

Seções de página, sem props. `LandingModules` apresenta as nove etapas com títulos e resumos em `/trilha`, mantendo a página em uma tela no desktop e tablet; no mobile, preserva a leitura completa com rolagem vertical. A nota informa que as aulas disponíveis começam pelos fundamentos. Cada nível tem uma ilustração original monocromática no estilo Pyra, centralizada acima do título: iniciante (`public/trilha-iniciante-v2.png`), intermediário (`public/trilha-intermediario-v2.png`) e avançado (`public/trilha-avancado-v2.png`). `LandingAbout` explica as etapas de estudo e o projeto integrador planejado. Ambas usam tokens e breakpoints da página.

## CourseRoadmap

Composição da trilha publicada e planejada dentro da página `/curso`. Agrupa
`courseRoadmap` por nível e cruza títulos com `roadmapStatus`; etapas planejadas
não oferecem navegação para aulas inexistentes.

| Item           | Contrato                                                                 |
| -------------- | ------------------------------------------------------------------------ |
| API            | Sem props; lê `courseRoadmap` e `roadmapStatus` locais.                  |
| Estados        | Status textual: disponível, parcialmente disponível ou planejado.        |
| Responsivo     | Três colunas no desktop, duas em tablet, uma no mobile.                  |
| Acessibilidade | Seção com heading e listas ordenadas por nível, sem controles fictícios. |

## LessonConcept e LessonPractice

Composições usadas por `LessonPanel` quando a aula tem `Lesson.learning`.
O contrato contém objetivo, explicação, passos comentados, prática, abordagem
sugerida, pergunta de retomada e orientação de depuração.

| Item           | Contrato                                                                       |
| -------------- | ------------------------------------------------------------------------------ |
| API            | `content: LearningContent`; conteúdo em `src/data/lesson-content/`.            |
| Estados        | Abordagem e depuração começam fechadas em `details`, expansíveis pelo teclado. |
| Responsivo     | Texto limitado a 70ch; sequência vertical em qualquer viewport.                |
| Acessibilidade | Headings h3, lista ordenada e `summary` nativo.                                |

A abordagem é orientação estática, não avaliação automática. O editor comunica
que a execução real de Python ainda não existe nesta página. `CodeEditor` aceita
`codeKind?: "python" | "terminal"` e identifica o grupo acessivelmente como
código Python ou comandos do terminal. A ação “Como executar” abre a orientação
de execução externa; ela não simula uma execução.

## LearningIllustration e ModuleJourney

`LearningIllustration` usa a personagem estudante e a serpente Python em
`public/pyra-learning-hero.png`; a figura é decorativa e fica fora da árvore
acessível. O FAQ inclui a pose de pergunta em
`public/pyra-learning-faq.png`, também decorativa. Ambas são imagens
transparentes derivadas visualmente da prancha do sistema, sem props ou estados.
`CourseHeader` exibe o wordmark de `public/pyra-logo.png`, incluindo a mesma
marca na landing e no curso. `LandingModules` agrupa as nove etapas do roteiro
em três seções ordenadas por nível. A tela usa H1 para o título; cada grupo tem
um título H3 e uma lista
ordenada com títulos H4, resumos curtos e numeração contínua de 01 a 09. O aviso
de disponibilidade fica junto ao título da trilha. Usa divisórias sem cartões;
uma coluna no mobile, duas em tablet e três no desktop. A ordem DOM acompanha a
sequência de estudo. Não há interação ou teclado especial nos grupos.

## FaqDialog

Composição de FAQ acionada pelo botão “Dúvidas frequentes” no `CourseHeader`.
Usa `<dialog>` nativo e botões de acordeão com `aria-expanded` e `aria-controls`.
Em telas largas, reutiliza a ilustração de FAQ à esquerda do painel branco; em telas estreitas, a imagem fica acima. A ilustração flutua verticalmente e respeita movimento reduzido. O botão X tem 44 px e nome acessível “Fechar”; perguntas abrem respostas com transição de altura e opacidade.

| Item           | Contrato                                                                              |
| -------------- | ------------------------------------------------------------------------------------- |
| API            | Sem props; perguntas e respostas são exibidas por `src/components/faq-accordion.tsx`. |
| Ações          | Abrir pelo header, fechar pelo botão, Escape ou mecanismo nativo do diálogo.          |
| Estados        | Diálogo fechado/aberto; acordeões expandidos/recolhidos com transição suave.          |
| Responsivo     | Largura limitada e conteúdo com rolagem interna em telas baixas.                      |
| Acessibilidade | Botão nativo, nome acessível do diálogo, foco contido e devolvido pelo `<dialog>`.    |
| Tokens         | Cores, bordas, raios e espaçamentos semânticos Pyra.                                  |
