# 0020. Um template é um app com pages, e o consumidor recebe os blocks e o roteiro

- **Status:** Superseded por [ADR 0021](0021-no-templates.md) em 2026-12-23. Era Accepted (dono, na conversa de 2026-12-22)
- **Date:** 2026-12-22
- **Origin:** pedido do dono em 2026-12-22: encaixar App Shell e Single Shell, e ter os templates como `apps/<domain><template>`. Responde à issue #955
- **Supersedes:** [ADR 0004](0004-templates-only-in-storybook.md)
- **Amends:** [ADR 0019](0019-blocks-foundation.md), em D9: a moldura do app pertence ao template, não à página

## Context

| Força | Fonte |
| --- | --- |
| Uma tela com navegação e dados precisa de rota e de requisições, que uma story não tem | pedido do dono de 2026-12-22 |
| O template de negócios juntava a moldura, a navegação e os blocks em um componente | `apps/storybook/src/templates/saas/deals/deals-template.tsx` em `f86fa958` |
| O grafo de um template dizia só o que fica dentro de quê; não dizia que um block abre outro | `apps/storybook/src/templates/saas/deals/composition.graph.json` em `f86fa958` |
| O CLI não entrega um template | issue #701 |
| O App Shell já é um pattern | [ADR 0017](0017-app-shell-pattern.md) |

## Decision

A cadeia é Template → Page → Blocks → Patterns → Primitives → Tokens. O template é a estrutura e a page é o conteúdo. O que cada palavra quer dizer está em [`docs/TEMPLATES.md`](../../docs/TEMPLATES.md).

**Axis that decided it:** ownership

| Aspecto | Desenho |
| --- | --- |
| D1. Template | Um app em `apps/<domain>-<template>`, com a moldura, as rotas e várias pages |
| D2. Page | Vive no template, tem o nome `Page<Nome>` e é dona dos dados; não é compartilhada |
| D3. App Shell | Pattern opcional, montado pelo template em uma rota de layout |
| D4. Single Shell | Pattern opcional `SingleShell`, sem número, montado pela page |
| D5. Dados | MSW responde às requisições, com registros em memória |
| D6. Entrega | `tc96 add templates/<template>[/<page>]` instala os blocks e imprime o roteiro. Page, rota e dados não são instalados |
| D7. Grafo | Dois níveis, com as relações `frame`, `navigates`, `contains`, `opens` e `alternative` |
| D8. Storybook | A raiz `Templates` sai quando os apps cobrirem as telas dela |

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| Manter os templates no Storybook | sem rota real, a navegação entre telas não existe |
| Um app por tela | repete a configuração e não mostra a navegação |
| Instalar o arquivo da page | leva rota e acesso a dados, que são de cada app, e prende o consumidor a um roteador |
| App Shell e Single Shell como código copiado | as correções não chegam ao consumidor, o motivo do ADR 0017 |
| Um template como uma page preenchida, igual ao Atomic Design | o dono decidiu que o template reúne as pages |

## Consequences

- **Gains:**
  - o consumidor vê os blocks juntos em um app que navega;
  - o grafo diz por que dois blocks andam juntos, e o CLI usa essa informação;
  - trocar a moldura de um template muda um arquivo.
- **Costs:**
  - cada template é mais um app para compilar e testar no CI;
  - o template perde o `story:source` e o teste de axe do Storybook, e precisa do próprio teste;
  - `opens`, `navigates` e `alternative` são escritos à mão e podem ficar desatualizados.
- **Verifiable invariants:**

| Invariante | Tipo | Como verificar |
| --- | --- | --- |
| Nenhuma page importa `AppShell` nem outra page | static | `bun run templates:check` |
| `contains` bate com os imports e `frame` com as rotas | static | `bun run templates:check` |
| O CLI não escreve page, rota nem mock | unit | `bun run test:registry` |
