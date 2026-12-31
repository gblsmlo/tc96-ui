# 0032. A configuração de uma collection vai da memória ao navegador e, ao salvar, ao banco

- **Status:** Accepted (dono, na conversa de 2026-12-26: "o fluxo primeiro é em memória, local storage e depois a persistência no DB", e depois "Replicar em todos, atualize documentação que define o data flow")
- **Date:** 2026-12-26
- **Origin:** pedido do dono em 2026-12-26: quem sai de uma collection e volta precisa encontrar a configuração que deixou
- **Supersedes:** —
- **Amended by:** [ADR 0046](0046-blocks-as-reference.md), na API simulada do Storybook

## Context

| Força | Fonte |
| --- | --- |
| `Collection` é controlada: avisa a mudança e não guarda nada | `packages/patterns/src/collection/types/parts.ts` |
| `tasks-1` e `tasks-2` usavam a mesma `key`, e `documents-1` e `documents-2` também | definições em `packages/blocks/src/data` em `b9e9d2a4` |
| As stories guardavam o estado só na memória, e um recarregar perdia tudo | `apps/storybook/src/blocks/data` em `b9e9d2a4` |

## Decision

**Axis that decided it:** a mudança é da pessoa na hora; o que ela salva é da conta

- A mudança fica na memória e no `localStorage`. "Salvar preferência" e as visualizações salvas vão para o servidor.
- Todo block de dados com collection oferece "Salvar preferência".
- O identificador é a `key` da definição, única por block. As quatro que repetiam passam a `tasks-1`, `tasks-2`, `documents-1` e `documents-2`.
- A tela abre na mudança não salva; sem ela, na última visualização salva escolhida; depois na preferência; por fim no padrão da definição.
- Os patterns não têm dados simulados. No Storybook, cada block com collection fala com uma API simulada em MSW, com tempo de resposta, e o que foi salvo fica no IndexedDB.
- A regra geral está em [Data Flow § 4](../../docs/foundations/data-flow.md#4-read-flow), `DF-16`.

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| O pattern grava no `localStorage` | O pattern passaria a decidir onde o consumidor guarda, e a URL ou outro serviço ficariam de fora |
| Toda mudança vai para o servidor | Um filtro de momento apagaria a preferência salva |

## Consequences

- **Gains:** o mesmo fluxo em todos os blocks com collection, e as stories mostram o carregamento e a falha de um caso real.
- **Costs:** quem guardou preferência com a chave `tasks` ou `documents` precisa mover o que salvou para a chave nova. A tabela de regras de suporte (`support-2`) não tinha nada a configurar, e o menu não aparecia; ela ganhou a altura das linhas para o salvar ter onde ficar.
- **Verifiable invariants:**

| Invariante | Tipo | Como verificar |
| --- | --- | --- |
| Cada block tem a sua `key` | unit | `bun run test:blocks` |
| A mudança volta depois de recarregar, e uma falha ao salvar não a apaga | story | stories de CRM em `apps/storybook/src/blocks/data/crm` |
