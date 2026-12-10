# Padrão do projeto — Código Claro

## Direção do produto

Uma plataforma de aprendizagem focada em um curso de Python para iniciantes. A experiência principal combina uma aula prática e um currículo navegável. Novos recursos devem apoiar esse percurso sem competir com a aula.

## Direção visual

Seguir o Pyra Design System v1.1, documentado em `docs/design-system/pyra-v1.1/`. Usar aparência editorial, amigável e monocromática, com Manrope na interface, JetBrains Mono no código, fundo branco, superfícies cinza-claro, texto preto, espaços generosos e contornos finos. Evitar gradientes, sombras pesadas e cartões sem função.

`src/styles/tokens.css` é a fonte central de tokens. Componentes usam tokens semânticos; cores e medidas fundamentais não devem ser duplicadas em estilos locais. A referência PNG é conceitual: não copiar a marca Pinterest nem conteúdo fictício da imagem. Preservar a marca e o conteúdo atual do produto.

## Organização do código

```text
src/
  main.tsx                         inicialização do React
  App.tsx                          composição da experiência e estado da página
  components/                      unidades de interface do fluxo atual
    icons.tsx                      ícones compartilhados da interface
  data/                            conteúdo estático e tipos do curso
    course.ts                      ponto de entrada e ordem dos módulos
    foundations.ts                 aulas de fundamentos
    flow-and-structures.ts         aulas de fluxo e estruturas de dados
    functions-and-project.ts       aulas de funções e projeto final
    types.ts                       tipos usados pelo conteúdo
  styles.css                       ponto de entrada dos estilos
  styles/
    tokens.css                     tokens primitivos, semânticos e de componente
    *.css                          estilos por área, importados em ordem de cascata
  features/                        funcionalidades separadas por domínio, quando crescerem
docs/
  README.md                        índice da documentação
  design-system/
    README.md                      integração do sistema visual no projeto
    pyra-v1.1/                     documentos e referência originais do sistema
scripts/
  check-file-length.mjs            valida o limite de linhas dos arquivos de código
```

### Regras de organização

- `main.tsx` inicializa a aplicação; não deve conter regras da experiência.
- `App.tsx` conecta as áreas da página e mantém o estado que elas compartilham. Mover unidades visuais para componentes quando isso deixar a composição mais fácil de acompanhar.
- `components/` guarda unidades pequenas de interface enquanto o produto tem um único fluxo principal. Ícones e controles usados por mais de uma área podem continuar aqui.
- `features/<domínio>/components/` guarda componentes exclusivos de uma funcionalidade quando o produto ganhar outros fluxos ou quando essa área passar a ter vários arquivos próprios.
- `data/` guarda conteúdo estático e tipos, nunca marcação JSX ou lógica de interface. Um arquivo por módulo mantém as aulas fáceis de localizar; `course.ts` define a ordem de exibição.
- `features/<domínio>/` agrupa interface, regras e dados que pertencem ao mesmo fluxo. Criar essa pasta quando houver comportamento próprio ou vários arquivos relacionados; não criar pastas vazias antecipadamente.
- `styles.css` é o único ponto importado pela aplicação. Folhas específicas ficam em `styles/`; preserve a ordem dos imports porque ela define a cascata.
- Arquivos `.test.ts` e `.test.tsx`, quando criados, ficam junto do módulo que cobrem. Imagens e ícones estáticos ficam em `public/` quando precisam de URL direta; ilustrações importadas por um componente ficam próximas dele.
- Usar `kebab-case` nos nomes de arquivos e pastas; usar `PascalCase` em componentes React e tipos; usar `camelCase` em funções, variáveis e propriedades.
- Manter as dependências em uma direção: a composição pode importar funcionalidades, e funcionalidades podem importar componentes compartilhados e dados. Componentes compartilhados não devem importar a aplicação ou uma funcionalidade específica.

## Qualidade do código

- Limite: cada arquivo de código pode ter no máximo 100 linhas físicas. A regra vale para TypeScript, TSX, JavaScript, CSS, HTML e SVG do projeto; dependências, arquivos gerados e documentação ficam fora dela.
- TypeScript: manter `strict`, `noUnusedLocals`, `noUnusedParameters` e `noFallthroughCasesInSwitch` habilitados.
- Lint: `npm run lint` executa Oxlint com regras de correção e suspeita, verificações dos Hooks do React e acessibilidade JSX.
- Formatação: usar Prettier com a configuração compartilhada do repositório; verificar com `npm run format:check`.
- Tamanho: `npm run check:file-length` falha quando qualquer arquivo de código ultrapassa 100 linhas.
- Verificação completa: `npm run quality` executa lint, formatação, limite por arquivo e build de produção.
- Dividir arquivos por responsabilidade quando chegarem perto do limite; não comprimir código em linhas longas para contornar a regra.

O limite de 100 linhas é uma regra local deste projeto, não um número universal da indústria. O verificador conta linhas físicas e inclui linhas em branco para impedir arquivos longos disfarçados por formatação compacta.

Referências consultadas:

- [Oxlint: configuração e regras](https://oxc.rs/docs/guide/usage/linter/config) — lint de JavaScript, TypeScript e regras de React.
- [TypeScript: opções de configuração](https://www.typescriptlang.org/tsconfig/) — verificações estritas do compilador.
- [React: regras para componentes e Hooks](https://react.dev/reference/rules) — componentes e Hooks devem manter a renderização previsível.
- [Prettier: opções](https://prettier.io/docs/options) — configuração compartilhada de formatação.

## Modelo de conteúdo

O curso é composto por módulos em ordem; cada módulo contém aulas. Cada aula deve ter:

1. `title`: título curto e específico.
2. `summary`: resultado que a pessoa vai aprender, em uma ou duas frases.
3. `code`: exemplo executável e formatado, com nomes de variáveis em português quando isso facilitar o aprendizado.

Evoluções previstas para o modelo: objetivo de aprendizagem, saída esperada, exercício, dica, solução e fontes. Adicionar esses campos como opcionais antes de exigir que todas as aulas antigas sejam reescritas.

```ts
type Lesson = {
  title: string;
  summary: string;
  code: string;
};

type Module = {
  title: string;
  lessons: Lesson[];
};
```

## Padrão de uma aula

1. Identificar posição, módulo e título.
2. Explicar o objetivo em linguagem direta.
3. Mostrar um exemplo curto no editor.
4. Oferecer uma ação de prática ou cópia.
5. Permitir marcar a aula como concluída e avançar.

## Regras de conteúdo

- Escrever em português brasileiro, com tom acolhedor e preciso.
- Apresentar um conceito principal por aula e um exemplo correspondente.
- Usar exemplos consistentes entre código, explicação e resultado.
- Avançar dos fundamentos para controle de fluxo, estruturas de dados, funções e projeto final.
- Atualizar a contagem e o progresso a partir dos dados do curso; não manter totais duplicados na interface.

## Regras para novas funcionalidades

- Preservar navegação por teclado e estados `hover`, `focus` e `disabled`.
- Em telas pequenas, manter o código rolável horizontalmente sem alargar a página.
- Usar HTML semântico e nomes de classe ligados ao papel do componente.
- Colocar conteúdo em `src/data/` e lógica de experiência em componentes; evitar matrizes de aulas dentro da tela.
- Manter dependências pequenas. Adicionar uma biblioteca apenas quando resolver uma necessidade concreta.
