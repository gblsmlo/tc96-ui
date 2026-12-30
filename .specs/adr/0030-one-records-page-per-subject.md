# 0030. Em Records, os blocks do mesmo assunto dividem uma página

- **Status:** Accepted (dono, na conversa de 2026-12-25: "ok. siga a proposta")
- **Date:** 2026-12-25
- **Origin:** pedido do dono em 2026-12-25: juntar as páginas de Record Properties às do mesmo assunto, "Leads / RecordPropertiesLeads1"
- **Superseded by:** [ADR 0041](0041-records-by-kind-and-schema-first.md): a página é a do tipo do block
- **Amends:** [ADR 0023](0023-blocks-catalog-structure.md), em D3 (uma página por grupo); [ADR 0028](0028-short-record-dialog-pages.md), que passa a valer também para `record-properties-<assunto>`

## Context

| Força | Fonte |
| --- | --- |
| Cinco assuntos apareciam duas vezes em Records: `Leads` e `Record Properties Leads` | `apps/storybook/src/blocks/records` em `0c6491bb` |
| O diálogo da nota é `record-dialog-documents-1`, e as propriedades dela eram `record-properties-notes-1`, com o domínio `documents` | `packages/registry/src/catalog.ts` em `0c6491bb` |
| O Storybook junta em uma página dois arquivos com o mesmo título, e recusa duas stories com o mesmo endereço | `StoryIndexGenerator` do Storybook 11.0.1 |

## Decision

**Axis that decided it:** a página é o assunto, e a story é o block

- `Blocks/Records/Record Properties Leads` passa a ser `Blocks/Records/Leads`, com `RecordDialogLeads1` e `RecordPropertiesLeads1`. O mesmo vale para Calendar, Contacts, Legal e Projects.
- `record-properties-notes-1` passa a ser `record-properties-documents-1`, na página Documents.
- Cada grupo continua com a sua pasta, o seu arquivo de stories e o seu nome de instalação.
- O Doc da página mostra só as propriedades: um diálogo aberto cobriria o texto. Ele vem antes das stories.

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| Um grupo só por assunto, `leads-1` e `leads-2` | O diálogo e as propriedades são peças diferentes, e o nome deixaria de dizer qual é qual |
| Manter `record-properties-notes-1` na página Notes | A nota ficaria em duas páginas: o diálogo em Documents e as propriedades em Notes |

## Consequences

- **Gains:** Records passa de 19 para 13 páginas, e cada assunto aparece uma vez.
- **Costs:** o link de seis páginas no Storybook muda, e `record-properties-notes-1` deixa de existir. `tc96 add` responde com o novo nome, e a cópia instalada não muda.
- **Verifiable invariants:**

| Invariante | Tipo | Como verificar |
| --- | --- | --- |
| A página de `record-dialog` e de `record-properties` é o assunto | static | `bun run blocks:check` |
| O nome antigo responde com o novo | unit | `bun run test:registry` |
