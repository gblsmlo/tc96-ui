# 0043. Cada tipo de registro tem um import só

- **Status:** Accepted (dono, na conversa de 2026-12-29: "eu quero que @tc96/blocks/records/record-dialog-finance/record-dialog-finance-8 passe a importar como import { ...} from @tc96/blocks/records/record-dialog")
- **Date:** 2026-12-29
- **Origin:** pedido do dono em 2026-12-29: organizar os barrels
- **Amended by:** [ADR 0044](0044-blocks-as-a-dependency.md): no pacote, só o caminho por tipo
- **Amends:** [ADR 0040](0040-summary-from-schema.md), que deixava índice só em Summary

## Context

| Força | Fonte |
| --- | --- |
| O caminho de um block de Records repete o nome: `records/record-dialog-finance/record-dialog-finance-8` | `packages/blocks/src/records/` |
| Records se organiza por tipo, em cinco páginas | [ADR 0041](0041-records-by-kind-and-schema-first.md) |
| `tc96 add` já escreve o índice de Summary com o que o app instalou | `packages/registry/src/block-index.ts` |

## Decision

- `records/record-dialog`, `records/record-group`, `records/record-preview`, `records/record-properties` e `records/record-single` têm um `index.ts` com os blocks do tipo, de todos os assuntos.
- A pasta e o nome de cada block não mudam, e o caminho longo continua valendo.
- No app, `tc96 add` escreve cada índice com os blocks instalados ali, como em Summary. A lista é `blockIndexes`.
- Um block não importa um índice: seria importar outro block (`BLOCK-03`).

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| Um índice só em `records` | O dono pediu o caminho por tipo |
| Mover os blocks para dentro de `records/record-dialog/` | Criaria um quarto nível, contra `BLOCK-24` |

## Consequences

- **Gains:** um import por tipo, curto, com vários blocks.
- **Costs:** no desenvolvimento, sem empacotar, importar um diálogo pelo índice carrega todos os instalados. Quem quiser só um usa o caminho longo.
- **Verifiable invariants:**

| Invariante | Tipo | Como verificar |
| --- | --- | --- |
| O índice de um tipo junta os blocks de todos os assuntos | unit | `packages/registry/src/cli.test.ts` |
| Os índices do repositório têm todos os blocks | unit | `packages/registry/src/cli.test.ts` |
| Nenhum block importa um índice | unit | `scripts/check-blocks.test.ts` |
