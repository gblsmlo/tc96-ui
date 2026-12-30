# 0028. A página de um record dialog mostra só o assunto

- **Status:** Accepted (dono, na conversa de 2026-12-25: "Sidebar com o nome completo é do filho, nao do subgroupd. exemplo: Records / Calendar / RecordDialogCalendar1")
- **Date:** 2026-12-25
- **Origin:** pedido do dono em 2026-12-25: reduzir os rótulos de Records na sidebar do Storybook
- **Amends:** [ADR 0023](0023-blocks-catalog-structure.md), em D3, só para os grupos `record-dialog-<assunto>`
- **Superseded by:** [ADR 0041](0041-records-by-kind-and-schema-first.md): a página é a do tipo do block
- **Amended by:** [ADR 0030](0030-one-records-page-per-subject.md): os grupos `record-properties-<assunto>` entram na mesma página

## Context

| Força | Fonte |
| --- | --- |
| Oito das páginas de Records começavam com "Record Dialog", e o assunto ficava no fim do rótulo | `apps/storybook/src/blocks/records` em `5a86aa3d` |
| A story logo abaixo já mostra o nome completo do block | `BLOCK-20` |

## Decision

**Axis that decided it:** o nome completo é do block, não do grupo

- `Blocks/Records/Record Dialog Calendar` passa a ser `Blocks/Records/Calendar`, com a story `RecordDialogCalendar1`. O mesmo vale para Contacts, Documents, Finance, Leads, Legal, Projects e Tasks.
- O nome de instalação, a pasta e o componente não mudam.

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| Trocar o rótulo só na tela, com `sidebar.renderLabel` | O título no código e o rótulo na tela ficariam diferentes, e `blocks:check` não veria o rótulo |

## Consequences

- **Gains:** o assunto aparece primeiro na sidebar.
- **Costs:** o link das oito páginas no Storybook muda, e a página deixa de ser a palavra que se instala.
- **Verifiable invariants:**

| Invariante | Tipo | Como verificar |
| --- | --- | --- |
| A página de um `record-dialog` é o assunto | static | `bun run blocks:check` |
