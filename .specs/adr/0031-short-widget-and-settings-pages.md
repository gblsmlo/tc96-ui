# 0031. A página de um widget e a de uma tela de Settings mostram só o assunto

- **Status:** Accepted (dono, na conversa de 2026-12-26: "seguir o que foi feito no Record e deve remover o 'Widget' dos sub groups no Storybook sidebar", e depois "Faca o mesmo para Settings")
- **Date:** 2026-12-26
- **Origin:** pedido do dono em 2026-12-26: tirar das páginas de Widgets e de Settings a palavra que repete a categoria na sidebar do Storybook
- **Amends:** [ADR 0023](0023-blocks-catalog-structure.md), em D3, para os grupos `<assunto>-widget` e `settings-<assunto>`; ela tinha recusado `Settings/Account`

## Context

| Força | Fonte |
| --- | --- |
| As oito páginas de Widgets terminavam em "Widget", a palavra que a categoria já diz | `apps/storybook/src/blocks/widgets` em `cd2db6ec` |
| As nove páginas de Settings começavam com "Settings" | `apps/storybook/src/blocks/settings` em `cd2db6ec` |
| Records e Dashboards já mostram só o assunto | [ADR 0028](0028-short-record-dialog-pages.md), [ADR 0029](0029-dashboards-category.md), [ADR 0030](0030-one-records-page-per-subject.md) |

## Decision

**Axis that decided it:** o nome completo é do block, não do grupo

- `Blocks/Widgets/Finance Widget` passa a ser `Blocks/Widgets/Finance`, com a story `FinanceWidget1`. O mesmo vale para CRM, Delivery, Gamification, KPI, Productivity, Revenue e Team.
- `Blocks/Settings/Settings Account` passa a ser `Blocks/Settings/Account`, com a story `SettingsAccount1`. O mesmo vale para Catalog, Integration, Module, Notification Channel, Preference, Role Permission, Security e Workspace.
- O nome de instalação, a pasta e o componente não mudam.

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| Manter a palavra no grupo | O rótulo repete a categoria logo acima e a story logo abaixo |

## Consequences

- **Gains:** as quatro categorias com o tipo da peça no nome seguem a mesma regra na sidebar.
- **Costs:** o link das dezessete páginas no Storybook muda, e a página deixa de ser a palavra que se instala.
- **Verifiable invariants:**

| Invariante | Tipo | Como verificar |
| --- | --- | --- |
| A página de um widget e a de uma tela de Settings é o assunto | static | `bun run blocks:check` |
