# Design: Menu de exibição a partir de um schema (`view-settings-schema`)

- **Status:** Accepted (dono, na conversa de 2026-12-05; os itens `(proposed)` valem como decididos)
- **Date:** 2026-12-05
- **Origin:** pedido do dono em 2026-12-05: o menu de exibição padrão deve cobrir 100% do que o Lemind (app consumidor) vai precisar, e o Lemind não deve manter nenhum componente próprio que resolva a UI desse menu. Uma revisão em outra sessão perguntou se o menu pode ser montado só a partir de dados e se o Zustand ajudaria.
- **Convenção:** o que o dono decidiu está escrito sem marca. O que o texto propõe leva `(proposed)`. O que ninguém decidiu é uma lacuna `[GAP: ... — decides: dono]`. Os nomes de código ficam em inglês.
- **Decisões do dono em 2026-12-05:**
  - não usar Zustand: o pacote continua controlado e sem estado (invariante "It keeps no state" de `packages/ui/src/patterns/view-settings/AGENTS.md`; "Components are controlled" do `AGENTS.md` da raiz); o Zustand não é instalado, e o registry empurraria uma dependência nova a cada consumidor; um consumidor que precisa de estado compartilhado (toolbar, coleção e URL) liga o próprio store em `value` e `onValueChange`;
  - o modelo é definição mais valor, o mesmo das tabelas e dos formulários guiados por dados;
  - o schema é só dados (compatível com JSON: sem componente React e sem função), mas é escrito no código: no consumidor, um arquivo `schema-ui.ts` na pasta do componente da feature (`features/<feature>/components/<name>/schema-ui.ts`), montado sobre o contrato que vem de `packages/ui`. Receber o schema do servidor não é objetivo agora;
  - padronizar primeiro: nenhum tipo de item de exceção para ordenação, densidade ou direção nesta versão; esses casos usam os tipos padrão;
  - cada layout (modo da coleção) pode sobrescrever o schema base: o consumidor dita, por layout, o que muda no menu (exemplo do dono: `viewToolbar = [{ layout: '...' }]`);
  - um valor escolhido que fica escondido ao trocar de layout permanece como está: o consumidor escolhe o modo da coleção, e parte dos valores muda com ele;
  - escopo desta versão: os toolbars de Tasks, Documents e Projects;
  - `ViewSettings` com filhos escritos à mão continua, para os menus fora desse formato (por exemplo o menu com gatilho de ícone do block `ViewSettings5`);
  - os arquivos que o `record-group` importa por caminho (`view-settings-filter-section.tsx`, `view-settings-submenu.tsx`) mantêm caminho e tipos exportados;
  - no Lemind, a migração começa pela toolbar de Tasks, e só depois que o modelo estiver implementado no tc96;
  - fechadas na aprovação: o grupo de campos guarda a lista ordenada dos ids visíveis; o valor é um objeto só, dentro do qual cada layout guarda os próprios valores; a ordem não conta para dizer se algo mudou; o modelo novo vai numa branch própria;
  - o valor não carrega o id do usuário: o pacote recebe e devolve o valor de uma tela, e o consumidor o guarda com a própria chave (no Lemind, usuário, workspace e id da tela), gravando o `ViewSettingsSnapshot` de "Salvar preferência" e lendo-o de volta com `restoreViewSettings`;
  - o retorno visual de uma escolha é o próprio item (interruptor ligado, opção marcada); saber se o valor difere do padrão é outra função (`isViewSettingsModified`), que só decide o rodapé;
  - um block recebe o schema do consumidor por prop (com o schema do próprio block como padrão, exportado para o consumidor partir dele); o Tasks do Lemind é o primeiro consumidor, depois da T4;
  - "Redefinir" mantém a aba: volta só os valores do layout atual ao padrão, e trocar de layout não conta como mudança;
  - `ViewSettingsFilterSection` continua público ao lado do tipo `multi` (sem resposta do dono na aprovação; fica a opção que não quebra o `record-group`).

## 1. Resumo

O `ViewSettingsMenu` (`@tc96/patterns`) passa a ser montado por um schema e um único valor, em vez de props que misturam definição, valor atual e handler. O consumidor escreve o schema num `schema-ui.ts` com `defineViewSettings`: só textos, ids, nomes de ícone, opções e sobrescritas por layout. Opções que dependem de dados do servidor (pessoas, tags) e o estado de carregamento entram por props do menu. O consumidor guarda o valor onde quiser (ou usa o hook `useViewSettingsState`) e recebe `onValueChange` com o valor inteiro. O pacote calcula a contagem de filtros, o "Limpar filtros", o "Redefinir" e o estado desabilitado do "Salvar preferência" (proposed).

A API atual do `ViewSettingsMenu` ainda não foi publicada (não foi mesclada nem lançada), então ela pode ser substituída sem quebrar consumidores.

## 2. Estado atual

- `packages/ui/src/patterns/view-settings/components/view-settings-menu.tsx:76`: `ViewSettingsMenu` recebe `sections: { id, label, submenus }[]` e `fields: { fields, label, onVisibleChange, showAll? }`, mais toda prop de `ViewSettings`. Renderiza as abas, as seções separadas por uma linha, um grupo Exibir com os campos, o item "mostrar todos" e o rodapé. Só existe um tipo de filho: o submenu de escolha única.
- `view-settings-menu.tsx:36-39`: `defineViewSettingsSubmenu` converte com `as unknown as`, então a lista de submenus aceita qualquer string.
- `view-settings-submenu.tsx:32`: `ViewSettingsSubmenuProps` mistura definição (`id`, `label`, `icon`, `options`, `all`), valor (`value`) e handler (`onValueChange`).
- `view-settings-filter-section.tsx:42-51`: `ViewSettingsFilterSection` já separa `filters` (definição) de `filterValues` mais `onFilterValuesChange` (valor), com múltipla escolha.
- `packages/ui/src/patterns/collection/store/collection-provider.tsx:25-41`: precedente de controlado e não controlado: `preferences`, `defaultPreferences` e `onPreferencesChange(preferences, details)`.
- `apps/storybook/src/patterns/view-settings/view-settings-layouts.tsx:66-120`: a story `Default` ainda guarda 9 `useState` e calcula o reset (linha 99) e o `modified` (linha 111) à mão.
- Os três toolbars do escopo, no tc96:
  - `packages/ui/src/blocks/data/tasks/tasks-toolbar.tsx`: submenus de escolha única (agrupamento, ordenação, status, prioridade, responsável, tipo), com "todos" para limpar cada filtro, e o grupo de colunas visíveis. O agrupamento oferece outras opções no Kanban.
  - `packages/ui/src/blocks/data/documents/documents-toolbar.tsx:114-175`: abas de modo; ordenação (`FilterRadioSubmenu` com "ordem padrão"), agrupamento (com "sem agrupamento") e filtros de tipo e de criador, todos de escolha única com um item que limpa.
  - `packages/ui/src/blocks/data/projects/projects-tasks-toolbar.tsx:193-303`: abas de modo; ordenação (`SortRadioSubmenu`); agrupamento que troca de opções e de valor no Kanban (`:232-244`, `mode === 'kanban' ? kanbanGroupBy : groupBy`); filtros de status, responsável e arquivados (escolha única) e de tags (`FilterCheckboxSubmenu`, múltipla escolha, opções vindas do servidor com `loading`, `:296-303`).
  - `packages/ui/src/blocks/data/projects/projects-queue-toolbar.tsx:83-135`: um interruptor "mostrar subtarefas" (`MenuCheckboxItem variant="switch"`, `:95-104`); ordenação e colunas ligadas à tabela (`DataGridSortSubmenu`, `DataTableColumnsSubmenu`, `:106-115`), em que a ordenação é coluna mais direção; filtros de prioridade e projeto (escolha única).
- Lemind (`/Users/gabs/Workspaces/c/studio-risine/lemind`, worktree `.claude/worktrees/view-settings-menu`, branch `feat/view-settings-menu`, sem commit): a toolbar de Tasks (`packages/ui/src/blocks/tasks/tasks-toolbar.tsx`) já usa a API atual do `ViewSettingsMenu`. O valor dos campos é a lista ordenada de ids de colunas visíveis (`visibleColumns`, `onVisibleColumnsChange(columns: TasksColumnId[])`). As opções de filtro (pessoas, tipos) vêm de dados do servidor. No Kanban, o agrupamento oferece só Prioridade e Status. Essa migração precisa ser refeita no modelo novo.
- Invariantes que continuam valendo (`packages/ui/src/patterns/view-settings/AGENTS.md`): `ViewSettingsSubmenu` mostra o rótulo da opção atual e, com `all`, abre com o item "todos" num grupo próprio, marcado enquanto `value` é `undefined`; `ViewSettingsFieldSection` mantém o menu aberto ao alternar um campo; `ViewSettingsShowAllFields` mantém o menu aberto e fica desabilitado com `hiddenCount` zero; o rodapé segue a ordem limpar, redefinir, salvar, com limpar e redefinir mantendo o menu aberto e salvar fechando-o; o gatilho mostra `label (count)` só com a contagem acima de zero.

## 3. Objetivos e não objetivos

### Objetivos

- Os toolbars de Tasks, Documents e Projects montam o menu de exibição só com um `schema-ui.ts` e um valor, sem componente próprio de menu.
- O schema é só dados: `JSON.parse(JSON.stringify(schema))` produz um schema equivalente.
- Cada layout sobrescreve o schema base no próprio schema, sem código no consumidor.
- O tipo do valor sai do schema, sem conversão.
- O consumidor não escreve o código de contagem de filtros, de limpar nem de redefinir.
- Um valor salvo sobrevive a uma mudança do schema: a versão diz quando ele precisa ser migrado, e o que não vale mais volta ao padrão.

### Não objetivos

- Zustand ou qualquer store dentro do pacote.
- Receber o schema do servidor e validá-lo em tempo de execução: o schema é um arquivo do código.
- Tipos de item de exceção para ordenação, densidade e direção ligadas à tabela; nesta versão, eles usam os tipos padrão (seção 5.1).
- Um registro de tipos de item do consumidor (`kinds`).
- Condições entre itens (um item que aparece conforme o valor de outro): só o layout muda o menu nesta versão.
- Os outros toolbars do tc96 (CRM, Finance, Legal, Inbox, Inventory, Marketing, Support, Revenue, Team, `view-settings-1` a `view-settings-5`): migram numa próxima versão, com o padrão já validado.
- Persistência das preferências: o pacote só chama `onSavePreference`; guardar é do consumidor.
- Buscar as opções (pessoas, tags): o consumidor passa as opções já prontas.

## 4. O que consome

| Item | De | Onde está definido |
| --- | --- | --- |
| `ViewSettings` (popover, abas de layout, rodapé, seção) | `packages/ui/src/patterns/view-settings` | `components/view-settings.tsx`; invariantes em `AGENTS.md` da pasta |
| `ViewSettingsSubmenu` (escolha única, com `all`) | idem | `view-settings-submenu.tsx:32` |
| `ViewSettingsFilterSection` (múltipla escolha) | idem | `view-settings-filter-section.tsx:42-51` |
| `ViewSettingsFieldSection`, `ViewSettingsShowAllFields` | idem | `AGENTS.md` da pasta (`Map` e `Invariants`) |
| `ViewSettingsOption`, `ViewSettingsFilter`, `ViewSettingsFilterValues` (tipos) | idem | `AGENTS.md` da pasta (`Dependents`) |
| `MenuCheckboxItem variant="switch"` | componente `menu` do `@tc96/ui` | uso atual em `data/projects/projects-queue-toolbar.tsx:95-104` |
| `propertyIcons`, `statusAppearance`, `priorityAppearance` (resolvem os nomes de ícone e as aparências do schema) | `@tc96/primitives/lib/vocabulary` | `packages/ui/src/lib/vocabulary.ts`; regra de vocabulário no `AGENTS.md` da raiz |
| `PropertyMetaIcon` (desenha a aparência de uma opção) | `@tc96/primitives/property-meta` | uso atual em `apps/storybook/src/patterns/view-settings/view-settings-data.tsx` |
| `CollectionToolbar` (o gatilho do menu só renderiza dentro dele) | `patterns/toolbar` | `packages/ui/src/patterns/toolbar/AGENTS.md` |

## 5. O que fornece

Todos os itens desta seção são `(proposed)`, exceto onde o texto diz que algo já existe. As invariantes e os erros estão na seção 6.

### 5.1 O schema (proposed)

O schema só tem dados compatíveis com JSON: strings, números, booleanos, listas e objetos. Nenhum campo guarda componente React, `ReactNode` ou função.

```ts
type ViewSettingsIconName = string

type ViewSettingsAppearance =
  | { readonly kind: 'status'; readonly value: string }
  | { readonly kind: 'priority'; readonly value: string }

interface ViewSettingsSchemaOption<V extends string = string> {
  readonly value: V
  readonly label: string
  readonly icon?: ViewSettingsIconName
  readonly appearance?: ViewSettingsAppearance
}

interface ViewSettingsItemBase {
  readonly id: string
  readonly label: string
  readonly icon?: ViewSettingsIconName
  readonly countsAsFilter?: boolean
}

interface ViewSettingsChoiceItem extends ViewSettingsItemBase {
  readonly options?: readonly ViewSettingsSchemaOption[]
  readonly allLabel?: string
}

interface ViewSettingsSingleItem extends ViewSettingsChoiceItem {
  readonly kind: 'single'
}

interface ViewSettingsMultiItem extends ViewSettingsChoiceItem {
  readonly kind: 'multi'
}

interface ViewSettingsToggleItem extends ViewSettingsItemBase {
  readonly kind: 'toggle'
}

type ViewSettingsItem = ViewSettingsSingleItem | ViewSettingsMultiItem | ViewSettingsToggleItem

interface ViewSettingsSection {
  readonly id: string
  readonly label: string
  readonly items: readonly ViewSettingsItem[]
}

interface ViewSettingsFieldDefinition {
  readonly id: string
  readonly label: string
  readonly icon?: ViewSettingsIconName
  readonly typeLabel?: string
}

interface ViewSettingsFieldsDefinition {
  readonly id: string
  readonly label: string
  readonly fields: readonly ViewSettingsFieldDefinition[]
  readonly showAllLabel?: string
}

interface ViewSettingsLayoutOverride<D> {
  readonly layout: ModeValueOf<D>
  readonly sections?: readonly SectionIdOf<D>[]
  readonly items?: {
    readonly [Id in ItemIdOf<D>]?: {
      readonly hidden?: true
      readonly label?: string
      readonly options?: readonly OptionValueOfItem<D, Id>[]
    }
  }
  readonly fields?: readonly FieldIdOf<D>[]
  readonly defaults?: Partial<ViewSettingsLayoutValue<D>>
}

interface ViewSettingsLabels {
  readonly trigger?: string
  readonly clearFilters?: string
  readonly reset?: string
  readonly savePreference?: string
}

interface ViewSettingsDefinition {
  readonly version: number
  readonly modes?: readonly ViewSettingsSchemaOption[]
  readonly sections: readonly ViewSettingsSection[]
  readonly fields?: ViewSettingsFieldsDefinition
  readonly labels?: ViewSettingsLabels
  readonly layouts?: readonly ViewSettingsLayoutOverride<this>[]
}

type ViewSettingsSchema<D extends ViewSettingsDefinition = ViewSettingsDefinition> = D & {
  readonly defaults: ViewSettingsValue<D>
}
```

Notas do schema:

- **Onde fica.** No consumidor, o schema é um arquivo `schema-ui.ts` na pasta do componente da feature, que exporta o resultado de `defineViewSettings`. Exemplo no Lemind: `apps/admin/src/features/tasks/components/tasks-toolbar/schema-ui.ts`. Os tipos e o `defineViewSettings` vêm de `@<alias>/ui/patterns/view-settings/components`, o contrato que o `tc96 add` instala. Nos blocks do tc96, que são pastas planas com um arquivo por export, o arquivo segue o nome do toolbar: `tasks-schema-ui.ts`, `documents-schema-ui.ts`, `projects-tasks-schema-ui.ts`, `projects-queue-schema-ui.ts`.
- **Sobrescrita por layout.** `layouts` é a lista do exemplo do dono (`viewToolbar = [{ layout: '...' }]`). Cada entrada diz, para um modo de `modes`:
  - `sections`: quais seções aparecem, na ordem dada; sem ela, todas as do schema base;
  - `items`: por id de item, esconder (`hidden`), trocar o rótulo ou restringir as opções a um subconjunto das do schema base;
  - `fields`: quais campos o grupo Exibir oferece nesse layout;
  - `defaults`: os padrões desse layout, por cima dos do schema base.
  Exemplo do Kanban, em Tasks e Projects: `{ layout: 'kanban', items: { groupBy: { options: ['priority', 'status'] } }, defaults: { groupBy: 'status' } }`.
- **Opções em tempo de execução.** Um `single` ou `multi` sem `options` recebe as opções pela prop `options` do menu, por id de item (pessoas, tags, projetos que vêm do servidor). Assim o `schema-ui.ts` continua estático, e os dados entram onde o menu é usado.
- **Ícones por nome.** `icon` é um nome resolvido pelo vocabulário (`propertyIcons`, mais um mapa de ícones da moldura que o vocabulário passa a exportar). O consumidor acrescenta nomes pela prop `icons`. Um nome sem resolução renderiza o item sem ícone.
- **Aparência por referência.** `appearance` aponta para uma categoria de status ou um nível de prioridade do vocabulário; o pacote desenha o ícone com o tom dela, como `PropertyMetaIcon` faz hoje.
- **Sem handler por item.** O efeito pontual de um item é tratado no `onValueChange` do menu, que diz qual item mudou (`details.id`).
- **Ordenação, densidade e direção pelos tipos padrão.** Uma ordenação é um `single` cujas opções são as ordens possíveis; quando a direção importa, cada opção já é uma combinação (`due-asc`, `due-desc`). As colunas ligadas a uma tabela são o grupo Exibir. O consumidor liga o valor à tabela (por exemplo `table.setSorting` a partir de `due-desc`). Nenhum tipo de exceção é criado nesta versão.
- **Modo no schema.** As abas são `modes`, e o modo atual é a chave reservada `mode` do valor. As props `modes`, `mode` e `onModeChange` saem do menu.
- **Textos da moldura no schema.** O rótulo do gatilho e os do rodapé ficam em `labels`, com os padrões de hoje (`Exibição`, `Limpar filtros`, `Redefinir`, `Salvar preferência`). `formatTriggerLabel` é função e continua prop do menu.
- **Versão.** `version` é um inteiro que o autor sobe quando um valor salvo deixa de servir (id renomeado, opção removida, sentido trocado). Acrescentar um item ou uma opção não exige subir a versão.

### 5.2 O tipo do valor (proposed)

```ts
type ViewSettingsItemValue<I> =
  I extends { readonly kind: 'toggle' } ? boolean
  : I extends { readonly kind: 'multi' } ? readonly OptionValueOf<I>[]
  : I extends { readonly kind: 'single' }
    ? I extends { readonly allLabel: string } ? OptionValueOf<I> | null : OptionValueOf<I>
  : never

type ViewSettingsLayoutValue<D extends ViewSettingsDefinition> = {
  readonly [I in ItemsOf<D> as I['id']]: ViewSettingsItemValue<I>
} & (D extends { readonly fields: ViewSettingsFieldsDefinition }
  ? { readonly [K in D['fields']['id']]: readonly FieldIdOf<D>[] }
  : unknown)

type ViewSettingsValue<D extends ViewSettingsDefinition> =
  D extends { readonly modes: readonly ViewSettingsSchemaOption[] }
    ? {
        readonly mode: ModeValueOf<D>
        readonly layouts: { readonly [M in ModeValueOf<D>]: ViewSettingsLayoutValue<D> }
      }
    : ViewSettingsLayoutValue<D>

interface ViewSettingsSnapshot {
  readonly version: number
  readonly value: Readonly<Record<string, JsonValue>>
}
```

- O valor também é compatível com JSON. Por isso, no `single` com `allLabel`, "nenhuma escolhida" é `null`, não `undefined`.
- `single`: o valor da opção. `multi`: a lista dos valores escolhidos; vazia é "nenhuma escolhida". `toggle`: `boolean`.
- Um item sem `options` no schema (opções em tempo de execução) tem o valor tipado como `string` (ou `string[]` no `multi`), porque as opções só existem quando o menu é usado.
- `mode`: o valor de uma opção de `modes`. Chave reservada: nenhum item pode ter `id` igual a `mode`.
- O grupo de campos fica no mesmo objeto do layout, sob o próprio `id`, como a lista ordenada dos ids visíveis (o formato que o Lemind usa).
- O valor é um objeto só. Com `modes`, ele guarda o modo atual e, em `layouts`, os valores de cada layout: o agrupamento da lista e o do Kanban ficam guardados à parte, e voltar a um layout mostra o que ele tinha. Sem `modes`, o valor é direto o de um layout.
- Trocar de layout só muda `mode`; os valores de cada layout continuam guardados, inclusive os que o layout esconde.
- Igualdade: a ordem não conta. Duas listas de um `multi` ou do grupo de campos são iguais quando têm os mesmos elementos.
- `ViewSettingsSnapshot` é o formato de um valor salvo: a versão do schema em que foi gravado mais o valor.

### 5.3 `ViewSettingsMenu` (proposed)

```ts
type ViewSettingsChangeReason = 'item' | 'mode' | 'clear' | 'reset' | 'showAll'

interface ViewSettingsChangeDetails {
  readonly id?: string
  readonly reason: ViewSettingsChangeReason
}

interface ViewSettingsMenuProps<S extends ViewSettingsSchema> {
  schema: S
  value?: ViewSettingsValue<S>
  defaultValue?: ViewSettingsValue<S>
  onValueChange?: (next: ViewSettingsValue<S>, details: ViewSettingsChangeDetails) => void
  options?: { readonly [Id in RuntimeItemIdOf<S>]?: readonly ViewSettingsSchemaOption[] }
  loading?: { readonly [Id in RuntimeItemIdOf<S>]?: boolean }
  icons?: Readonly<Record<ViewSettingsIconName, PhosphorIcon>>
  formatTriggerLabel?: (label: string, activeFilterCount: number) => string
  onSavePreference?: (snapshot: ViewSettingsSnapshot) => void
  className?: string
}

declare function ViewSettingsMenu<S extends ViewSettingsSchema>(
  props: ViewSettingsMenuProps<S>,
): JSX.Element
```

- O schema é dado; as props trazem o que é código ou dado de tempo de execução: `options`, `loading`, `icons`, `formatTriggerLabel`, `onSavePreference`, `onValueChange`.
- `options` e `loading` só aceitam ids de itens sem `options` no schema (`RuntimeItemIdOf`).
- `value` torna o menu controlado; `defaultValue` o torna não controlado; sem nenhum dos dois, o valor inicial é `schema.defaults` (com os `defaults` do layout inicial por cima). O nome das props segue o precedente de `collection-provider.tsx:25-41`.
- `details.id`: o `id` do item em `reason: 'item'`; `'mode'` em `reason: 'mode'`; o `id` do grupo de campos em `reason: 'showAll'` e ao alternar um campo; ausente em `clear` e `reset`.
- `onSavePreference` recebe o `ViewSettingsSnapshot` pronto para guardar.
- A API substitui a atual: `defineViewSettingsSubmenu`, as props `sections` e `fields` (no formato de hoje), `modes`, `mode`, `onModeChange` e os rótulos do rodapé como props são removidos.

### 5.4 `useViewSettingsState` (proposed)

```ts
declare function useViewSettingsState<S extends ViewSettingsSchema>(
  schema: S,
  initial?: Partial<ViewSettingsValue<S>> | ViewSettingsSnapshot,
): {
  readonly value: ViewSettingsValue<S>
  readonly onValueChange: (next: ViewSettingsValue<S>) => void
}
```

- Usa `useState`; o valor inicial é `schema.defaults` com `initial` por cima. Um `ViewSettingsSnapshot` passa antes por `restoreViewSettings`.
- O retorno em `{ value, onValueChange }` permite espalhar direto no menu: `<ViewSettingsMenu schema={schema} {...state} />`.

### 5.5 Funções puras (proposed)

Ficam num módulo sem React, `packages/ui/src/patterns/view-settings/lib/view-settings-schema.ts`, testado com `bun test`.

```ts
declare function defineViewSettings<const D extends ViewSettingsDefinition>(
  schema: D & { readonly defaults: ViewSettingsValue<D> },
): ViewSettingsSchema<D>

declare function resolveViewSettingsLayout<S extends ViewSettingsSchema>(
  schema: S, mode: ModeValueOf<S> | undefined,
): ResolvedViewSettings<S>

declare function defaultViewSettingsValue<S extends ViewSettingsSchema>(schema: S, mode?: ModeValueOf<S>): ViewSettingsValue<S>
declare function countActiveFilters<S extends ViewSettingsSchema>(schema: S, value: ViewSettingsValue<S>): number
declare function isViewSettingsModified<S extends ViewSettingsSchema>(schema: S, value: ViewSettingsValue<S>): boolean
declare function clearViewSettingsFilters<S extends ViewSettingsSchema>(schema: S, value: ViewSettingsValue<S>): ViewSettingsValue<S>
declare function resetViewSettings<S extends ViewSettingsSchema>(schema: S, mode?: ModeValueOf<S>): ViewSettingsValue<S>

declare function snapshotViewSettings<S extends ViewSettingsSchema>(schema: S, value: ViewSettingsValue<S>): ViewSettingsSnapshot
declare function restoreViewSettings<S extends ViewSettingsSchema>(
  schema: S,
  snapshot: unknown,
  migrations?: Readonly<Record<number, (value: Readonly<Record<string, JsonValue>>) => Readonly<Record<string, JsonValue>>>>,
): ViewSettingsValue<S>
```

- `resolveViewSettingsLayout` aplica a entrada de `layouts` do modo atual ao schema base e devolve o que o menu mostra: seções, itens, opções, campos e padrões daquele layout. O componente só renderiza o resultado.
- `defineViewSettings` valida o schema (ids repetidos, `mode` usado como id, `layouts` que citam modo, seção, item, opção ou campo inexistente, `defaults` fora das opções) e lança no primeiro problema, porque um `schema-ui.ts` com erro é um bug do autor.
- `restoreViewSettings` lê um valor salvo: aplica as `migrations` da versão salva até a atual (as migrações são código do consumidor), descarta chaves desconhecidas, troca por `defaults` o que saiu das opções ou do tipo, completa o que falta com `defaults` e nunca lança.

## 6. Invariantes e erros

Todos `(proposed)`, exceto os já listados na seção 2 como existentes.

### Schema e funções puras

- Um schema válido sobrevive a `JSON.parse(JSON.stringify(schema))` sem mudar; um campo com função ou componente é erro de tipo.
- `defaults` sem uma chave de item, do grupo de campos ou de `mode` (quando há `modes`) é erro de tipo; com uma chave que não é de um item, também.
- Dois `id` iguais entre itens e o grupo de campos, um item com `id` `mode`, ou uma entrada de `layouts` que cita modo, seção, item, opção ou campo que não existe fazem `defineViewSettings` lançar.
- `resolveViewSettingsLayout` sem modo, ou com um modo sem entrada em `layouts`, devolve o schema base.
- `defaultViewSettingsValue(schema, mode)` e `resetViewSettings(schema, mode)` devolvem `schema.defaults` com os `defaults` do layout do modo por cima.
- `countActiveFilters` conta os itens com `countsAsFilter: true`, visíveis no layout atual, cujo valor difere do padrão desse layout.
- `clearViewSettingsFilters` devolve um valor em que só os itens com `countsAsFilter: true` voltam ao padrão; `mode`, os demais itens e o grupo de campos ficam como estavam.
- `isViewSettingsModified` é falso quando os valores do layout atual são iguais ao padrão desse layout e verdadeiro quando algum item ou o grupo de campos difere. O `mode` não conta: trocar de layout é uma escolha de navegação, não uma mudança a redefinir (dono, 2026-12-05).
- Trocar de layout não muda nenhum valor: um item ou uma opção escondida pelo layout mantém o valor escolhido (decisão do dono).
- `restoreViewSettings` nunca lança: chave desconhecida é descartada, valor fora das opções ou do tipo volta ao padrão, chave faltando é completada, versão salva maior que a do schema descarta o valor inteiro.
- Igualdade sem ordem: um `multi` ou o grupo de campos com os mesmos elementos em outra ordem não conta como mudança nem como filtro ativo.
- `countActiveFilters`, `clearViewSettingsFilters`, `isViewSettingsModified` e `resetViewSettings` agem sobre os valores do layout atual (`value.layouts[value.mode]`); os outros layouts ficam como estavam.

### `ViewSettingsMenu`

- O menu renderiza o resultado de `resolveViewSettingsLayout` para o `mode` atual.
- Uma seção sem itens visíveis não renderiza; o grupo Exibir sem campos visíveis não renderiza.
- A ordem é: abas (só com dois ou mais modos), seções na ordem do schema ou do layout, com um separador entre elas, grupo Exibir, rodapé.
- Um item `single` renderiza `ViewSettingsSubmenu`; um item `multi` renderiza o submenu de múltipla escolha de `ViewSettingsFilterSection`; um item `toggle` renderiza uma linha com interruptor (`MenuCheckboxItem variant="switch"`, `closeOnClick={false}`); o grupo de campos renderiza um interruptor por campo e o item "mostrar todos os campos".
- Um item com `loading` verdadeiro mostra o estado de carregamento no submenu, como `FilterCheckboxSubmenu` faz hoje.
- Um item sem `options` no schema e sem `options` nas props não renderiza.
- Escolher o item "todos" (`allLabel`) de um `single` ou `multi` deixa o valor do item em "nenhum escolhido" (`null` no `single`, lista vazia no `multi`) e chama `onValueChange` com `reason: 'item'`.
- O menu fica aberto ao alternar um `toggle`, ao escolher num `multi` e ao alternar um campo.
- O contador do gatilho é `countActiveFilters`; o gatilho mostra `labels.trigger (count)` só com a contagem acima de zero, ou o texto de `formatTriggerLabel`.
- "Limpar filtros" só aparece se algum item tem `countsAsFilter`; aplica `clearViewSettingsFilters`, fica desabilitado com a contagem zero, mantém o menu aberto e chama `onValueChange` uma vez, com `reason: 'clear'`.
- "Redefinir" volta só os valores do layout atual ao padrão desse layout, mantém o `mode` e os valores dos outros layouts, fica desabilitado quando `isViewSettingsModified` é falso, mantém o menu aberto e chama `onValueChange` uma vez, com `reason: 'reset'`.
- "Salvar preferência" só aparece com `onSavePreference`; fica desabilitado quando `isViewSettingsModified` é falso; ao ser usado, fecha o menu e chama `onSavePreference` com `snapshotViewSettings`.
- "Mostrar todos os campos" chama `onValueChange` com `reason: 'showAll'` e fica desabilitado enquanto nenhum campo está oculto.
- Trocar de aba chama `onValueChange` com `reason: 'mode'`, muda só o `mode` e fecha o menu (como hoje).
- Controlado: o menu não guarda cópia do valor. Não controlado: parte de `defaultValue` (ou dos padrões) e guarda o valor internamente.

### Erros que o consumidor vê

| Situação | O que o consumidor vê |
| --- | --- |
| função ou componente no schema | erro de tipo |
| `defaults` sem chave de um item, do grupo de campos ou de `mode`, ou com chave a mais | erro de tipo |
| `id` repetido, item com `id` `mode`, ou `layouts` citando algo que não existe | erro lançado por `defineViewSettings` |
| `options` ou `loading` nas props para um item que já tem opções no schema | erro de tipo |
| valor salvo antigo, de outra versão ou corrompido | `restoreViewSettings` devolve um valor válido, sem lançar |
| nome de ícone sem resolução | o item aparece sem ícone |
| `value` e `defaultValue` juntos, ou troca de controlado para não controlado | sem aviso: o código do pacote roda no consumidor e não lê `process.env` (a regra `no-process-env` do Lemind o recusa); `value` definido vence, como no `CollectionProvider` |

## 7. Decisões de fronteira

- O pacote continua sem estado e sem store.
- O schema é dado, as props são código e dado de tempo de execução. O schema só cita ícones por nome.
- O contrato (tipos, `defineViewSettings`, funções puras, componente e hook) fica em `packages/ui`; o schema de cada tela fica no consumidor, num `schema-ui.ts` da pasta do componente.
- As sobrescritas por layout ficam no próprio schema (`layouts`), não em código do consumidor.
- Os nomes de ícone e as aparências se resolvem pelo vocabulário (`@tc96/primitives/lib/vocabulary`).
- As migrações de valores salvos são código do consumidor, passadas a `restoreViewSettings`.
- `ViewSettings` com filhos escritos à mão fica para o menu fora desse formato.
- `view-settings-filter-section.tsx` e `view-settings-submenu.tsx` mantêm caminho e tipos exportados, porque o `record-group` os importa por caminho.
- A API atual do `ViewSettingsMenu` é substituída, porque nunca foi publicada.
- `ViewSettingsFilterSection` continua público ao lado do tipo `multi`.

## 8. Alternativas consideradas

| Alternativa | Por que perdeu |
| --- | --- |
| Store Zustand dentro do pacote | o pacote deixaria de ser controlado e sem estado; o registry empurraria uma dependência nova a cada consumidor |
| Manter a API atual, props por submenu | o código de estado continua em cada consumidor e a tipagem se perde (o `as unknown as` de `defineViewSettingsSubmenu`) |
| Um componente por tipo de item, compostos à mão (o estado de hoje) | cada consumidor repete o estado, a contagem, o limpar e o redefinir |
| Schema com componentes de ícone e handlers por item | mistura comportamento na definição e não é dado (decisão do dono: só dados) |
| Schema recebido do servidor, validado em tempo de execução | não é necessário agora: o schema é um arquivo do código (decisão do dono) |
| Condições `when` por item e por opção | as sobrescritas por layout cobrem os três toolbars do escopo com um formato só; condições entre itens ficam para quando um caso aparecer |
| Tipos de exceção para ordenação, densidade e direção, ou um registro `kinds` | o dono decidiu padronizar primeiro; esses casos usam `single` e o grupo Exibir |

## 9. Preocupações transversais

- **Acessibilidade:** o menu fica aberto ao alternar `toggle`, `multi` e campos (`closeOnClick={false}`).
- **Documentação:** todo componente exportado e toda prop pública declarada levam JSDoc em inglês; `bun run docs:check` falha sem ele.
- **Storybook:** a story `Default` passa a usar um schema escrito como `schema-ui.ts` mais o hook, no lugar dos 9 `useState`, com `play` para os três tipos de item e os campos, para a troca de layout (o agrupamento do Kanban), para opções em tempo de execução com `loading`, para limpar, para redefinir e para a contagem no gatilho. As funções puras, `resolveViewSettingsLayout` e `restoreViewSettings` ficam em `bun test`, com o teste de ida e volta por `JSON.stringify`.
- **Migração e liberação:** `docs/architecture/public-api-exports.json` e o `AGENTS.md` da pasta (`Map` e `Invariants`) mudam na mesma entrega. Os blocks do escopo ganham `composition.graph.json` atualizado quando os nós mudam (`bun run composition:check`).

## 10. UX

O menu é igual ao da story `Default` de hoje (proposed):

1. O gatilho é o botão fantasma da toolbar, com `label (count)` quando há filtros ativos.
2. O popover mostra as abas de layout (só com dois ou mais modos), as seções do schema, o grupo Exibir com todos os campos e o interruptor de cada um, "Mostrar todos os campos" e o rodapé "Limpar filtros", "Redefinir" e "Salvar preferência".
3. Ao trocar de aba, o menu mostra o que o layout define: no Kanban, o agrupamento oferece só Prioridade e Status. O valor escolhido antes continua guardado.

Estados:

- Sem filtro ativo: "Limpar filtros" desabilitado.
- Valor igual ao padrão do layout: "Redefinir" e "Salvar preferência" desabilitados.
- Nenhum campo oculto: "Mostrar todos os campos" desabilitado.
- Opções carregando: o submenu mostra o carregamento.
- Seção sem itens visíveis e grupo Exibir sem campos visíveis: não aparecem.

## 11. Plano de migração

Fases sem passos de implementação (esses são do `doc-tasks`). A ordem é `(proposed)`; o escopo (Tasks, Documents, Projects) e o Tasks primeiro no Lemind são decisões do dono.

1. Funções puras (`defineViewSettings`, `resolveViewSettingsLayout`, padrões, contagem, limpar, redefinir, snapshot, restore) e seus testes com `bun test`.
2. Mapa de ícones da moldura no vocabulário e a resolução de nomes e aparências.
3. Componente `ViewSettingsMenu` e o hook `useViewSettingsState`.
4. Stories: `Default` com schema, hook e os `play` da seção 9.
5. Blocks do tc96, um por vez: `data/tasks`, `data/documents`, `data/projects` (`projects-tasks` e `projects-queue`), cada um com o seu `*-schema-ui.ts`.
6. Lemind: a toolbar de Tasks refeita com `apps/admin/src/features/tasks/components/<name>/schema-ui.ts`, depois Documents e Projects, se o Lemind os tiver.

## 12. Lacunas

Nenhuma. A última foi fechada pelo dono em 2026-12-05: no Lemind, o block de Tasks continua sendo a cópia do tc96 e recebe o schema da feature por prop; a feature escreve `apps/admin/src/features/tasks/components/<name>/schema-ui.ts` a partir do schema padrão que o block exporta.
