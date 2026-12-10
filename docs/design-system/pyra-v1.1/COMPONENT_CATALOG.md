# Catálogo visual — Pyra v1.1

## LandingPage

Página pública de entrada. Composição: Header com wordmark Pyra, hero com a
ilustração da estudante e serpente, CTA primário e secundário, módulos reais,
etapas de aprendizagem, projeto do curso, FAQ nativo com a pose de dúvida e
Footer. A implementação fica em
`src/components/landing-page.tsx`.

| Item           | Contrato                                                                                                         |
| -------------- | ---------------------------------------------------------------------------------------------------------------- |
| API            | Sem props. Dados de módulos e aulas vêm de `src/data/course.ts`.                                                 |
| Ações          | “Começar agora” abre `/#curso`; “Ver módulos” navega para `#modulos`.                                            |
| Estados        | FAQ fechado/aberto via `details`; entrada sutil do hero e feedback de hover/active nos botões, com foco visível. |
| Responsivo     | Hero em duas colunas no desktop e empilhado no mobile; módulos em três, duas e uma coluna.                       |
| Acessibilidade | Um H1, landmarks semânticos, `summary` nativo e foco visível.                                                    |
| Tokens         | Tipografia, superfícies, bordas, botões, raios, espaçamentos e duração de movimento Pyra.                        |

O hero entra uma vez com opacidade e deslocamento vertical breve. Botões elevam
levemente no hover e retornam ao pressionar; navegação e perguntas do FAQ
transicionam a cor. `prefers-reduced-motion` desativa a entrada e reduz as
transições, sem esconder conteúdo.

## CourseHeader

`isLanding?: boolean` alterna o cabeçalho público. O wordmark de Pyra vem de
`public/pyra-logo.png`. Na landing, remove o item
ativo; na rota `/#curso`, destaca o link Curso. A navegação compartilhada mantém
apenas o link Curso ao lado da marca.

## LandingModules e LandingAbout

Seções de página, sem props. `LandingModules` apresenta o roteiro planejado de
nove etapas de `src/data/course-roadmap.ts`; não representa aulas publicadas nem
exibe contagens futuras. Uma nota informa que as aulas disponíveis começam pelos
fundamentos. `LandingAbout` explica as etapas de estudo e o projeto integrador
planejado, e mantém perguntas nativas expansíveis. Ambas usam tokens e
breakpoints da página. A lista ocupa uma viewport: três colunas no desktop, duas
em tablet e uma em mobile. A segunda viewport reúne etapas e projeto; em mobile,
o conteúdo pode continuar abaixo da dobra conforme a altura.

## LearningIllustration e ModuleJourney

`LearningIllustration` usa a personagem estudante e a serpente Python em
`public/pyra-learning-hero.png`; a figura é decorativa e fica fora da árvore
acessível. O FAQ inclui a pose de pergunta em
`public/pyra-learning-faq.png`, também decorativa. Ambas são imagens
transparentes derivadas visualmente da prancha do sistema, sem props ou estados.
`CourseHeader` exibe o wordmark de `public/pyra-logo.png`, incluindo a mesma
marca na landing e no curso. `ModuleJourney` é uma lista ordenada de etapas do
roteiro, gerada por `LandingModules`: índice visual, nível, título e resumo.
Usa divisórias sem superfície de cartão; uma coluna no mobile, duas em tablet e
três no desktop. A ordem DOM preserva a sequência de leitura. Nenhum teclado
especial é necessário.
