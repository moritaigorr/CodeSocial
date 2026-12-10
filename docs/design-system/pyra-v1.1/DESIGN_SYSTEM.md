# Pyra — Design System v1.1

## 1. Objetivo e identidade

Plataforma acadêmica gratuita para ensinar Python do zero ao avançado. Visual editorial, amigável, minimalista, monocromático e com personalidade. A experiência deve parecer um ambiente de aprendizagem, não uma loja ou dashboard corporativo. Nome Pyra provisório. A referência visual é conceitual: não reproduzir literalmente o símbolo do Pinterest nem números, avaliações ou promessas de certificado exibidas no mockup. Criar marca própria e usar ativos originais ou com licença compatível, registrando autoria e licença.

## 2. Fundamentos visuais

- Fundo predominantemente branco, superfícies secundárias cinza-claro, preto para hierarquia e ações principais.
- Tipografia forte, espaços generosos, contornos finos, formas orgânicas e ilustrações monocromáticas.
- Sem gradientes, glassmorphism, neon, sombras pesadas, emojis como ícones de navegação ou decoração gratuita.
- Priorizar legibilidade e conteúdo; não transformar tudo em cartões. Usar preto sólido em áreas de destaque pontuais.

## 3. Tokens (fonte única)

Implementar em arquivo central de tokens, em CSS custom properties ou mecanismo equivalente da stack. Componentes consomem tokens semânticos, não valores hexadecimais repetidos. Valores abaixo são decisões propostas para tornar o conceito implementável.

```css
:root {
  --color-bg: #ffffff;
  --color-surface: #f7f7f7;
  --color-surface-raised: #ffffff;
  --color-subtle: #eaeaea;
  --color-border: #c4c4c4;
  --color-border-interactive: #767676;
  --color-text: #111111;
  --color-muted: #595959;
  --color-primary: #000000;
  --color-on-primary: #ffffff;
  --color-primary-hover: #333333;
  --color-focus: #111111;
  --font-ui: "Manrope", system-ui, sans-serif;
  --font-code: "JetBrains Mono", ui-monospace, monospace;
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 24px;
  --space-6: 32px;
  --space-7: 48px;
  --space-8: 64px;
  --space-9: 80px;
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 24px;
  --radius-pill: 999px;
  --shadow-sm: 0 2px 8px rgb(0 0 0 / 5%);
  --duration-fast: 150ms;
  --duration-normal: 200ms;
  --content-max: 1280px;
}
```

Usar cinza #C4C4C4 apenas em divisórias decorativas; campos e controles que dependem de contorno para identificação usam border-interactive. Estados de sucesso, aviso e erro permanecem monocromáticos, diferenciados por ícone, texto e padrão visual, nunca apenas cor. Tema claro é o padrão; não introduzir modo escuro sem requisito.

## 4. Tipografia

Manrope para toda interface; JetBrains Mono para código. Usar fontes locais ou fontes licenciadas com fallback. Não misturar famílias por página.

| Papel   | Desktop (px tamanho/linha) | Mobile | Peso |
| ------- | -------------------------- | ------ | ---- |
| Display | 64/72                      | 40/48  | 800  |
| H1      | 48/56                      | 32/40  | 700  |
| H2      | 32/40                      | 26/34  | 700  |
| H3      | 24/32                      | 20/28  | 700  |
| Body    | 16/24                      | 16/24  | 400  |
| Label   | 14/20                      | 14/20  | 600  |
| Caption | 12/16                      | 12/16  | 500  |
| Code    | 14/22                      | 14/22  | 400  |

Um H1 por página, hierarquia sem saltos indevidos. Limitar texto longo de aula a aproximadamente 70 caracteres por linha. Definir escala tipográfica central, preferencialmente em rem. Não usar caption para conteúdo essencial.

## 5. Layout responsivo

| Viewport                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Colunas | Gutter | Margem mínima               |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ------ | --------------------------- |
| 320–767 px                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | 4       | 16 px  | 16 px (24 a partir de 390)  |
| 768–1023 px                                                                                                                                                                                                                                                                                                                                                                                                                                                                | 8       | 24 px  | 32 px                       |
| 1024+ px                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | 12      | 24 px  | 48 px (80 a partir de 1440) |
| Container centralizado com máximo de 1280 px. Seções separadas por 64–80 px desktop, 48 px mobile; cards com padding 24 px desktop, 16 px mobile. Hero: duas colunas no desktop, texto seguido da ilustração em telas pequenas. Cards de trilhas: três colunas desktop, duas quando couber no tablet, uma no mobile. Nunca reduzir texto até ficar ilegível para manter um layout. Sem rolagem horizontal da página; blocos de código e tabelas podem ter rolagem própria. |

## 6. Componentes compartilhados

| Componente            | Regra visual e funcional                                                                                                              |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Button                | Primary preto/branco; secondary contorno escuro; ghost sem contorno. Altura 48 px padrão, 44 px compacto; pill; ícone opcional 20 px. |
| IconButton            | 44 × 44 px, nome acessível, circular, variantes compartilhadas.                                                                       |
| Card                  | Fundo branco, raio 16 px, borda 1 px; padding 24/16 px. Sombra apenas quando indicar elevação.                                        |
| Input / Search        | Altura 48 px, raio 12 px, label visível, placeholder auxiliar, contorno acessível.                                                    |
| Badge                 | Fundo cinza-claro, texto escuro, pill; usar apenas para nível/status significativo.                                                   |
| Progress              | Trilho cinza, preenchimento preto, valor textual e semântica acessível.                                                               |
| Accordion             | Divisórias finas, título com chevron, aria-expanded e teclado.                                                                        |
| Header / Footer       | Mesma marca, navegação e container em todas as páginas públicas.                                                                      |
| Sidebar / Breadcrumb  | Orientação dentro do curso, item atual marcado com texto, peso e indicador.                                                           |
| CodeBlock             | Fundo #111111, texto branco/cinza com contraste, fonte mono, copiar código e rolagem interna.                                         |
| Lesson / ModuleCard   | Título, nível, descrição, progresso real quando disponível e ação clara.                                                              |
| Feedback / EmptyState | Ícone, mensagem útil e ação de recuperação quando apropriada.                                                                         |

Estados obrigatórios conforme aplicabilidade: default, hover, focus-visible, active, disabled, loading, selected, erro, sucesso e vazio. Focus-visible: contorno de 2 px com offset 3 px, adaptado ao fundo para contraste. Disabled realmente não interativo; loading mantém dimensões e evita acionamento repetido. Usar transições 150–200 ms e respeitar prefers-reduced-motion. Elementos clicáveis devem ser links ou botões semânticos; não aninhar controles interativos.

## 7. Ícones e ilustrações

Usar biblioteca única de ícones outline (Lucide como sugestão se compatível com a stack), tamanhos 16/20/24 px, traço 1.5–2 px consistente. Ilustrações originais em SVG quando possível: personagem estudante, serpente amigável, formas arredondadas, áreas pretas sólidas, linhas uniformes, fundo cinza orgânico, sem cores extras ou detalhes realistas. Usar imagens decorativas com alt vazio; descrever as informativas. Não reutilizar logotipo de terceiros como marca Pyra. Preferir ativos próprios em vez de copiar Pinterest; registrar fonte, licença e atribuição em docs/assets.md.

## 8. Padrões de páginas

- Home: header, hero com título 'Aprenda Python do iniciante ao avançado', texto sobre projeto acadêmico gratuito, CTA 'Começar agora', secundário 'Ver módulos', módulos reais do curso, como funciona (Estude → Pratique → Construa), projeto acadêmico, FAQ e footer. Ver catálogo e API em [COMPONENT_CATALOG.md](COMPONENT_CATALOG.md).
- Catálogo: título, busca/filtros quando úteis, cards de módulos por nível e estados de lista vazia.
- Módulo: título, objetivo, lista de aulas, pré-requisitos quando definidos, progresso se houver suporte.
- Aula: navegação lateral no desktop e menu acessível mobile, conteúdo de leitura, exemplos de código, exercícios e navegação anterior/próxima.
- Projetos: cards com objetivos, nível, requisitos e instruções reais; não simular links ou repositórios.
- Progresso/perfil: somente se exigido; manter acesso gratuito. Login é opcional e depende dos requisitos reais, não do mockup.

Trilha sugerida (não currículo obrigatório): iniciante — variáveis, lógica, condicionais, laços, funções; intermediário — coleções, arquivos, exceções, módulos, POO, APIs; avançado — testes, arquitetura, concorrência e projetos completos. Não inventar conteúdo concluído.

## 9. Arquitetura sugerida (adaptar ao repositório existente)

```
src/
  styles/       # tokens e estilos globais
  components/
    ui/         # primitives reutilizáveis
    layout/     # header, footer, container, sidebar
    learning/   # componentes de domínio
  pages/        # composição das telas, ou roteamento da stack
  assets/       # ilustrações e marca
```

Manter uma página de catálogo visual de componentes (ex. /design-system em desenvolvimento, ou Storybook se já existente). Incluir todos os estados, escala tipográfica, tokens e exemplos responsivos. Não adicionar framework ou biblioteca apenas para copiar esta árvore.

## 10. Como evoluir sem perder o padrão

1. Ler AGENTS.md e este documento, conferir a imagem e telas existentes.
2. Definir intenção da tela e identificar padrões existentes.
3. Montar com componentes existentes e tokens centrais; evitar CSS específico de página além de composição/layout.
4. Se faltar padrão, estender variante ou criar componente reutilizável; adicionar estados, exemplo no catálogo e documentação na mesma alteração.
5. Não introduzir novos tokens fundamentais sem aprovação; justificar qualquer exceção documentada.
6. Validar com screenshots em 1440/1024/768/390/320 px, teclado, contraste WCAG AA (4.5:1 texto normal, 3:1 texto grande e elementos relevantes), zoom, conteúdo longo, estados e testes existentes.
7. Atualizar versão/histórico se houver mudança aprovada. Se imagem e documentação divergirem, seguir a documentação e os requisitos atuais.

## 10.1. Manual de criação de componentes

Consultar obrigatoriamente COMPONENT_GUIDE.md para qualquer componente novo ou variante. O manual define algoritmo, gramática visual, estados, exemplos de composição e ficha de documentação. Os tokens deste documento prevalecem.

## 11. Checklist de aceite por tela

- [ ] Nenhum elemento comercial ou dado inventado.
- [ ] Paleta, fonte, grid, raios e espaçamentos centralizados respeitados.
- [ ] Componentes compartilhados em vez de duplicações.
- [ ] Hierarquia clara, espaços em branco e linguagem gráfica consistente.
- [ ] Teclado, foco, contraste, labels e estados acessíveis.
- [ ] Responsividade sem overflow da página.
- [ ] Catálogo e documentação atualizados quando necessário.
- [ ] Build/lint/testes e inspeção visual executados ou limitações declaradas.

## Histórico

- v1.0: definição inicial proposta a partir da referência monocromática. Ainda não validada em uma implementação real.

- v1.1: manual de criação de componentes incorporado; fundamentos visuais preservados.
