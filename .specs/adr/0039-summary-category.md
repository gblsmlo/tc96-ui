# 0039. A categoria Stats passa a se chamar Summary

- **Status:** Accepted (dono, na conversa de 2026-12-29: "altere o block de stats para Summary")
- **Date:** 2026-12-29
- **Origin:** pedido do dono em 2026-12-29, junto com o resumo de CRM
- **Amends:** [ADR 0037](0037-stats-category.md), só no nome; o que a categoria recebe continua igual
- **Amended by:** [ADR 0040](0040-summary-from-schema.md): o tipo do valor sai do schema

## Context

| Força | Fonte |
| --- | --- |
| Os textos dos três blocks já se chamavam resumo: "Financial summary", "Legal summary", "Agent summary" | `labels.ts` de cada block |
| Nenhuma versão publicada tem `finance-stats-1`, `legal-stats-1` ou `agents-stats-1` | nenhuma tag contém o commit `38026d61d`; a última é `v0.43.0` |
| `record-summary` já existe em Records, com os fatos de um registro | `packages/registry/src/catalog.ts` |

## Decision

- A categoria é `summary` (Summary), e o grupo é `<assunto>-summary`: `Blocks/Summary/Finance`, com a story `FinanceSummary1`.
- `finance-stats-1`, `legal-stats-1` e `agents-stats-1` viram `finance-summary-1`, `legal-summary-1` e `agents-summary-1`, sem `replacedItems`, porque nenhum foi publicado.
- O tipo do valor é `<Block>Value`, tirado do schema ([ADR 0040](0040-summary-from-schema.md)).
- `summary` sozinho entra nos nomes que `blocks:check` recusa (`BLOCK-27`), ao lado de `stats`.
- `record-summary` não muda: é de Records, e a sua página continua `Records / Record Summary`.

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| Mudar só o rótulo da sidebar | A pasta, o nome e a página deixariam de dizer a mesma coisa (`BLOCK-09`, `BLOCK-24`) |

## Consequences

- **Gains:** o nome do block diz o mesmo que os textos dele.
- **Costs:** Summary existe em dois lugares, a categoria e o grupo `record-summary`.
- **Verifiable invariants:**

| Invariante | Tipo | Como verificar |
| --- | --- | --- |
| A página de `<assunto>-summary` é o assunto, e a de `record-summary` não encurta | unit | `scripts/check-blocks.test.ts` |
