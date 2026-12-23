# Household finance

- **Status:** Requested by the owner on 2026-12-23
- **App:** `apps/fintech-household`, the template `fintech-household`
- **Run:** [docs/runs/household-finance](../../docs/runs/household-finance/tasks.md)

## Story

As a person who shares money with a partner or a family, I want one place for
the money of the home and another for my own, so that we plan the month
together without opening our personal spending to each other.

## Vocabulary

"Source" says where the meaning comes from. "Own" is a decision of this spec:
no source read defines it.

| Term on screen | Code | Meaning | Source |
|---|---|---|---|
| Organização | `Organization` | The people who share the app: Solo (one person) or Família | Owner |
| Workspace | `Workspace` | A set of accounts, cards, transactions and budget. Casa is shared by the family; Separada belongs to one person | Owner; the split between common and personal expenses: [Serasa][serasa] |
| Membro, convite | `Member`, `Invite` | Who takes part in the organization, and who was asked to | Owner |
| Conta | `Account` | Where money is: corrente, poupança, carteira, investimento | [Mobills][mobills] |
| Cartão | `Card` | A credit card: limit, closing day, due day. It is not an account | [Nubank, fatura][fatura] |
| Lançamento | `Entry` | The act of recording: one time, in installments or every month. One entry makes one or more transactions | Own |
| Transação | `Transaction` | One movement in the list: receita, despesa, transferência, pagamento de fatura | [Mobills][mobills] |
| Previsto, efetivado | `expected`, `settled` | Not paid or received yet; paid or received | [Mobills][mobills] |
| Saldo atual, saldo previsto | `balanceCents`, `expectedBalanceCents` | Settled money now; the balance at the end of the month after what is expected and the invoices due | [Mobills][mobills] |
| Fatura aberta | `open` | Still receives purchases | [Nubank, fatura][fatura] |
| Fatura fechada | `closed` | Its total is fixed and it waits for payment | [Nubank, fatura][fatura] |
| Parcela x/y | `installment` | One part of a purchase paid in parts; it uses the limit from the start | [Nubank, fatura][fatura] |
| Categoria, subcategoria | `Category` | What the money was for; one level of nesting; can be archived | [Mobills][mobills] |
| Tag | `Tag` | A free mark that crosses categories, such as "Viagem" | [Mobills][mobills] |
| Orçamento | `BudgetLine` | The planned amount of a category in a month, against what was spent | [Mobills][mobills]; "previsto × realizado": owner |
| Meta, aporte | `Goal`, `Contribution` | An amount to reach by a date; money set aside for it | [Mobills][mobills]; "aporte": own |
| Mês financeiro | `FinancialMonth` | A month that starts on the day the person chooses | Owner |
| Fechamento do mês | `Closing` | Review the month, decide where the surplus goes and lock it | Owner; the steps: own |
| Acerto | `Settlement` | Who pays whom so that each one bears their share of the home | Equal or proportional to income: [Guardar Dinheiro][divisao] |

[mobills]: https://www.mobills.com.br/blog/mobills/como-utilizar-o-mobills/
[fatura]: https://blog.nubank.com.br/fatura-do-cartao-de-credito-como-ler-a-sua/
[fechamento]: https://blog.nubank.com.br/data-de-vencimento-data-fechamento-cartao-de-credito/
[serasa]: https://www.serasa.com.br/blog/dinheiro-do-casal-junto-ou-separado/
[divisao]: https://www.guardardinheiro.com.br/blog/como-dividir-as-contas-do-casal-modelos

## Model

```text
Organization (solo | family)
├─ Member (owner | member | viewer)  ·  Invite
└─ Workspace (home | separate)
   ├─ Account ─┐
   ├─ Card ────┼─ Transaction ─ Category, Tag, Member who paid
   │  └─ Invoice (derived from the purchases of the card)
   ├─ BudgetLine (month × category)
   ├─ Goal ─ Contribution
   └─ Closing (month)
```

The types are in `apps/fintech-household/src/domain/types.ts`. Money is integer
cents, a day is `YYYY-MM-DD`, a month is `YYYY-MM`.

## Rules

Every rule has a test. "Domain" is `src/test/domain/*.test.ts`, which tests the
pure functions; "page" is `src/test/<slice>.test.tsx`, which drives the app.

| ID | Rule | Proof |
|---|---|---|
| AC-1 | A solo organization has only separate workspaces. A family has one home, and each person sees the home and their own separate workspaces, never the one of another member | domain `access`; page `shell` |
| AC-2 | The owner and a member write; a viewer only reads: the write buttons are absent and the request answers 403. Only the owner invites, changes a role, removes a member and reopens a month | page `settings`, `closing` |
| AC-3 | A person with no session is sent to `/login` and returns to the page they asked for. Signing out goes back to `/login` | page `auth` |
| AC-4 | An invite is accepted once. An expired or a revoked one says so and offers no form | page `auth` |
| AC-5 | The balance of an account is the opening balance plus its settled movements. A transfer and an invoice payment move money and are neither income nor expense | domain `balances` |
| AC-6 | A purchase on the closing day or after it goes to the next invoice ([source][fechamento]). A due day on a weekend moves to Monday | domain `invoices` |
| AC-7 | An invoice is future, open, closed, partial, paid or overdue, derived from its dates and payments. Paying an open invoice early does not close it | domain `invoices` |
| AC-8 | An entry in N installments makes N transactions one month apart that add up to the total exactly. A monthly entry makes the number of months asked | domain `entries`; page `transactions` |
| AC-9 | The available limit is the limit less every unpaid purchase, future installments included | domain `invoices` |
| AC-10 | A financial month that starts on day D runs from D to the day before D of the next month and takes the name of the month where it begins. D goes from 1 to 28 | domain `months` |
| AC-11 | Actual spending counts the expenses by date, card purchases included, invoice payments and transfers excluded, and a category includes its subcategories. The line warns from 80% and is over above 100% | domain `budget`; page `budget` |
| AC-12 | A goal shows what is saved, what is left and how much per month reaches it on time | domain `goals`; page `goals` |
| AC-13 | A month closes only when it has ended, nothing in it is still expected, every income and expense has a category and the invoices due in it are paid. Each pending item leads to where it is solved | domain `closing`; page `closing` |
| AC-14 | A closed month refuses to create, change or delete a transaction dated in it, with a message that says why | page `closing`, `transactions` |
| AC-15 | The settlement of the home splits the expenses equally or by income, ignores what the joint money paid, and the payments bring every balance to zero to the cent | domain `settlement` |
| AC-16 | The day the month starts, saved in Perfil, changes the month of the person's separate workspaces at once. The home has its own day | page `settings` |
| AC-17 | An expense that takes a budget line past 80% or 100% creates a notification; the bell counts the unread ones | page `notifications` |
| AC-18 | Each page that reads data shows loading, error with retry, empty and data | each page test |
| AC-19 | Only the body of a collection scrolls; a page with no collection scrolls its own content; no page shows its title besides the breadcrumb and the menu | `page-scroll` |
| AC-20 | No page has an axe violation in the light and the dark theme | `accessibility` |

## Pages

`Collection` marks the pages where the list scrolls. The others scroll their
own content.

| Page | Route | Built with |
|---|---|---|
| `PageLogin` | `/login` | `Login6` |
| `PageForgotPassword` | `/forgot-password` | `ForgotPassword6` |
| `PageResetPassword` | `/reset-password` | `ResetPassword6` |
| `PageSignup` | `/signup` | `Signup6` |
| `PageWelcome` | `/welcome` | `SingleShell`: Só eu or Família, and the name |
| `PageInvite` | `/invite/$inviteId` | `Signup6`, or a message when the invite is not valid |
| `PageOverview` | `/overview` | balance per account, current invoice, month spending, budget, next dues, goals; finance widgets of the patterns |
| `PageTransactions` | `/transactions` | `Finance1` with the vocabulary of this app (Collection); own create dialog; `RecordDialogFinance7` for a transfer |
| `PageAccounts` | `/accounts` | balance per account and total; create and edit |
| `PageAccount` | `/accounts/$accountId` | `Finance3`, the statement (Collection) |
| `PageCards` | `/cards` | one card each: limit, current invoice, dates |
| `PageCard` | `/cards/$cardId` | the invoices by month (`?invoice=YYYY-MM`), the purchases of the chosen one, its payments, and pay |
| `PageBudget` | `/budget` | planned, actual, left per category; edit; copy the month before |
| `PageGoals` | `/goals` | goals with progress; create; contribute |
| `PageClosing` | `/closing` | checklist, summary, settlement, destination of the surplus, close, reopen, closed months |
| `PageNotifications` | `/notifications` | the list by day, read and unread, each opens its page |
| `PageProfile` | `/settings/profile` | `SettingsAccount1` and the day the month starts |
| `PageWorkspaces` | `/settings/workspaces` | the organization, its workspaces, start day and split of the home |
| `PageMembers` | `/settings/members` | `SettingsWorkspace2`, with the invite dialog |
| `PageCategories` | `/settings/categories` | `SettingsCatalog9` |
| `PageTags` | `/settings/tags` | `SettingsCatalog1` |
| `PageNotificationSettings` | `/settings/notifications` | `SettingsNotificationChannel1` |

## Out of scope

- Import from a bank or Open Finance, more than one currency, attachments.
- Interest and fines of a late invoice, and the minimum payment: they depend on
  the contract of the card. A partial payment leaves the rest due.
- Holidays when a due day moves: only weekends.
