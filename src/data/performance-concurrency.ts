import type { Module } from "./types";
import { defineLesson as lesson } from "./lesson-utils";

export const performanceConcurrency: Module = {
  title: "Desempenho e concorrência",
  lessons: [
    lesson(
      "Complexidade e profiling",
      "Meça antes de otimizar e localize o custo dominante.",
      `from timeit import timeit\n\ndef buscar_ultimo(valores):\n    return valores[-1]\n\nsegundos = timeit(\n    "buscar_ultimo(lista)",\n    setup="from __main__ import buscar_ultimo; lista = list(range(1000))",\n    number=10000,\n)\nprint(segundos)`,
      {
        objective:
          "Relacionar crescimento do trabalho à entrada e evitar otimização por intuição.",
        concept:
          "Big O descreve crescimento assintótico, não segundos exatos. Profiling e medições representativas ajudam a encontrar gargalos; microbenchmarks isolados não representam toda aplicação.",
        walkthrough: [
          "A operação de índice final em lista tem custo O(1).",
          "timeit repete uma expressão para reduzir ruído de uma única medição.",
          "O resultado depende do ambiente e deve ser interpretado com cautela.",
        ],
        practice:
          "Compare a busca por valor em lista e em conjunto para dados de tamanhos variados.",
        answer:
          "Crie medições repetíveis com os mesmos dados. Busca linear em lista cresce O(n) em geral; consulta média em set tende a O(1), com custos de memória e construção.",
        review: "Qual pergunta um profiler ajuda a responder?",
        debugging:
          "Não conclua com base em uma execução. Meça entradas representativas e preserve testes funcionais antes de otimizar.",
      },
    ),
    lesson(
      "Threads e processos",
      "Escolha concorrência conforme o tipo de trabalho.",
      `from concurrent.futures import ThreadPoolExecutor\nfrom time import sleep\n\ndef simular_espera(item):\n    sleep(0.1)\n    return f"Concluído: {item}"\n\nitens = ["A", "B", "C", "D"]\nwith ThreadPoolExecutor(max_workers=4) as executor:\n    resultados = list(executor.map(simular_espera, itens))\nprint(resultados)`,
      {
        objective:
          "Distinguir tarefas de espera de I/O e tarefas de computação intensiva.",
        concept:
          "Threads podem ajudar tarefas que passam tempo esperando I/O. Processos podem paralelizar CPU em muitos cenários, com custo de inicialização e comunicação; a escolha depende da medição e da plataforma.",
        walkthrough: [
          "Executor gerencia o ciclo de vida das threads.",
          "map agenda uma chamada por item e preserva a ordem dos resultados.",
          "sleep simula espera de I/O; não faz uma solicitação de rede real.",
        ],
        practice:
          "Explique qual estratégia investigaria para muitos downloads e qual para cálculo pesado.",
        answer:
          "Downloads são I/O-bound e podem se beneficiar de threads ou async; cálculo CPU-bound pode se beneficiar de processos. Meça e trate limites do serviço remoto.",
        review:
          "Por que threads não aceleram necessariamente cálculos Python intensivos em CPU?",
        debugging:
          "Compartilhamento de estado entre threads exige cuidado; prefira dados imutáveis ou sincronização explícita quando necessário.",
      },
    ),
    lesson(
      "Programação assíncrona com asyncio",
      "Coordene operações de I/O sem bloquear o loop de eventos.",
      `import asyncio\n\nasync def tarefa(nome):\n    print(f"início: {nome}")\n    await asyncio.sleep(0.1)\n    return f"fim: {nome}"\n\nasync def main():\n    resultados = await asyncio.gather(\n        tarefa("A"), tarefa("B")\n    )\n    print(resultados)\n\nasyncio.run(main())`,
      {
        objective:
          "Ler async/await e executar tarefas cooperativas de I/O com asyncio.",
        concept:
          "await suspende a coroutine enquanto uma operação assíncrona aguarda, permitindo ao loop avançar outras tarefas. Isso não torna automaticamente código bloqueante nem cálculo CPU mais rápido.",
        walkthrough: [
          "async def declara uma coroutine.",
          "sleep assíncrono cede controle durante a espera.",
          "gather agenda ambas e coleta seus resultados.",
        ],
        practice:
          "Adicione uma terceira tarefa e observe que a espera acontece de modo concorrente.",
        answer: `Passe tarefa("C") a gather. Para operações de rede reais, use bibliotecas compatíveis com asyncio.`,
        review:
          "O que precisa acontecer durante await para outras coroutines avançarem?",
        debugging:
          "Não chame funções bloqueantes longas dentro do loop de eventos; isso interrompe a cooperação até a função retornar.",
      },
    ),
  ],
};
