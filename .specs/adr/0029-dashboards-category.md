# 0029. Dashboards são uma categoria, e cada um leva o nome do assunto

- **Status:** Accepted (dono, na conversa de 2026-12-25: "Certo, siga em frente com Dashboards")
- **Date:** 2026-12-25
- **Origin:** pedido do dono em 2026-12-25: auditar `dashboard` em Application
- **Amends:** [ADR 0023](0023-blocks-catalog-structure.md), em D3 e D5 (a página de um dashboard e a nona categoria); [ADR 0024](0024-block-groups-name-a-subject.md), que passa a recusar também `dashboard`

## Context

| Força | Fonte |
| --- | --- |
| `dashboard-1` a `dashboard-7` reuniam sete assuntos, e o nome não dizia qual | `packages/registry/src/catalog.ts` em `093c92ab` |
| Application é a categoria do que não cabe nas outras, e Widgets já é "um card de um dashboard" | `docs/BLOCKS.md` |
| O ReUI mantém Dashboard dentro de Application | https://reui.io/blocks (lido em 2026-12-25) |
| `dashboard-4` era uma tabela de módulos com busca, filtro, ordem e páginas, e os três cards do topo não falavam dos módulos | código em `093c92ab` |
| Cinco dashboards refaziam a paginação porque os textos do pattern eram fixos; hoje `CollectionPagination` aceita `texts` | `packages/patterns/src/collection-pagination` |
| Três dashboards refaziam o card de número que `MetricWidget` já desenha | `packages/patterns/src/stats/metric-widget.tsx` |

## Decision

**Axis that decided it:** pelo nome, a pessoa sabe o que vai instalar

| Antes | Depois | Página |
| --- | --- | --- |
| `dashboard-1` | `fulfillment-dashboard-1` | Dashboards / Fulfillment |
| `dashboard-2` | `revenue-dashboard-1` | Dashboards / Revenue |
| `dashboard-3` | `team-dashboard-1` | Dashboards / Team |
| `dashboard-4` | `modules-1`, sobre `Collection` e sem os cards | Data / Modules |
| `dashboard-5` | `legal-dashboard-1` | Dashboards / Legal |
| `dashboard-6` | `crm-dashboard-1` | Dashboards / CRM |
| `dashboard-7` | `finance-dashboard-1` | Dashboards / Finance |

- `dashboard` sozinho entra nos nomes que `blocks:check` recusa (`BLOCK-27`).
- A página mostra só o assunto, como a de um `record-dialog` (`BLOCK-05`).
- A paginação vem de `CollectionPagination`, e o card de número, de `MetricWidget`.

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| Os mesmos nomes por assunto, dentro de Application | Seis grupos a mais na categoria do que sobra, e o código que eles dividem ficaria no `shared` de Application |
| Cada dashboard em Data | Data é trabalhar em uma coleção de registros; o dashboard resume uma área |

## Consequences

- **Gains:** o nome diz o assunto, e a correção da paginação e do card de número chega pelo pacote.
- **Costs:** sete nomes publicados deixam de existir; `tc96 add` responde com o novo, e a cópia instalada não muda. `kpis` troca `trend` por `lowerIsBetter`, e `modules-1` tem o contrato dos blocks de Data.
- **Verifiable invariants:**

| Invariante | Tipo | Como verificar |
| --- | --- | --- |
| Nenhum grupo se chama `dashboard`, e a página é o assunto | static | `bun run blocks:check` |
| Cada nome antigo responde com o novo | unit | `bun run test:registry` |
| Um card de queda boa e um de alta ruim têm a cor certa | unit | `bun run test:blocks` |
