# 0038. O block recebe valores prontos e não decide regra de negócio

- **Status:** Accepted (dono, na conversa de 2026-12-29: "Um block deveria receber conteúdo pronto", a regra de negócio "é da feature core da aplicacao, nao deve ficar em block", e depois "Escrever a regra" à proposta)
- **Date:** 2026-12-29
- **Origin:** análise do valor dos testes de blocks, pedida pelo dono em 2026-12-29
- **Amends:** [ADR 0019](0019-blocks-foundation.md), com `BLOCK-28`; completa a [ADR 0033](0033-blocks-have-no-story-tests.md), que tirou os testes das stories

## Context

| Força | Fonte |
| --- | --- |
| O mapa de camadas diz que um pattern não tem regra de negócio, e nenhuma regra `BLOCK-*` dizia o mesmo de um block | `docs/architecture/layer-decision-map.md`; `docs/foundations/blocks.md` 2.9.0 |
| Os blocks de finanças de uma pessoa ou casa já não somam nem derivam estado, com exceção de `Finance8` e `Finance10` | `packages/blocks/src/AGENTS.md`, Invariants |
| `RecordDialogFinance3` pede a divisão ao app por `onPreview` e nunca a calcula | `packages/blocks/src/records/record-dialog-finance/record-dialog-finance-3/record-dialog-finance-3.tsx` |
| Seis categorias têm a sua cópia do estado de erro com "tentar de novo" | `application/shared`, `marketing/blog-section/shared`, `settings/shared`, `records/shared/record-single`, `dashboards/shared` e `widgets/shared`, em `packages/blocks/src` |

## Decision

**Axis that decided it:** quem responde pelo resultado; o app responde pela regra, a biblioteca pelo que se vê

- Um block recebe cada valor pronto. Total, limite, estado derivado, divisão e permissão são do app (`BLOCK-28`).
- O que muda enquanto a pessoa digita é pedido ao app por um callback e volta por props, como no `onPreview` de `RecordDialogFinance3`.
- O código que não é regra de negócio desce de camada, com o seu teste:

| O que é | Onde vive | Onde se prova |
| --- | --- | --- |
| estado de carregamento, erro e vazio; interação | pattern | States e Behaviors do pattern |
| ordenar as linhas pelos grupos | `Collection` | `bun test` em `collection/lib` e Behaviors |
| ler e formatar número, data, duração e endereço | `packages/core/src/helpers` ou `properties` | `bun test` ao lado da função |
| quais colunas, layouts e ações a tela oferece | block | typecheck e `domains:check`, que compara os ids da definição com os das células |

- Um teste sai de um block só quando o destino já tem o dele.

## Migration

Os blocks que quebram a regra hoje estão em `docs/BLOCKS.md`, "Checked in review". A ordem:

1. Um pattern para os estados de carregamento, no lugar das seis cópias.
2. A ordenação por grupo na `Collection`, e `Sparkline` de `patterns/charts` em `campaigns-1`.
3. Os helpers genéricos para `core` ou `properties`.
4. As regras de negócio para fora, um grupo de blocks por PR, começando por `finance`.

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| Manter a regra no block, com teste unitário | O consumidor instala uma cópia da regra sem o teste dela, e o serviço dele já é a fonte do valor (`DF-04`) |
| Levar a regra de negócio para `packages/core` | `core` guarda contratos e helpers, não capacidades (`AGENTS.md`, "Not applicable here") |

## Consequences

- **Gains:** um contrato só para todos os blocks; os testes ficam na camada que responde por eles.
- **Costs:** o passo 4 muda props públicas (breaking change), e o app passa a calcular o que hoje vem pronto.
- **Resolved:** a validação entre dois campos de um formulário, como o fim da campanha antes do início (`campaign-rules.ts`), é do app e chega por `validate` (dono, 2026-12-31).
- **Verifiable invariants:**

| Invariante | Tipo | Como verificar |
| --- | --- | --- |
| Um block não soma, não compara com um limite e não deriva um estado | review | auditoria da skill `block-catalog` |
