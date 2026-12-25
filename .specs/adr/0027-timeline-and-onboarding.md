# 0027. `timeline` é um layout, e o onboarding é um block só

- **Status:** Accepted (dono, na conversa de 2026-12-25: "Pode seguir com timeline e onboard")
- **Date:** 2026-12-25
- **Origin:** pedido do dono em 2026-12-25: auditar `timeline` e `onboarding` em Application
- **Amends:** [ADR 0024](0024-block-groups-name-a-subject.md), que passa a recusar também `timeline`; [ADR 0023](0023-blocks-catalog-structure.md), na tabela de grupos, só para `timeline`

## Context

| Força | Fonte |
| --- | --- |
| `timeline` reunia três assuntos: atividade de um registro, versões de um produto e etapas de aprovação | código em `a90b6643` |
| `timeline-4` era a atividade do `timeline-1` em um painel lateral | idem |
| O pattern `activity` já desenha a linha que liga as atividades | `packages/patterns/src/activity/composition/activity-item` |
| Os três `onboarding` tinham as mesmas etapas, ações e textos de base, e só mudavam o layout, contra `BLOCK-10` | código em `a90b6643` |

## Decision

**Axis that decided it:** pelo nome, a pessoa sabe o que vai instalar, e não escolhe entre dois do mesmo uso

| Antes | Depois | Categoria |
| --- | --- | --- |
| `timeline-1` | `record-activity-1`, sobre o pattern `activity` | Records |
| `timeline-2` | `changelog-1` | Application |
| `timeline-3` | `approval-1` | Application |
| `timeline-4` | sai; `record-activity-1` | Records |
| `onboarding-1` | fica | Application |
| `onboarding-2`, `onboarding-3` | saem; `onboarding-1` | Application |

- `timeline` entra nos nomes de layout que `blocks:check` recusa (`BLOCK-27`).

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| Um pattern `timeline` para a linha de `record-activity-1` e `changelog-1` | O pattern `activity` já serve ao primeiro, e o segundo é o único que sobra |
| Manter `onboarding-3` por abrir sobre a página | O dono aceitou a proposta de um block só; o conteúdo e o fluxo são os mesmos |

## Consequences

- **Gains:** o catálogo vai de 175 para 172, e as pastas `shared` dos dois grupos somem.
- **Costs:** seis nomes publicados deixam de existir; `tc96 add` responde com o novo, e a cópia instalada não muda. Perdem-se prontos o painel da atividade e o onboarding em cartão e em janela.
- **Verifiable invariants:**

| Invariante | Tipo | Como verificar |
| --- | --- | --- |
| Nenhum grupo se chama `timeline` | static | `bun run blocks:check` |
| Cada nome antigo responde com o novo | unit | `bun run test:registry` |
