# Design: Vocabulário da UI (`ui-vocabulary`)

- **Status:** Draft (o texto espera a revisão do dono)
- **Date:** 2026-11-29
- **Origin:** pedido do dono em 2026-11-29: o mesmo nome, ícone (formato e cor) e rótulo para status, prioridade e propriedades em toda a codebase, ditando `ViewSettings` e `Collection`, como padrão que o consumidor edita e estende pelos tipos.
- **Convenção:** o que o dono decidiu está escrito sem marca. O que o texto propõe leva `(proposed)`. O que ninguém decidiu é uma lacuna `[GAP: ... — decides: ...]`. Os nomes de código ficam em inglês.
- **Decisões do dono em 2026-11-29:** o vocabulário vai junto quando o consumidor instala um item da ui, e ele edita a cópia; cada status volta a ter o próprio formato, desfazendo o formato único (`CircleHalf`) do commit `c6a5e328`; concluído usa `CheckCircle`; a entrega termina quando toda a codebase usa o vocabulário; a spec se chama `ui-vocabulary`.

## 1. Resumo

`packages/ui/src/lib/vocabulary.ts` (`@tc96/primitives/lib/vocabulary`) é a fonte única de quatro coisas: a aparência (ícone, tom, peso) de cada categoria de status e de cada nível de prioridade, o ícone de cada tipo de propriedade, os rótulos padrão (status, prioridade, propriedades, seções de Exibição) em `pt-BR` e `en`, e os construtores de opções. Patterns, blocks e stories leem dele. Um status de domínio (Protocolado, Pago, Resolvido, uma etapa de CRM) não declara ícone nem tom: aponta para uma categoria e herda os dois. `PropertyMetaIcon` (`@tc96/primitives/property-meta`) continua sendo quem desenha uma entrada.

O vocabulário é um arquivo só (proposed): o consumidor edita um arquivo, e o `./lib/*` das exportações do pacote já o alcança, sem entrada nova em `package.json` nem em `init.ts`.

## 2. Objetivos e não objetivos

### Objetivos

- Uma categoria de status tem um só formato e uma só cor em todos os patterns, blocks e stories.
- Um status de fluxo de trabalho tem a mesma chave (`in-progress`, `in-review`, `todo`, `done`, `canceled`) e o mesmo rótulo em todo lugar.
- Os rótulos padrão de propriedades e de Exibição (Exibição, Agrupamento, Ordenação, Filtrado por) vêm de um arquivo só.
- O consumidor muda tudo de uma vez editando a cópia, e acrescenta ou remove valores pelos tipos.
- `bun run vocabulary:check` impede que um tom, uma cor ou um rótulo de status ou prioridade volte a ser declarado fora do vocabulário.

### Não objetivos

- Tradução além dos dois dicionários de rótulos (`pt-BR` padrão, `en`).
- Badges de conteúdo livre (`DashboardBadgeData`, `TimelineBadgeData`, `CardBadgeData`): são texto e variante de `Badge` que o consumidor passa, não uma propriedade de status (proposed). Ficam em `scripts/vocabulary-exceptions.json`.
- Tons calculados a partir de uma data (vencido, vence hoje, dias úteis restantes): dependem do valor, não de uma enumeração (proposed).
- Enumerações de domínio que não são status nem prioridade (fila, assunto do chamado, tipo de compromisso, direção do lançamento, papel do membro, ambiente, plano, tags, cor de agenda): ficam no block, com o ícone do domínio (proposed).
- Estados de execução animados (rodando, pulado, falhou) do `flow` e do `status-list`: usam o formato das categorias onde o sentido coincide (`backlog` para ocioso e pendente, `done` para concluído) e mantêm as próprias cores (proposed).

## 3. O que fornece

```ts
export interface VocabularyRegister {}
export interface VocabularyAppearance { icon: VocabularyIcon; tone: PropertyTone; weight?: IconWeight }
export interface VocabularyOption<V extends string = string> extends VocabularyAppearance { label: string; value: V }

export type StatusCategory // registrado ou DefaultStatusCategory
export const statusCategories: readonly StatusCategory[]
export const statusAppearance: Record<StatusCategory, VocabularyAppearance>
export function statusColor(category: StatusCategory): string
export function defineStatusAppearance<V extends string>(categories: Record<V, StatusCategory>): Record<V, VocabularyAppearance>

export type PriorityLevel // registrado ou DefaultPriorityLevel
export const priorityLevels: readonly PriorityLevel[]
export const priorityAppearance: Record<PriorityLevel, VocabularyAppearance>
export const priorityRank: Record<PriorityLevel, number>
export function definePriorityAppearance<V extends string>(levels: Record<V, PriorityLevel>): Record<V, VocabularyAppearance>

export const propertyIcons // date, dateRange, email, empty, link, location, meeting, person, personAdd, phone, priority, schedule, status, tags, type, video
export const referenceKindIcons: Record<ReferencePropertyKind, VocabularyIcon>
export const attachmentTypeAppearance: Record<AttachmentType, VocabularyAppearance>

export interface VocabularyLabels { priority; property; status; viewSettings }
export const ptBRVocabularyLabels, enVocabularyLabels: VocabularyLabels
export const statusLabels, priorityLabels, propertyLabels, viewSettingsLabels // pt-BR

export function createVocabularyOptions<V>(values, appearance, labels): VocabularyOption<V>[]
export function createStatusOptions<V extends StatusCategory>(values, labels = statusLabels)
export function createPriorityOptions<V extends PriorityLevel>(values, labels = priorityLabels)
```

`packages/ui/src/lib/property-tone.ts` ganha `propertyToneColor` (o `var(--*-foreground)` de cada tom), para colunas de kanban e pontos de status que pedem uma cor CSS. O vocabulário não tem JSX.

## 4. Valores

### 4.1 Categorias de status

| Categoria | Ícone | Tom | pt-BR | en |
| --- | --- | --- | --- | --- |
| `backlog` | `CircleDashed` | `neutral` | Backlog | Backlog |
| `todo` | `Circle` | `neutral` | A fazer | To do |
| `in-progress` | `CircleHalf` | `purple` | Em andamento | In progress |
| `in-review` | `ChartPieSlice` | `warning` | Em revisão | In review |
| `done` | `CheckCircle` | `teal` | Concluído | Done |
| `canceled` | `XCircle` | `neutral` | Cancelado | Canceled |
| `blocked` | `Prohibit` | `danger` | Bloqueado | Blocked |

São os ícones e tons de antes do commit `c6a5e328`, cujo contraste está em `docs/accessibility.md` (`property-meta`).

Um status de domínio aponta para a categoria que descreve o seu momento no ciclo (proposed): o que ainda não foi aceito ou é rascunho vai para `backlog`; o que está aberto, pendente, pausado ou agendado vai para `todo`; o que está vigente ou em curso vai para `in-progress`; o que espera outra pessoa (análise, renegociação, aprendizado) vai para `in-review`; o que terminou bem vai para `done`; o que terminou sem efeito (arquivado, reembolsado, inativo) vai para `canceled`; o que exige ação por falha ou atraso (vencido, falhou, inadimplente) vai para `blocked`. O rótulo continua sendo do domínio. Cada block declara o seu mapa no arquivo `*-options.ts` com `defineStatusAppearance`.

### 4.2 Prioridade

| Nível | Ícone | Peso | Tom | pt-BR | en |
| --- | --- | --- | --- | --- | --- |
| `none` | `Minus` | regular | `neutral` | Sem prioridade | No priority |
| `low` | `CellSignalLow` | `fill` | `neutral` | Baixa | Low |
| `medium` | `CellSignalMedium` | `fill` | `info` | Média | Medium |
| `high` | `CellSignalHigh` | `fill` | `warning` | Alta | High |
| `urgent` | `WarningCircle` | `fill` | `danger` | Urgente | Urgent |

Uma escala de risco (`critical`, `high`, `medium`, `low`) aponta para os níveis com `definePriorityAppearance` (proposed).

### 4.3 Propriedades e Exibição

`propertyIcons` substitui `propertyDisplayIcons` de `patterns/properties`, que deixa de existir. O ícone da propriedade Status é `RadioButton`, o que a maior parte da codebase já usava, para não coincidir com o `CircleHalf` de `in-progress` (proposed); `empty` (`CircleDashed`) é o ícone da opção vazia do `SelectProperty`.

`propertyLabels` traz os nomes padrão (Status, Prioridade, Responsável, Tags, Tipo, Prazo, Criado em, Etapa) e `viewSettingsLabels` as seções de Exibição (Exibição, Agrupamento, Ordenação, Filtrado por, Colunas, Propriedades, Salvar preferência, Limpar filtros). Os `labels` de cada block usam esses valores como padrão, e a prop `labels` continua sobrescrevendo por block.

## 5. Extensão pelos tipos

```ts
type Registered<K extends string, D extends string> =
  VocabularyRegister extends Record<K, infer T extends string> ? T : D

export type StatusCategory = Registered<'statusCategory', DefaultStatusCategory>
export type PriorityLevel = Registered<'priorityLevel', DefaultPriorityLevel>
```

```ts
declare module '@tc96/primitives/lib/vocabulary' {
  interface VocabularyRegister {
    statusCategory: Exclude<DefaultStatusCategory, 'blocked'> | 'triage'
  }
}
```

O registro leva a união inteira, e não um interface de chaves, porque declaration merging só acrescenta chaves e não remove. Com uma categoria nova, `statusAppearance` e os dicionários de rótulos deixam de compilar até ganharem a entrada, e o consumidor completa a sua cópia.

## 6. Como patterns e blocks usam

- `properties`, `view-settings` e `collection` continuam controlados: recebem opções por props. O que muda é a origem das opções que os blocks e as stories passam.
- Os blocks de fluxo de trabalho tipam o status com um subconjunto de `StatusCategory` e usam `statusAppearance` e `statusLabels`: `Projects1Status` e `Projects2Status` trocam `inProgress` e `review` por `in-progress` e `in-review`; `Projects3Status` troca `pending` e `completed` por `todo` e `done`; os record dialogs 5 e 7 trocam `planned` e `completed` por `todo` e `done`. É uma mudança que quebra a API desses blocks.
- Um block com status de domínio declara `defineStatusAppearance({ filed: 'done', missed: 'blocked' })`.
- `Crm2Stage` e `Crm3Stage` trocam `tone` por `category?: StatusCategory` (padrão `todo`), e `Crm2StageTone` e `Crm3StageTone` saem da API pública.
- Prioridade usa `priorityAppearance` e `priorityLabels`; `dataPriority*` de `blocks/data/shared/properties` deriva deles.

## 7. Distribuição

- `ui.manifest.json` ganha o item `vocabulary` (`lib/vocabulary.ts`), `origin: own`.
- O registry já leva um arquivo de `ui` junto com quem o importa; `property-meta`, `properties`, `flow`, `status-list`, `data-grid` e cada block que importa o vocabulário o levam para o consumidor, que edita a cópia.

## 8. Verificação

`bun run vocabulary:check` (`scripts/check-vocabulary.ts`, com testes em `scripts/check-vocabulary.test.ts`) varre `packages/ui/src` e `apps/storybook/src` e falha quando, fora do vocabulário:

- um arquivo importa `CircleDashedIcon`, `CircleHalfIcon`, `ChartPieSliceIcon`, `CellSignalLowIcon`, `CellSignalMediumIcon` ou `CellSignalHighIcon`;
- um arquivo usa `propertyDisplayIcons`, `workflowStatusMeta`, `priorityMeta` ou `attachmentTypeMeta`;
- uma opção ou um mapa declara `tone` ou `color` literal para uma chave de status, ou de prioridade entre irmãs de prioridade, ou para um rótulo de status ou prioridade;
- um rótulo de status ou prioridade conhecido é escrito à mão numa chave, numa opção ou numa tupla `[valor, rótulo]`.

As exceções ficam em `scripts/vocabulary-exceptions.json`, com arquivo, trecho da regra e motivo. O script entra em `bun run check`.

## 9. Lacunas

- [GAP: confirmar o mapa de status de domínio para categoria proposto em 4.1, em especial `active` como `in-progress` e `paused` como `todo` — decides: dono].
- [GAP: unificar também os badges de conteúdo livre dos blocks de aplicação (dashboard, timeline, card) — decides: dono].

## 10. Vocabulário único de domínio (2026-12-01)

Decisão do coordenador do dono em 2026-12-01, aplicada a `data/finance`, `data/legal` e `record-group/shared/tone.ts`. O vocabulário passa a ser o único lugar de:

- **Propriedades** (`PropertyLabelKey`, `propertyIcons`, rótulos `pt-BR` e `en`): `account` Conta (`BankIcon`), `amount` Valor, `balance` Saldo, `client` Cliente (`UsersIcon`), `case` Caso ou processo (`GavelIcon`), `category` Categoria, `costCenter` Centro de custo, `contract` Contrato, `due` Vencimento (`CalendarBlankIcon`; `dueDate` continua Prazo), `type` Tipo (`propertyIcons.type`; `TagIcon` é só de tags), `feeType`, `entryKind` Tipo de lançamento, `method` Forma de pagamento, `phase` Fase (`SignpostIcon`), `status` Status (`propertyIcons.status`, no lugar de Situação e de `CircleHalfTiltIcon`). Rótulos derivados saem do substantivo: `accountRoleLabels.origin|destination|counterpart(propertyLabels.account)`.
- **Estados de domínio** (`DomainState`, `domainStateCategory`, `domainStateAppearance`, `stateLabels`): um rótulo por estado do mundo real, com a categoria. `defineStatusAppearance` aceita uma categoria ou um estado. `paid` Pago (nunca Quitado nem Liquidado), `open` Em aberto, `overdue` Vencido, `expired` Expirado, `pending`, `failed`, `refunded`, `renegotiated`, `active`, `inactive`, `draft`, `reconciled`, `divergent`, e os estados só do jurídico (`proposed`, `drafting`, `filed`, `missed`, `noAction`, `signed`, `prospect`, `defaulting`, `closed`, `off`) mais `published`, `won` e `lost`. O feminino ("Paga", "Ativa") é entrada própria do block.
- **Direção** (`directionAppearance`: `in`, `out`, `none`) e **formas de pagamento** (`paymentMethodIcons`, `paymentMethodLabels`).
- **Valores vazios** (`emptyValueLabels.display`: "Sem {propriedade}"; `.placeholder`: "Escolher {propriedade}").

`vocabulary:check` ganhou, dentro de `blocks/data/finance`, `blocks/data/legal`, `blocks/data/shared`, `blocks/application/record-group` e das stories de finance e legal: rótulo de propriedade ou de estado escrito como literal, os sinônimos `Outra conta`, `Quitado` e `Liquidado`, e as chaves de estado como chaves conhecidas; `CircleHalfTiltIcon` é reservado em todo lugar. Os demais blocks (documents, revenue, inventory, projects, record-preview…) ainda declaram rótulos próprios e ficam fora da regra até migrarem.

## 11. Tipo de conta (2026-12-01)

`AccountType` (`bank`, `cash`, `credit_card`, `other`) entra no vocabulário com `accountTypes`, `accountTypeIcons` (`BankIcon`, `MoneyIcon`, `CreditCardIcon`, `VaultIcon`; nenhum colide com `propertyIcons.balance`, que é `WalletIcon`) e os rótulos `accountType` em `pt-BR` (Banco, Caixa, Cartão de crédito, Outra) e `en` (Bank, Cash, Credit card, Other), exportados como `accountTypeLabels`. `data/finance` lê o tipo de cada conta (`FinanceAccount.type`) daqui; a forma de pagamento `card` (como o cliente pagou o escritório) é outra coisa e não muda.

## 12. Revisão do vocabulário (2026-12-01)

Correções da revisão independente sobre as seções 10 e 11.

- **Um ícone por conceito.** `propertyIcons.due` passa a `ClockCountdownIcon` (antes dividia `CalendarBlankIcon` com `schedule`); `propertyIcons.method` passa a `HandCoinsIcon` (o `CreditCardIcon` fica para o cartão em si: `paymentMethodIcons.card` e `accountTypeIcons.credit_card`, o mesmo objeto); `accountTypeIcons.bank` é `BankIcon`, o mesmo objeto da propriedade `account`. Novo `propertyIcons.charge`: `InvoiceIcon`. `scripts/vocabulary.test.ts` falha se dois `propertyIcons` dividem um ícone, ou se `accountTypeIcons` ou `paymentMethodIcons` dividem um com `propertyIcons` (a exceção é o par do cartão).
- **Um estado por palavra.** `missed` saiu de `DomainState`; o `missed` do prazo do Legal usa `lost` ("Perdido").
- **Rótulos.** `en.property.dueDate` volta a "Due date" e `en.property.due` é "Payment due". Novas chaves `charge` (Cobrança, Charge), `lawsuit` (Processo, Lawsuit) e `matter` (Caso, Matter); "Cobrança" e "Sem processo" dos blocks saem delas e de `emptyValueLabels.display`.
- **Sem cast.** `categoryOf` usa o guarda de tipo `isDomainState`; um teste falha se uma `StatusCategory` e um `DomainState` têm a mesma chave.
- **`vocabulary:check`.** "Pagador" e "Situação" entram nos textos proibidos das pastas do escopo (o filtro Situação dos processos do Legal é uma exceção justificada); importar de `@phosphor-icons/react` um ícone que é valor de `propertyIcons`, `accountTypeIcons`, `paymentMethodIcons` ou `directionAppearance` falha nas pastas do escopo de `packages/ui`; uma pasta irmã (`data/finance-extra/`) fica fora, com teste. Exceções novas, todas de outro conceito: `UsersIcon` do submenu de compartilhar de `record-group-documents-1`, `FileTextIcon` e `ReceiptIcon` dos tipos de vínculo de `record-group-documents-3` e `CalendarDotsIcon` do modo Calendário de `data-collection-toolbar`.
