# Run: household-finance

Plan: [tasks.md](tasks.md). Decisions: [decisions.md](decisions.md).
Spec: [.specs/household-finance/design.md](../../../.specs/household-finance/design.md).

## Tasks

| Task | Check | Result |
|---|---|---|
| T1 | `vitest run src/test/domain src/test/{mocks,records,shell,month-switcher}*` | domain, records, session and shell pass |
| T2 | `vitest run src/test/auth.test.tsx` | pass |
| T3 | `vitest run src/test/transactions.test.tsx` | 35 passed |
| T4 | `vitest run src/test/accounts.test.tsx` | 21 passed |
| T5 | `vitest run src/test/cards.test.tsx` | 24 passed |
| T6 | `vitest run src/test/{budget,goals}.test.tsx` | 45 passed |
| T7 | `vitest run src/test/{overview,closing}.test.tsx` | 31 passed |
| T8 | `vitest run src/test/{settings,notifications}.test.tsx` | 57 passed |
| T9 | `vitest run src/test/{accessibility,page-scroll}.test.tsx` | 93 passed: every page in both themes, at 1440 x 640 and at 390 x 844 |

## What the work found, fixed in the library (A-7)

- `AppShell`: the notifications stayed open after a choice.
- Avatar: the initials had low contrast on the dark theme.
- Text property: a filled text could not be edited, and the calendar ignored
  the locale.
- `Signup6`: no e-mail of the invite, and an empty half without `media`.
- Collection toolbar: on a phone the search covered the view button and the
  create button left the screen.
- Money and number fields refused the minus sign; `allowNegative` accepts it.
- Empty multi-select value: 4.24:1 on the dark theme.
- Warning badge: 4.36:1 when the row under it was highlighted.
- `SettingsCatalog1`, `SettingsAccount1`, `SettingsWorkspace2` and
  `SettingsNotificationChannel1`: actions the app does not have could not be
  removed, a refused role stayed on screen, and the tabs were cut on a phone.

## Known limits

- The records live in memory: reloading the page brings the first ones back.
- Any password signs in (D-11).
- The closing and due days of a card with purchases do not change (D-14).
- Changing the opening balance of an account also changes its balance inside
  the months already closed.

## Screens

Written by `bun run templates:screens --run=household-finance fintech-household <page>=<path> ...`.

| Page | Light | Dark |
|---|---|---|
| Visão geral | ![Visão geral, light](screens/fintech-household/overview-light.png) | ![Visão geral, dark](screens/fintech-household/overview-dark.png) |
| Transações | ![Transações, light](screens/fintech-household/transactions-light.png) | ![Transações, dark](screens/fintech-household/transactions-dark.png) |
| Contas | ![Contas, light](screens/fintech-household/accounts-light.png) | ![Contas, dark](screens/fintech-household/accounts-dark.png) |
| Extrato da conta | ![Extrato da conta, light](screens/fintech-household/account-light.png) | ![Extrato da conta, dark](screens/fintech-household/account-dark.png) |
| Cartões | ![Cartões, light](screens/fintech-household/cards-light.png) | ![Cartões, dark](screens/fintech-household/cards-dark.png) |
| Faturas do cartão | ![Faturas do cartão, light](screens/fintech-household/card-light.png) | ![Faturas do cartão, dark](screens/fintech-household/card-dark.png) |
| Orçamento | ![Orçamento, light](screens/fintech-household/budget-light.png) | ![Orçamento, dark](screens/fintech-household/budget-dark.png) |
| Metas | ![Metas, light](screens/fintech-household/goals-light.png) | ![Metas, dark](screens/fintech-household/goals-dark.png) |
| Fechamento do mês | ![Fechamento do mês, light](screens/fintech-household/closing-light.png) | ![Fechamento do mês, dark](screens/fintech-household/closing-dark.png) |
| Notificações | ![Notificações, light](screens/fintech-household/notifications-light.png) | ![Notificações, dark](screens/fintech-household/notifications-dark.png) |
| Perfil | ![Perfil, light](screens/fintech-household/profile-light.png) | ![Perfil, dark](screens/fintech-household/profile-dark.png) |
| Workspaces | ![Workspaces, light](screens/fintech-household/workspaces-light.png) | ![Workspaces, dark](screens/fintech-household/workspaces-dark.png) |
| Membros | ![Membros, light](screens/fintech-household/members-light.png) | ![Membros, dark](screens/fintech-household/members-dark.png) |
| Categorias | ![Categorias, light](screens/fintech-household/categories-light.png) | ![Categorias, dark](screens/fintech-household/categories-dark.png) |
| Tags | ![Tags, light](screens/fintech-household/tags-light.png) | ![Tags, dark](screens/fintech-household/tags-dark.png) |
| Avisos | ![Avisos, light](screens/fintech-household/notification-settings-light.png) | ![Avisos, dark](screens/fintech-household/notification-settings-dark.png) |
