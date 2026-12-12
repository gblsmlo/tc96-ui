# 0014. Collection é a fonte única da montagem de uma coleção; os layouts não dependem dela

- **Status:** Accepted (dono, na conversa de 2026-12-11, ao pedir o início do refactor depois de ler a proposta final de `.specs/collection/design.md`)
- **Date:** 2026-12-11
- **Origin:** conversa com o dono em 2026-12-11
- **Supersedes:** [ADR 0013](0013-data-domain-as-collection-view-definition.md), nos aspectos D1 e D6
- **Amends:** none

## Context

| Força | Fonte |
| --- | --- |
| `collection-view` monta a tela por cima de `collection`, importando sete arquivos dele pelo caminho, e decide o que `collection` não decide: o estado da tela, a paginação, a seleção e a ordem de erro e carregamento. Dois patterns decidem a mesma tela | `packages/ui/src/patterns/collection-view/AGENTS.md`, seções Dependents e Invariants |
| Os seis layouts importam `collection/shared` e `collection/types` pelo caminho, então um layout usado sozinho (o `Calendar`, por exemplo) carrega código de `collection` | `.specs/collection/design.md`, seção 3 |
| `CollectionDefinition` nomeia os registros que um layout recebe, enquanto a definição da tela se chama `CollectionViewInput`; o relato de `onAction` se chama `CollectionViewAction`, e há dois tipos de layout (`CollectionLayout`, `CollectionViewLayoutIds`) | `.specs/collection/design.md`, seção 3 |
| Uma cópia de `collection` com outro nome não funciona: os layouts e a paginação leem o contexto do original | teste da cópia `collection-frame`, 2026-12-11 (descartada) |

## Decision

Vamos manter `collection` como o único pattern que monta uma coleção de registros. `collection-view` sai, e o que ele decide desce para `collection`; o componente montado pelo consumidor se chama `Collection` (decisão do dono, 2026-12-11). Os seis layouts continuam patterns próprios, usáveis sem `Collection`, e nunca importam `collection`: o código que eles compartilham mora em `packages/ui/src/patterns/layout-shared/` (decisão do dono, 2026-12-11). `CollectionDefinition`, `CollectionAction` e `CollectionLayout` são centralizados e mantidos, com um só significado cada (decisão do dono, 2026-12-11). Nomes, superfície pública, paginação e fases estão em `.specs/collection/design.md`.

**Axis that decided it:** ownership. Cada regra de montagem passa a ter um dono só.

| Aspecto | Desenho |
| --- | --- |
| D1 (substitui 0013 D1). O que é um domínio de dados | Uma definição sem React construída com `defineCollection` sobre o pattern `collection`, mais um mapa de partes construído com `defineCollectionParts`. A forma é a do ADR 0013 |
| D6 (substitui 0013 D6). O pattern | `packages/ui/src/patterns/collection/`. `core.ts` sem React e `parts.ts` com os tipos React |
| D8. Layouts | `calendar`, `data-grid`, `data-table`, `gallery`, `kanban` e `list-view` importam `layout-shared/`, nunca `collection` |
| D9. Nomes centrais | `CollectionDefinition` é a definição da tela; os registros que um layout recebe passam a `CollectionRecords`. `CollectionAction` é o relato de `onAction`. `CollectionLayout` é a lista dos seis layouts, e `CollectionLayoutIds<D>` é o subconjunto declarado |
| D10. Paginação | Revisto pelo dono em 2026-12-12, antes do merge: não há componente próprio de paginação. O rodapé de `Collection` e `DataGridPagination` montam o `Pagination` de `ui`; só `Collection` decide quando a barra aparece |

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| Um pattern novo, `CollectionFrame`, copiado de `collection` | Duplica o pattern, e os layouts e a paginação continuam lendo o contexto do original (teste de 2026-12-11). O dono abortou a cópia em 2026-12-11 |
| Manter `collection-view` e deixar `collection` só com as peças | Mantém dois donos para a mesma tela; o dono escolheu que as regras descessem para `collection` (2026-12-11) |
| Deixar o código compartilhado dos layouts dentro de `collection` | Um layout usado sozinho continuaria importando `collection`, contra a regra D8 |

## Consequences

- **Gains:**
  - Uma regra de montagem, um lugar.
  - Um layout instalado sozinho não traz `collection`.
  - Cada nome central tem um significado só.
- **Costs:**
  - Quebra de contrato em duas fases: o `CollectionDefinition` antigo vira `CollectionRecords` (fase 3), e `collection-view` some (fase 5).
  - Migrar 13 domínios, os templates, as stories e o skill `block-write`.
  - Entre as fases 1 e 3, `CollectionDefinition` é um apelido `@deprecated` de `CollectionRecords`.
- **Verifiable invariants:**

| Invariante | Tipo | Como verificar |
| --- | --- | --- |
| INV-1. Nenhum layout importa `collection` | static | `grep -rnE "['\"](\.\./)+collection/" packages/ui/src/patterns/{calendar,data-grid,data-table,gallery,kanban,list-view,layout-shared}` não acha nada |
| INV-2. Não existe `CollectionPagination` | static | `grep -rn CollectionPagination packages/ui/src` vazio (a partir da fase 2) |
| INV-3. `collection-view` não existe | static | `ls packages/ui/src/patterns/collection-view` falha (a partir da fase 5) |
| INV-4. A API pública bate com a linha de base | static | `bun run public-api:check` |
