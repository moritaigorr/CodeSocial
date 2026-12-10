# Pyra — instruções permanentes para agentes

## Contexto
Pyra é um nome provisório para um projeto acadêmico: plataforma de ensino de Python, do iniciante ao avançado, 100% gratuita. Não criar preços, checkout, planos, paywall, upsell ou conteúdo comercial. Não inventar números de alunos, avaliações, certificados, links ou funcionalidades existentes.

## Antes de qualquer alteração visual
1. Ler integralmente DESIGN_SYSTEM.md e COMPONENT_GUIDE.md e consultar DESIGN_REFERENCE.png.
2. Inspecionar a arquitetura, estilos, tokens e componentes existentes. Respeitar a stack atual; não migrar framework nem instalar dependências sem necessidade.
3. Identificar componentes reutilizáveis e estados necessários. Preferir composição a duplicação.
4. Implementar usando os tokens semânticos e componentes compartilhados. Não criar cores, fontes, espaçamentos ou estilos locais arbitrários.
5. Se faltar um componente, criar uma variante do existente quando possível; caso contrário, criar um componente compartilhado, documentar sua API e estados no DESIGN_SYSTEM.md e adicioná-lo ao catálogo visual.
6. Alterações na identidade (paleta, fonte, linguagem gráfica, grid ou tokens fundamentais) exigem aprovação do responsável. Não alterar o sistema para acomodar uma única tela.

## Validação obrigatória
- Conferir desktop, tablet e mobile (1440, 1024, 768, 390 e 320 px).
- Verificar foco de teclado, contraste WCAG AA, semântica, estados de interação, carregamento, vazio e erro quando aplicáveis.
- Executar lint, testes e build existentes; se não puder executar, informar isso.
- Quando houver ambiente de navegador, conferir screenshots e comparar com a referência e as telas já implementadas. Não alegar validação visual sem realizá-la.
- Não modificar páginas não relacionadas à tarefa, remover funcionalidades existentes ou substituir o estilo global sem autorização.
- Ao concluir, resumir componentes reutilizados/criados, arquivos alterados, validações e limitações.

## Hierarquia de referência
Requisitos explícitos atuais do responsável > este arquivo e DESIGN_SYSTEM.md > DESIGN_REFERENCE.png (inspiração, não especificação pixel-perfect) > decisões locais. Em conflitos relevantes, registrar o conflito; nunca copiar conteúdo fictício presente no mockup. Manter documentação e implementação sincronizadas.

## Criação de componentes novos
Seguir obrigatoriamente o algoritmo, a matriz visual e a ficha de COMPONENT_GUIDE.md. Não improvisar estilos. Registrar a decisão de reutilizar, criar variante, compor ou criar primitiva. Documentar e incluir no catálogo na mesma alteração; validar consumidores e estados. O manual complementa DESIGN_SYSTEM.md e não substitui seus tokens.
