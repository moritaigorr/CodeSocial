# Pyra — Manual de criação de novos componentes v1.1

Este manual é obrigatório para qualquer interface que ainda não tenha um padrão definido. Complementa DESIGN_SYSTEM.md; os tokens e regras daquele documento prevalecem. A referência visual é inspiração, não autorização para copiar ativos ou inventar dados. Pyra é um projeto acadêmico gratuito.

## 1. Algoritmo de criação
1. Defina a finalidade em uma frase: quem usa, qual tarefa executa, qual resultado espera. Identifique conteúdo obrigatório, ações, estados, dependências e restrições de acessibilidade.
2. Inspecione o catálogo, código, tokens e telas existentes. Se houver um componente equivalente, reutilize-o. Se mudar apenas tamanho, aparência ou estado, crie uma variante. Se houver várias primitivas combinadas para um objetivo específico, crie uma composição. Crie uma primitiva nova somente se nenhuma combinação resolver a necessidade.
3. Esboce a anatomia antes de codificar: superfície (se necessária), cabeçalho, conteúdo, ações e feedback. Elimine elementos sem função. Defina ordem de leitura e uma ação principal por grupo de decisão, não por força em cada card.
4. Escolha exclusivamente tokens existentes e os padrões da matriz abaixo. Não invente cores, raios, fontes, sombras ou espaçamentos. Se houver lacuna real, documente a proposta e solicite aprovação antes de modificar fundamentos. Não use valores arbitrários como atalho.
5. Defina contrato: nome semântico, entradas/props, variantes, eventos, estados, conteúdo longo, comportamento responsivo e teclado. Separe apresentação de dados e lógica de negócio; siga a stack existente.
6. Implemente a menor solução reutilizável, sem duplicar primitivas. Inclua exemplos reais ou claramente marcados como demonstração; jamais invente funcionalidades do curso.
7. Adicione ao catálogo visual e documente anatomia, API, tokens, variantes, estados, acessibilidade e exemplos de uso. Atualize DESIGN_SYSTEM.md quando o padrão for novo.
8. Valide antes de concluir: comparação visual com componentes existentes, viewport 320/390/768/1024/1440 px, zoom 200%, teclado, contraste WCAG AA, conteúdo longo, estados e testes disponíveis. Informe limitações; não alegue execução sem evidência.

## 2. Gramática visual — matriz de decisões
| Necessidade | Escolha padrão |
|---|---|
| Conteúdo de leitura | Fundo bg, texto text, sem card desnecessário |
| Agrupar conteúdo relacionado | Card branco, raio lg (16), borda 1px border, padding space-5 (24) / space-4 (16 mobile) |
| Região secundária | surface ou subtle, sem sombra decorativa |
| Painel de destaque | Preto ou superfície cinza; texto com contraste; uso pontual |
| Ação principal | Button primary, pill, altura 48px, texto claro |
| Ação alternativa | Button secondary ou ghost; evitar dois CTAs dominantes |
| Campo ou opção selecionável | Contorno border-interactive, raio md (12), label visível; seleção com texto/ícone e indicador |
| Ícone | Mesma biblioteca outline, 16/20/24px, traço 1.5–2px |
| Código | CodeBlock, fonte code, fundo text, rolagem interna; copiar quando pertinente |
| Separar elementos | space-2/3 para elementos próximos, space-4/5 entre grupos, space-6/7 para blocos |
| Feedback | Texto explícito + ícone; não depender de cor; sem semáforo colorido |
| Elevação | shadow-sm somente quando houver sobreposição ou elevação funcional |
| Movimento | duration-fast/normal; respeitar redução de movimento |

As medidas acima referenciam os tokens de DESIGN_SYSTEM.md. Bordas decorativas não substituem contornos acessíveis. Não confundir minimalismo com esconder controles ou reduzir legibilidade.

## 3. Estados e comportamento
- Default: superfície clara e hierarquia legível. Hover: mudança discreta de superfície/contorno, nunca o único sinal de ação.
- Focus-visible: contorno de 2px com offset de 3px e contraste com o fundo. Active: feedback imediato sem deslocar layout.
- Selected: contorno escuro e indicador visível, com semântica apropriada (checked, pressed ou selected conforme o controle).
- Disabled: indisponibilidade real, sem clique; informar motivo quando necessário.
- Loading: manter dimensões, comunicar carregamento e impedir ações duplicadas quando pertinente.
- Erro/sucesso: ícone e mensagem explícita, associada ao campo ou região; mensagem dinâmica anunciada quando necessário.
- Vazio: explicar a ausência e oferecer próximo passo útil quando houver.
- Nem todo componente precisa de todos os estados: documente os aplicáveis e justifique os demais.
- Desktop: use grid do sistema. Mobile: empilhe conteúdo, preserve ordem semântica, ações e alvos de toque de 44px para controles do sistema; não esconda funções essenciais. Sem overflow da página.

## 4. Exemplos de criação a partir da gramática
### QuizQuestion (composição de domínio)
Anatomia: indicador de questão, enunciado H3, grupo de opções, feedback e ação de verificar/continuar. Use Card quando a questão precisar de delimitação; opções com controles radio nativos e label clicável, contorno interativo e raio md. Seleção com radio marcado e contorno escuro. Reutilize Button primary e Feedback. Após verificar, mostre resposta correta/incorreta e explicação em texto; não use apenas verde/vermelho. Não avance automaticamente. No mobile, opções e ações empilhadas. Estados: sem seleção, selecionado, verificado correto/incorreto, indisponível se pertinente. Contrato sugerido: question, options, selectedId, onSelect, onSubmit, feedback; adaptar à stack. Não inventar gabarito.

### PythonEditor (composição de domínio)
Anatomia: toolbar com nome do arquivo, área de edição mono, ação Executar e região de saída. Reutilize Button, IconButton, CodeBlock e Feedback. Superfície de código escura e moldura raio lg; toolbar clara; saída com texto explícito de erro ou resultado. No desktop, editor e saída podem ficar lado a lado; no mobile, saída abaixo. Estados: inicial, editando, executando, resultado, erro, indisponível. Contrato sugerido: value, onChange, onRun, output, status. Usar editor acessível compatível com a stack; se não existir execução Python segura, não simular execução nem prometer funcionamento; apresentar a limitação. Preservar código do aluno.

### LessonProgress (composição de domínio)
Anatomia: título, contagem real de aulas, Progress e lista de etapas se necessária. Use barra preta em trilho cinza, texto com progresso e ícone de conclusão. Sem dados, mostrar estado desconhecido em vez de inventar percentual. No mobile, empilhar; não depender apenas de cor. Contrato sugerido: completed, total, currentLesson; validar dados e tratar total zero.

### Modal de confirmação (primitiva, somente se não houver equivalente)
Usar mecanismo de diálogo acessível da stack. Superfície branca, raio xl, padding space-5, título H3, texto Body, ações primary/secondary, overlay neutro definido centralmente se aprovado e necessário. Foco inicial adequado, contenção de foco, Escape quando apropriado e retorno ao acionador; não usar modal para leitura longa. Mobile: ajustar largura à viewport com margens do grid e rolagem interna.

## 5. Ficha obrigatória para cada novo componente
```text
Nome e categoria: ui | layout | learning
Problema e finalidade:
Componentes reutilizados / motivo da criação:
Anatomia e ordem de leitura:
Tokens consumidos:
API (props/entradas, eventos, valores padrão):
Variantes e estados aplicáveis:
Regras responsivas:
Semântica, teclado e acessibilidade:
Exemplos no catálogo:
Testes e validações realizadas:
Limitações / decisões pendentes:
```
Nomear pelo propósito (QuizQuestion), não pela aparência (RoundedBlackBox). Não criar variantes para uma única página se composição resolve. Não acoplar componente genérico a dados de um módulo específico. Mudanças em componentes compartilhados exigem verificar consumidores existentes.

## 6. Critério de aceite
O componente deve funcionar corretamente, compartilhar tokens e primitivas, ter hierarquia coerente, ser reconhecível como parte do Pyra mesmo sem logotipo e estar documentado no catálogo. Deve continuar funcional com teclado, conteúdo longo, zoom e telas pequenas. Se falhar, corrija a composição antes de alterar o sistema. Exceções aos fundamentos só com aprovação registrada.

Os exemplos são especificações propostas, não componentes já implementados ou testados.
