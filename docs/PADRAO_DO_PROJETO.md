# Padrão do projeto — Código Claro

## Direção do produto

Uma plataforma de aprendizagem focada em um curso de Python para iniciantes. A experiência principal combina uma aula prática e um currículo navegável. Novos recursos devem apoiar esse percurso sem competir com a aula.

## Direção visual

- Interface editorial e minimalista, com bastante espaço em branco.
- Fundo cinza muito claro, superfícies brancas, texto azul-marinho e azul como cor de ação.
- Tipografia de leitura sem serifa; código em fonte monoespaçada.
- Bordas finas e sombras discretas. Evitar gradientes, ilustrações decorativas e cartões redundantes.
- Layout em duas colunas no desktop; no celular, currículo antes da aula.
- Estados interativos precisam ter foco visível, rótulos acessíveis e feedback direto.

## Organização do código

```text
src/
  App.tsx              composição da tela e estado da experiência
  styles.css           tokens visuais, componentes e regras responsivas
  data/course.ts       tipos e conteúdo do curso
  components/          componentes reutilizáveis quando a interface crescer
  features/            fluxos maiores isolados por domínio
```

Manter a composição da página em `App.tsx` enquanto a experiência for pequena. Ao surgir uma segunda tela ou uma unidade interativa independente, mover a unidade para `components/` ou `features/` sem duplicar estilos e regras.

## Modelo de conteúdo

O curso é composto por módulos em ordem; cada módulo contém aulas. Cada aula deve ter:

1. `title`: título curto e específico.
2. `summary`: resultado que a pessoa vai aprender, em uma ou duas frases.
3. `code`: exemplo executável e formatado, com nomes de variáveis em português quando isso facilitar o aprendizado.

Evoluções previstas para o modelo: objetivo de aprendizagem, saída esperada, exercício, dica, solução e fontes. Adicionar esses campos como opcionais antes de exigir que todas as aulas antigas sejam reescritas.

```ts
type Lesson = {
  title: string
  summary: string
  code: string
}

type Module = {
  title: string
  lessons: Lesson[]
}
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
