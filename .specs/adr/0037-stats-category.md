# 0037. Stats são uma categoria, e cada grupo leva o nome do assunto

- **Status:** Accepted (dono, na conversa de 2026-12-29: "Em Blocks, crie um group de Stats que ter finanance como o principal block, use um group de 4", e depois "Criar assim" à proposta)
- **Date:** 2026-12-29
- **Origin:** pedido do dono em 2026-12-29: quatro números para uma dashboard financeira
- **Amends:** [ADR 0023](0023-blocks-catalog-structure.md), na lista de categorias e em D3 (a página mostra só o assunto); [ADR 0024](0024-block-groups-name-a-subject.md), que passa a recusar também `stats`
- **Amended by:** [ADR 0039](0039-summary-category.md): a categoria e os grupos se chamam `summary`

## Context

| Força | Fonte |
| --- | --- |
| `stats-1` a `stats-8` saíram do catálogo em 2026-12-23, com a orientação de montar a linha com `Widget` | commit `db16351fd`; `docs/migrate-to-package.md` § 10 |
| Aqueles oito eram formatos de card (medidor, abas, barra), sem um assunto em comum | `packages/blocks/src/application/stats` em `db16351fd^` |
| A Omie recomenda no topo do dashboard financeiro o saldo atual, o que há a pagar e o que há a receber | https://www.omie.com.br/blog/dashboard-financeiro-indicadores-e-como-montar/ (lido em 2026-12-29) |

## Decision

**Axis that decided it:** o block responde às perguntas de um assunto; o formato do card é do pattern

- A categoria `stats` (Stats) recebe a linha de números principais de um assunto.
- O grupo é `<assunto>-stats`, e a página mostra só o assunto: `Blocks/Stats/Finance`, com a story `FinanceStats1` (`BLOCK-05`).
- `stats` sozinho entra nos nomes que `blocks:check` recusa (`BLOCK-27`), e os números de `stats-1` a `stats-8` não voltam (`BLOCK-08`).
- Um número só, com a sua variação, continua sendo `Widget` com `Amount` e `TrendIndicator`.

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| `stats-9`, no grupo antigo | O nome não diz o assunto (`BLOCK-27`) |
| `finance-widget-20`, em Widgets | Um widget lê um assunto em um card; aqui são quatro cards que se leem juntos |

## Consequences

- **Gains:** a linha do topo de uma dashboard financeira se instala pronta, e outro assunto entra na mesma categoria.
- **Costs:** reverte em parte a retirada de 2026-12-23.
- **Verifiable invariants:**

| Invariante | Tipo | Como verificar |
| --- | --- | --- |
| Nenhum grupo se chama `stats`, e a página é o assunto | static | `bun run blocks:check` |
| As categorias dos docs são as do catálogo | unit | `scripts/check-blocks.test.ts` |
