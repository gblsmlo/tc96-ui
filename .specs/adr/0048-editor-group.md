# 0048. O grupo `content-editor` passa a ser `editor`

- **Status:** Accepted (dono, na conversa de 2027-01-01: "Edite o group Content Editor para apenas Editor")
- **Date:** 2027-01-01
- **Origin:** pedido do dono em 2027-01-01
- **Amends:** [ADR 0042](0042-content-editors-in-application.md), no nome do grupo; a categoria continua Application

## Context

| Força | Fonte |
| --- | --- |
| O nome do block é um só em todo lugar: componente, tipos, pasta, item, página e story | `BLOCK-09` |
| Um block renomeado responde pelo nome antigo com o novo | `BLOCK-21` |
| Nenhum outro grupo se chama `editor` | `packages/registry/src/catalog.ts` |

## Decision

- `content-editor-1` a `-5` viram `editor-1` a `-5`, com os mesmos números e domínios. Componente, tipos, textos, pasta, arquivos e story seguem o nome: `ContentEditor3` é `Editor3` e `contentEditor3Labels` é `editor3Labels`.
- O pattern `rich-text-editor` não muda.

## Consequences

- **Gains:** um nome mais curto na barra lateral e no código.
- **Costs:** os nomes publicados mudam de novo. `tc96 add` responde a `content-editor-*`, `document-editor-*` e `rich-text-editor-*` com o novo. Uma cópia instalada que importa os textos de `@tc96/ui/locales` troca o nome do import.
- **Verifiable invariants:**

| Invariante | Tipo | Como verificar |
| --- | --- | --- |
| Pasta, sidebar e catálogo dizem o mesmo endereço | static | `bun run blocks:check` |
| Cada nome antigo responde com o novo | unit | `bun run test:registry` |
