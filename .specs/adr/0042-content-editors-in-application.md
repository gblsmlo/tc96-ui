# 0042. Os editores de texto ficam em Application, no grupo `content-editor`

- **Status:** Accepted (dono, na conversa de 2026-12-29: "Chame-o de Content Editor e renomei arquivos, components e qualquer referencia a Document Editor"; o lugar, "Em Application")
- **Date:** 2026-12-29
- **Origin:** pedido do dono em 2026-12-29: tirar `Document Editor` de Records
- **Supersedes:** [ADR 0025](0025-document-editors-in-records.md), no nome e na categoria
- **Amended by:** [ADR 0048](0048-editor-group.md): o grupo passa a ser `editor`

## Context

| Força | Fonte |
| --- | --- |
| Records passa a ter só group, preview, dialog e single | [ADR 0041](0041-records-by-kind-and-schema-first.md) |
| Os cinco editores não são nenhum dos quatro: editam um texto livre, e não os campos de um registro | `packages/blocks/src/application/content-editor/` |
| Um block fica em categoria, grupo e block | `BLOCK-24` |

## Decision

- `document-editor-1` a `-5` viram `content-editor-1` a `-5`, em Application, com os mesmos números e domínios. Componente, tipos, pasta, arquivos e story seguem o nome.
- Em `docs/BLOCKS.md`, o editor de um texto livre é Application, embora a linha de Records venha antes.
- O pattern `rich-text-editor` não muda.

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| `Content Editor` solto em `Blocks`, no nível de Records | Uma categoria com um grupo só; o dono escolheu Application |

## Consequences

- **Gains:** em Records, toda página diz o tipo do registro.
- **Costs:** cinco nomes publicados mudam de novo. `tc96 add` responde a `document-editor-*` e a `rich-text-editor-*` com o novo, e a cópia instalada não muda.
- **Verifiable invariants:**

| Invariante | Tipo | Como verificar |
| --- | --- | --- |
| Pasta, sidebar e catálogo dizem o mesmo endereço | static | `bun run blocks:check` |
| Cada nome antigo responde com o novo | unit | `packages/registry/src/manifest.test.ts` |
