# Design QA — tela da trilha

**final result: passed**

## Resultado e capturas

A trilha foi removida da landing page e agora está disponível em `/trilha`, com navegação própria no cabeçalho. A landing direciona para essa tela pelo link “Ver trilha completa”.

- Desktop (1440 × 1000): `C:\Users\morit\AppData\Local\Temp\pyra-trilha-desktop.png`.
- Mobile (390 × 844): `C:\Users\morit\AppData\Local\Temp\pyra-trilha-mobile.png`.
- Mobile estreito (320 × 900): `C:\Users\morit\AppData\Local\Temp\pyra-trilha-320.png`.
- Inspeção visual realizada em 1440, 390 e 320 px. Testes de largura e ausência de overflow realizados em 1440, 1024, 768, 390 e 320 px.

## Revisão visual e acessibilidade

- A página tem um H1, os três níveis como H3, os tópicos como H4 e listas ordenadas com numeração contínua de 01 a 09.
- O cabeçalho indica “Trilha” como página atual; o link da landing abre `/trilha`.
- A lista usa três colunas em desktop, duas em tablet e uma em celular. Nas larguras testadas, o conteúdo não cria rolagem horizontal.
- A tipografia, cores, divisórias e espaçamentos usam tokens existentes. Texto auxiliar mantém contraste aproximado de 7:1 sobre branco.
- A tela não introduz controles novos; links de navegação mantêm foco visível. Conteúdo abaixo da dobra continua acessível por rolagem.

## Validação

- `npm run test:e2e`: 6 testes aprovados, incluindo navegação e cinco larguras responsivas.
- `npm run quality`: lint, formatação, limite de 100 linhas e build aprovados.

## Ajuste visual da landing page

A seção “Como funciona” permanece com altura natural. Espaço vertical dos tokens separa as três etapas do bloco escuro do projeto, evitando que o cartão encoste ou cubra o texto, especialmente em telas pequenas.

- Capturas inspecionadas: desktop 1440, tablet 1024 e 768, mobile 390 e 320 px.
- Arquivos: `C:\Users\morit\AppData\Local\Temp\pyra-landing-desktop-after.png`, `pyra-landing-1024-after.png`, `pyra-landing-768-after.png`, `pyra-landing-mobile-after.png` e `pyra-landing-320-after.png`.
- `npm run quality`: aprovado. `npm run test:e2e`: 6 testes aprovados.
