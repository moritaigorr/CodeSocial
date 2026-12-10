# Design system

Pyra v1.1 é a referência visual aplicada ao CodeSocial. O nome Pyra é
provisório e não substitui a marca atual do produto.

## Fonte de verdade

- [Design system v1.1](pyra-v1.1/DESIGN_SYSTEM.md): identidade, tokens,
  tipografia, layout, estados e padrões de componentes.
- [Manual de componentes v1.1](pyra-v1.1/COMPONENT_GUIDE.md): processo,
  anatomia, API, estados, acessibilidade e aceitação de componentes.
- [Referência visual](pyra-v1.1/DESIGN_REFERENCE.png): inspiração conceitual;
  não copiar a marca do Pinterest nem conteúdo fictício do mockup.
- [Workflow permanente](pyra-v1.1/AGENTS.md): regras detalhadas para agentes.
- [`/AGENTS.md`](../../AGENTS.md): entrada obrigatória do workflow no repositório.

## Integração no produto

Tokens primitivos, semânticos e de componentes ficam em
[`src/styles/tokens.css`](../../src/styles/tokens.css). Componentes consomem os
tokens semânticos. A composição de estilos começa em `src/styles.css`; estilos
de estrutura e componentes ficam em `src/styles/`.

Antes de alterar a interface, leia os documentos acima e confira os componentes
e tokens já existentes. Não altere a identidade ou os tokens fundamentais para
resolver uma necessidade de uma única tela.
