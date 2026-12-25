# 0024. O grupo de um block leva o nome do assunto, nunca do layout

- **Status:** Accepted (dono, na conversa de 2026-12-25: "Sim!" à proposta de renomear 11 blocks e remover 4)
- **Date:** 2026-12-25
- **Origin:** pedido do dono em 2026-12-25: auditar se `card` e `list` deviam continuar em Application
- **Amends:** [ADR 0023](0023-blocks-catalog-structure.md), em D4 (os nomes atuais ficam) e na tabela de grupos, só para `card` e `list`
- **Amended by:** [ADR 0026](0026-a-state-is-not-a-block-group.md): um estado também não é grupo; [ADR 0027](0027-timeline-and-onboarding.md): `timeline` é um layout; [ADR 0029](0029-dashboards-category.md): `dashboard` também

## Context

| Força | Fonte |
| --- | --- |
| `card` reunia nove assuntos sem relação: fatos de um registro, integrações, perfil, reuniões (duas vezes), atalhos, vagas, contato e entrega | `packages/registry/src/catalog.ts` em `abce6b81` |
| `list` reunia seis, e `list-6` era uma tabela | idem |
| Nenhuma categoria servia ao grupo inteiro: a primeira linha verdadeira de `docs/BLOCKS.md` muda de block para block | `docs/BLOCKS.md` § Categories |
| Quatro repetiam o caso de uso de outro block, contra `BLOCK-10`: `card-2` e `settings-integration-6`, `list-4` e `settings-integration-2`, `card-4` e `card-8`, `list-3` e `finance-widget-6` | código dos oito blocks em `abce6b81` |

## Decision

**Axis that decided it:** pelo nome do grupo, a pessoa sabe o que vai instalar

- O grupo leva o nome do assunto. Um layout que serve a qualquer assunto (`card`, `list`, `table`, `grid`, `board`) não é grupo (`BLOCK-27`), e `blocks:check` recusa.
- Os 15 blocks saem de `card` e `list`:

| Antes | Depois | Categoria |
| --- | --- | --- |
| `card-1` | `record-summary-1` | Records |
| `card-2` | sai; `settings-integration-6` | Settings |
| `card-3` | `team-widget-1` | Widgets |
| `card-4` | sai; `productivity-widget-6` | Widgets |
| `card-5` | `shortcuts-1` | Application |
| `card-6` | `jobs-1` | Application |
| `card-7` | `crm-widget-5` | Widgets |
| `card-8` | `productivity-widget-6` | Widgets |
| `card-9` | `delivery-widget-1` | Widgets |
| `list-1` | `kpi-widget-1` | Widgets |
| `list-2` | `revenue-widget-1` | Widgets |
| `list-3` | sai; `finance-widget-6` | Widgets |
| `list-4` | sai; `settings-integration-2` | Settings |
| `list-5` | `settings-module-1` | Settings |
| `list-6` | `finance-widget-7` | Widgets |

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| Deixar `card` e `list` em Application | O nome não diz o que se instala, e os quatro repetidos continuam |
| Mover cada grupo inteiro para uma categoria | Nenhuma categoria serve aos nove cards nem às seis listas |
| Manter os quatro repetidos com nome novo | Uma pessoa não escolheria entre os dois pelo uso (`BLOCK-10`) |

## Consequences

- **Gains:** o nome diz o assunto; o catálogo perde quatro repetidos (183 para 179).
- **Costs:**
  - 15 nomes publicados deixam de existir; `tc96 add` responde com o novo, e a cópia instalada não muda;
  - perde-se o selo do plano (`card-2`), o limite de avatares (`card-4`) e as abas de período prontas (`list-3`; o consumidor passa as suas em `action`).
- **Verifiable invariants:**

| Invariante | Tipo | Como verificar |
| --- | --- | --- |
| Nenhum grupo tem o nome de um layout | static | `bun run blocks:check` |
| Cada nome antigo responde com o novo | unit | `bun run test:registry` |
