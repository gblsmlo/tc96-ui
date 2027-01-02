# 0025. Os editores de documento ficam em Records, no grupo `document-editor`

- **Status:** Accepted (dono, na conversa de 2026-12-25: "Ok, siga em frente" à proposta)
- **Date:** 2026-12-25
- **Origin:** pedido do dono em 2026-12-25: auditar `Rich Text Editor`, com a dúvida se iria para uma categoria Singles e se toolbar e navbar seriam blocks separados
- **Superseded by:** [ADR 0042](0042-content-editors-in-application.md): o grupo é `content-editor`, em Application, e desde [ADR 0048](0048-editor-group.md) `editor`
- **Amends:** [ADR 0023](0023-blocks-catalog-structure.md), na tabela de grupos, só para `rich-text-editor`

## Context

| Força | Fonte |
| --- | --- |
| `rich-text-editor` é o nome do pattern que os cinco montam, e não diz o que se edita | `packages/patterns/src/rich-text-editor` |
| Os cinco abrem um documento para uma pessoa editar; Records é "creating, editing or reading one record" e vem antes de Application | `docs/BLOCKS.md` § Categories |
| `documents` já nomeia um grupo de Data | `packages/registry/src/catalog.ts` |
| O botão de repetir só aparecia com `room.replay`, que só a sala simulada de `createLocalRoom` passava | `rich-text-editor-4` em `3f227406` |

## Decision

**Axis that decided it:** pelo endereço, a pessoa sabe o que vai editar

- `rich-text-editor-1` a `-5` viram `document-editor-1` a `-5`, em Records, com os mesmos números. O 3 tem o domínio `legal`; os outros, `documents`.
- A barra que age no documento fica no block (`BLOCK-23`). As peças dela continuam no pattern `rich-text-editor`.
- O botão de repetir sai do `document-editor-4`, com `replay` dos textos e do tipo da sala.

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| Categoria Singles | Diz o mesmo que Records. A moldura de um item só é o pattern `SingleShell` |
| Pasta por tema, `<tema>/singles` | O tema é etiqueta do catálogo, nunca pasta (`BLOCK-25`) |
| Toolbar como block | Um block não importa outro (`BLOCK-03`): o editor não poderia montá-la |
| `document-editor-5` em AI & Agents | O block é para escrever o documento. O código de sugestões, que ele divide com o 3, passaria a servir a duas categorias (`BLOCK-19`) |

## Consequences

- **Gains:** o nome diz o assunto, e o block não tem o nome do pattern que monta.
- **Costs:** cinco nomes publicados deixam de existir; `tc96 add` responde com o novo, e a cópia instalada não muda.
- **Verifiable invariants:**

| Invariante | Tipo | Como verificar |
| --- | --- | --- |
| Pasta, sidebar e catálogo dizem o mesmo endereço | static | `bun run blocks:check` |
| Cada nome antigo responde com o novo | unit | `bun run test:registry` |
