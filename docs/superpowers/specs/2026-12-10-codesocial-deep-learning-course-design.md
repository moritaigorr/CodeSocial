# Design: ambiente de aprendizagem aprofundado

## Intenção

Evoluir `/curso` de uma tela centrada em exemplo de código para um ambiente que
ensina Python de modo progressivo, apoia a prática e orienta o aluno do zero ao
avançado. A interface precisa separar aulas publicadas do roteiro planejado.

## Objetivos

- Ajudar iniciantes a entender o objetivo, o conceito, o código e como praticar.
- Apoiar a passagem de exemplos resolvidos para exercícios independentes.
- Ensinar leitura de erros e depuração junto dos conceitos pertinentes.
- Dar uma visão coerente da trilha até tópicos avançados sem afirmar que o
  conteúdo planejado já está publicado.
- Preservar marca, tokens Pyra, navegação, editor e progresso já existentes.
- Manter os arquivos de código em até 100 linhas físicas.

## Fora de escopo

- Backend, contas, sincronização de progresso, recomendação adaptativa ou IA.
- Simular execução Python, feedback de avaliação ou exercícios ainda sem
  suporte funcional real.
- Certificados, métricas sociais, preços, links ou promessas de resultado.
- Reescrever ou alterar a identidade visual e os tokens fundamentais.

## Abordagens consideradas

1. Catálogo de cursos: melhora a descoberta, mas deixa a aprendizagem atual
   superficial.
2. Ambiente de aprendizagem aprofundado (escolhido): enriquecer a aula atual e
   o percurso progressivo, usando recursos pedagógicos compatíveis com a stack.
3. Plataforma curricular completa: especificar e publicar de imediato todas as
   aulas e avaliações até o avançado; volume não cabe de forma responsável em
   uma única mudança e conflita com a distinção entre conteúdo real e planejado.

## Experiência proposta

- Preservar o shell atual, a seleção de aula e o editor existente.
- Na aula, apresentar objetivo de aprendizagem, explicação em blocos curtos,
  exemplo trabalhado e leitura linha a linha, ideia-chave, prática graduada,
  erros frequentes/de depuração quando aplicável e retomada do que foi aprendido.
- Usar retomada ativa e revisão distribuída como instruções pedagógicas dentro
  do conteúdo, sem alegar agendamento automático não implementado.
- Oferecer andaimes em sequência: prever/ler código, completar ou ordenar
  passos quando o exercício suportar isso, alterar exemplo e escrever solução.
  Qualquer exercício publicado deve ter enunciado, resposta/critério e feedback
  real; não simular verificação automatizada inexistente.
- Exibir um mapa curricular de iniciante, intermediário e avançado. Associar as
  12 aulas existentes aos módulos publicados e sinalizar as etapas futuras
  explicitamente como planejadas e não selecionáveis como aula.
- Usar conteúdo em português, conciso, tecnicamente correto e com exemplos
  executáveis na capacidade já oferecida pelo editor.

## Conteúdo e evidência

Basear o roteiro técnico no plano curricular local e nas fontes já registradas
em `docs/PLANO_CURRICULAR_PYTHON.md`, conferindo conteúdos contra documentação
oficial de Python e CS2023. Aplicar prática de recuperação e espaçamento,
exemplos guiados que perdem suporte gradualmente e feedback instrucional para
erros de programação. Exercícios de Parsons são adequados como andaime, mas
precisam de interface/validação verdadeira antes de serem expostos como recurso.
Registrar fontes e limites de evidência na documentação do projeto.

## Componentes e estados

Reutilizar `LessonPanel`, `Curriculum`, `CurriculumModule`, `CodeEditor`, tokens
e estilos existentes. Criar composições de conteúdo da aula apenas se o contrato
necessário não couber na estrutura existente; documentar a API e os estados no
guia e catálogo visual conforme exigido. Manter estados de aula atual/concluída,
roteiro publicado/planejado, saída do editor e exercício sem resposta/resolvido
quando implementado. Controles sem ação real não serão interativos.

## Responsividade e acessibilidade

Manter ordem semântica e marcos de navegação. Garantir teclado, foco visível,
contraste AA, cabeçalhos ordenados, labels e estado anunciado. Verificar
1440/1024/768/390/320 px, sem overflow horizontal; respeitar movimento reduzido.

## Validação

Executar `npm run quality`, validar e corrigir arquivos acima de 100 linhas,
executar os testes existentes do projeto e revisar a interface no navegador nos
cinco viewports, estados, teclado e foco. Relatar apenas inspeções efetivamente
feitas e limitações de execução do editor.
