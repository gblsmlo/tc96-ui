# 0040. Os resumos saem de um schema, e a categoria tem um import só

- **Status:** Accepted (dono, na conversa de 2026-12-29: "eu prefiro import { LegalSummary1 } from '@tc96/blocks/summary' e chegar um a um, mediante a instalação" e "é um ótimo caso de uso para construir schema first para o component de summary/")
- **Date:** 2026-12-29
- **Origin:** pedido do dono em 2026-12-29
- **Amends:** [ADR 0039](0039-summary-category.md), no tipo do valor
- **Amended by:** [ADR 0043](0043-one-import-per-kind-of-record.md): os quatro tipos de registro também têm índice

## Context

| Força | Fonte |
| --- | --- |
| Os seis resumos repetiam a mesma montagem: linha, card, legenda e um desenho | `packages/blocks/src/summary/` antes desta mudança |
| Finance, Legal e Agents somavam ou comparavam valores, contra `BLOCK-28` | os testes dos três blocks |
| O repositório já descreve um registro com schema: `defineRecordGroup`, `defineRecordPreview` | `docs/RECORDS.md` |
| O registry leva só os arquivos que o block importa, então um índice fixo não chega ao app | `packages/registry/src/build-registry.ts` |
| `tc96 init` já exporta `./*` como `./src/*/index.ts` | `packages/registry/src/init.ts` |

## Decision

- `defineSummary` declara o título, os textos e os números; `Summary` desenha. Os dois ficam em `packages/blocks/src/summary/shared` e chegam com cada block.
- Cada block é um schema (`schema-ui.ts`, o arquivo que se edita) e um componente fino. O app passa `value`, com um valor pronto por número (`BLOCK-28`), e pode trocar o `schema`.
- O schema é dado: sem componente e sem função. Um texto por quantidade é `{ one, other }`, com `{count}`.
- `tc96 add` escreve `summary/index.ts` no app, com os blocks instalados ali, e o reescreve a cada instalação. Um `summary/index.ts` escrito pelo app é mantido, e o CLI diz o que falta nele.
- Só Summary tem índice (`indexedCategories`). Outra categoria entra por decisão do dono.

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| Levar `Summary` para os patterns | Cria um export público em `@tc96/ui`, e hoje só esta categoria usa |
| Um índice fixo com os seis blocks | Quebraria o app que instalou só um |

## Consequences

- **Gains:** um resumo novo é um schema; o import é curto; os testes ficam no `Summary`, e não em cada block.
- **Costs:** `{ one, other }` cobre duas formas de plural, e não as línguas com mais. Quem apaga um block à mão corrige o índice, ou roda `tc96 add` de novo.
- **Verifiable invariants:**

| Invariante | Tipo | Como verificar |
| --- | --- | --- |
| O índice ganha cada block instalado, e o do app é mantido | unit | `packages/registry/src/cli.test.ts` |
| O índice do repositório tem todos os blocks da categoria | unit | `packages/registry/src/cli.test.ts` |
| Só o índice de uma categoria da lista nomeia blocks | unit | `scripts/check-blocks.test.ts` |
