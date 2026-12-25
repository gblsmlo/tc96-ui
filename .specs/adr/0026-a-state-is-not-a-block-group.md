# 0026. Um estado vazio não é um grupo de blocks

- **Status:** Accepted (dono, na conversa de 2026-12-25: "certo. siga enfrente" à proposta)
- **Date:** 2026-12-25
- **Origin:** pedido do dono em 2026-12-25: auditar `Empty State` em Application
- **Amends:** [ADR 0024](0024-block-groups-name-a-subject.md), que passa a valer também para nomes de estado; [ADR 0023](0023-blocks-catalog-structure.md), na tabela de grupos, só para `empty-state`

## Context

| Força | Fonte |
| --- | --- |
| Vazio é um estado do block que mostra os dados, não um caso de uso | `BLOCK-10`, `BLOCK-13` |
| O pattern `StateSurface` já desenha a falta de dados e a busca sem resultado | `packages/patterns/src/state-surface` |
| Três dos seis não tinham assunto: lista sem registros, busca sem resultado e abas de estados vazios | código em `3f227406` |
| `empty-state-5` e `settings-integration-6` mostram um cartão por serviço, com conectar | idem |

## Decision

**Axis that decided it:** pelo nome do grupo, a pessoa sabe o que vai instalar

- Um estado (`empty`, `empty-state`, `loading`, `skeleton`, `error`) não é grupo, e `blocks:check` recusa (`BLOCK-27`).

| Antes | Depois |
| --- | --- |
| `empty-state-1` | sai; `StateSurface`, tipo `empty` |
| `empty-state-2` | sai; `StateSurface`, tipo `no-result` |
| `empty-state-3` | `project-start-1`, em Application |
| `empty-state-4` | `team-invite-1`, em Application |
| `empty-state-5` | sai; `settings-integration-6` |
| `empty-state-6` | sai; um `StateSurface` por aba |

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| Manter o grupo em Application | O nome não diz o que se instala, e três não têm assunto (`BLOCK-01`) |
| Levar os três sem assunto para `StateSurface` como variantes novas | O campo `actions` já recebe botões, links e buscas sugeridas |

## Consequences

- **Gains:** um caminho só para a falta de dados; o catálogo vai de 179 para 175.
- **Costs:**
  - seis nomes publicados deixam de existir; `tc96 add` responde com o novo em três deles, e a cópia instalada não muda;
  - perdem-se prontos os links de ajuda, as buscas sugeridas e as abas: o app os monta.
- **Verifiable invariants:**

| Invariante | Tipo | Como verificar |
| --- | --- | --- |
| Nenhum grupo tem o nome de um estado | static | `bun run blocks:check` |
| Cada nome antigo com substituto responde com ele | unit | `bun run test:registry` |
