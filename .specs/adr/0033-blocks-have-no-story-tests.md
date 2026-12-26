# 0033. Um block não tem teste nem estado nas stories

- **Status:** Accepted (dono, na conversa de 2026-12-26: "Story de blocks nao devem ter testes ocultos nem testes. Blocks são parttens aplicados a temas, os testes ficam no parttens", e depois "States já foram testadas em parttens. blocks nao tem mais testes")
- **Date:** 2026-12-26
- **Origin:** pedido do dono em 2026-12-26, ao encontrar stories de teste no menu de Blocks
- **Amends:** [ADR 0019](0019-blocks-foundation.md), em `BLOCK-20`

## Context

| Força | Fonte |
| --- | --- |
| `packages/blocks/src/AGENTS.md` já proibia `play`, mas `BLOCK-20` só pedia que stories de estado e de comportamento ficassem fora da sidebar | `docs/foundations/blocks.md` 2.6.0 |
| 190 stories de teste estavam em 16 arquivos de Blocks | commit `32721d8ae`, que as removeu |

## Decision

**Axis that decided it:** o block é o caso de uso pronto para instalar; o pattern é quem garante o comportamento

- Uma story de block não tem `play` e não mostra um estado (carregando, vazio, erro) nem um comportamento.
- Comportamento, estado e medida são testados nas stories e nos testes unitários do pattern.
- O axe continua em cada story. Os testes unitários da lógica que só o block tem continuam em `packages/blocks/src`.
- A regra fica nos docs e nos `AGENTS.md`, sem script (dono, 2026-12-26).

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| Manter os testes fora da sidebar | Repetem o que o pattern já prova e quebram quando só o pattern muda |
| Checar a regra em `blocks:check` | O dono quer que quem cria leia os `AGENTS.md` e os docs |

## Consequences

- **Gains:** Blocks mostra só o que se instala.
- **Costs:** as 190 stories não foram comparadas uma a uma com os testes de Patterns.
