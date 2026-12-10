# Arquitetura do MVP — CodeSocial

## Objetivo

Descrever a arquitetura inicial do CodeSocial: uma plataforma gratuita para ensinar fundamentos de programação em português, com aulas interativas e execução de Python no navegador. O MVP deve permitir que uma pessoa comece a aprender sem criar uma conta.

Este documento registra uma arquitetura proposta, não uma lista de funcionalidades já implementadas. Consulte [`PADRAO_DO_PROJETO.md`](PADRAO_DO_PROJETO.md) para a organização vigente e verifique o código antes de descrever uma capacidade como disponível.

## Visão geral

A primeira versão é uma aplicação web no lado do cliente, construída com React e TypeScript. O conteúdo educacional é empacotado com a aplicação, o Pyodide executa os exercícios Python no navegador e o LocalStorage guarda o progresso no dispositivo da pessoa.

```mermaid
flowchart TD
    U[Pessoa usuária] --> WEB[Aplicação CodeSocial<br/>React + TypeScript]

    WEB --> LANDING[Página inicial]
    WEB --> TRILHA[Trilha de aprendizagem]
    WEB --> AULA[Aulas e exemplos]
    WEB --> EX[Exercícios interativos]
    WEB --> PROG[Visão de progresso]

    AULA --> CONTENT[Conteúdo dos módulos<br/>JSON local]
    EX --> EDITOR[Editor Python]
    EDITOR --> PY[Pyodide<br/>execução no navegador]
    EX --> CHECK[Correção e feedback]

    TRILHA --> LS[(LocalStorage<br/>progresso local)]
    PROG --> LS
    CHECK --> PROG

    WEB --> FEEDBACK[Formulário externo<br/>feedback voluntário]
```

## Jornada de aprendizagem

1. **Página inicial:** apresenta o projeto e permite começar sem cadastro.
2. **Trilha:** mostra os módulos, o estado de conclusão e a opção de retomar.
3. **Aula:** apresenta teoria curta, exemplos e instruções práticas.
4. **Exercício:** a pessoa escreve e executa Python no editor integrado.
5. **Correção:** a aplicação verifica a resposta e apresenta feedback imediato.
6. **Progresso:** ao concluir atividades, a aplicação atualiza os dados locais.
7. **Feedback do projeto:** a pessoa pode responder a um formulário externo, sem autenticação na plataforma.

## Módulos previstos

| Ordem | Módulo                     | Objetivo                             |
| ----- | -------------------------- | ------------------------------------ |
| 1     | Lógica de programação      | Aprender a resolver problemas.       |
| 2     | Variáveis e tipos de dados | Entender como armazenar informações. |
| 3     | Condicionais               | Tomar decisões com código.           |
| 4     | Loops                      | Automatizar tarefas repetitivas.     |
| 5     | Funções                    | Escrever código reutilizável.        |

## Organização sugerida do código

Esta árvore é uma proposta de arquitetura do MVP, não o retrato dos arquivos atualmente implementados. Para a organização vigente, consulte [`PADRAO_DO_PROJETO.md`](PADRAO_DO_PROJETO.md); para decisões visuais, consulte [`design-system/README.md`](design-system/README.md).

```text
codesocial/
├── public/
├── src/
│   ├── app/                 # Inicialização, rotas e configuração
│   ├── components/          # Componentes visuais compartilhados
│   ├── features/
│   │   ├── learning/        # Aulas e navegação de aprendizagem
│   │   ├── code-editor/     # Editor e integração com Pyodide
│   │   ├── exercises/       # Execução, correção e feedback
│   │   └── progress/        # Leitura e gravação do progresso
│   ├── content/
│   │   └── modules/         # Conteúdo de módulos em JSON
│   ├── pages/               # Início, trilha, aula e avaliação
│   ├── hooks/               # Hooks React compartilhados
│   ├── services/            # Pyodide, armazenamento e integrações
│   ├── types/               # Tipos TypeScript
│   └── utils/               # Funções auxiliares
├── tests/
└── README.md
```

## Dados de conteúdo e exercícios

O conteúdo educacional fica em arquivos locais, organizado por módulo. Cada exercício deve ter, no mínimo:

- enunciado e instruções;
- explicação ou exemplo relacionado;
- código inicial opcional;
- critérios de correção;
- mensagens de feedback para acertos e erros.

A aplicação carrega o exercício, envia o código escrito ao runtime Pyodide e apresenta a saída e o resultado da correção. A correção deve avaliar o resultado esperado do exercício, além de fornecer mensagens claras para ajudar a pessoa a aprender.

## Persistência do progresso

O LocalStorage guarda o estado necessário para retomar no mesmo navegador, como módulos iniciados ou concluídos e exercícios resolvidos. A implementação deve tratar dados ausentes ou inválidos e permitir que a interface continue utilizável caso o armazenamento local não esteja disponível.

Como os dados permanecem no dispositivo, o progresso não sincroniza entre navegadores ou dispositivos e não gera métricas agregadas automaticamente.

## Stack proposta

| Tecnologia   | Responsabilidade                    |
| ------------ | ----------------------------------- |
| React        | Interface e composição da aplicação |
| TypeScript   | Tipagem e estrutura do código       |
| Tailwind CSS | Estilização responsiva              |
| Pyodide      | Execução de Python no navegador     |
| LocalStorage | Progresso local                     |
| GitHub       | Versionamento do código             |
| Vercel       | Publicação da aplicação             |

## Decisões do MVP

- **Sem cadastro:** reduzir as barreiras para iniciar o aprendizado.
- **Sem backend ou banco próprio:** manter a primeira versão simples e executada no navegador.
- **Conteúdo local em JSON:** facilitar a manutenção dos módulos junto ao código da aplicação.
- **Progresso local:** permitir retomar sem criar conta, com dados restritos ao navegador utilizado.
- **Formulário externo:** coletar feedback voluntário sem exigir autenticação na plataforma.
- **Privacidade:** evitar coleta de dados pessoais desnecessários.

## Limites de medição do impacto

O progresso em LocalStorage não é enviado para uma base central. Portanto, a plataforma não consegue contabilizar automaticamente participantes ou exercícios concluídos. Para avaliar o projeto, utilizar avaliações inicial e final e feedback voluntário, registrar evidências de divulgação e relatar somente resultados que tenham sido efetivamente coletados.

## Possíveis evoluções

Certificados, ranking, assistente com IA e autenticação estão fora do escopo essencial do MVP. Caso se torne necessário sincronizar progresso ou obter métricas agregadas, avaliar posteriormente a inclusão de backend e armazenamento centralizado, considerando privacidade, consentimento e necessidade real.

## Referências do projeto

- `CodeSocial_Especificacao.docx` — proposta do produto, escopo funcional, stack e pendências acadêmicas.
