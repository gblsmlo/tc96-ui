# Design: Feed de atividade a partir de um schema (`activity`)

- **Status:** Accepted (dono, na conversa de 2026-12-06; os itens `(proposed)` e as propostas das lacunas valem como decididos)
- **Date:** 2026-12-06
- **Origin:** pedido do dono em 2026-12-06: um pattern `Activity` para o feed de um registro, com ações internas da plataforma, comentários e ações de conectores (Gmail, Google Agenda, WhatsApp, webhooks). A proposta visual foi desenhada e refinada no canvas `Activity` (artboards `Main`, `Variants`, `Anatomy`, `Shell`, `Filter`, `Comment`), que é a fonte do desenho; o markup dele é um mock.
- **Convenção:** o que o dono decidiu está escrito sem marca. O que o texto propõe leva `(proposed)`. O que ninguém decidiu é uma lacuna `[GAP: ... — decides: dono]`. Os nomes de código ficam em inglês.
- **Decisões do dono (sessão de 2026-12-06):**
  - o pattern é montado a partir de um schema, como o View Settings: `defineActivity(schema)` mais um valor controlado (filtro e ordenação), com funções puras testadas por `bun test`;
  - variantes `plain` (padrão) e `card` na raiz, como no `RecordGroup`: `plain` sem moldura e sem recuo; `card` é o `Card` do COSS como painel muted plano (`bg-muted/72 p-3 shadow-none before:hidden`, a mesma classe do shell do record group);
  - filtro num popover igual ao `RecordGroupFilter` (Menu com `ViewSettingsFilterSection`, `ViewSettingsSubmenu` de ordenação e "Limpar filtros"; gatilho ghost de ícone com a contagem). Sem abas;
  - o pattern nunca filtra nem ordena: o consumidor recebe o valor e passa as entradas já filtradas e ordenadas;
  - o comentário tem a própria variante, `plain` (padrão) ou `card`, independente da variante do feed; a prop fica no comentário. Só comentários de pessoas usam `card`; ações da plataforma e de conectores são sempre linha;
  - o estado de um conector é um `Badge` com tom e rótulo do vocabulário (o pattern não declara tom) e uma linha de detalhe truncada com o texto inteiro no `title`;
  - geometria da linha: grade `24px minmax(0,1fr) auto`, 12px entre colunas, 20px entre linhas, rail de 1px centrado na trilha de 24px; cabeçalho com no mínimo 32px, centrado no leading; trailing com 32px de altura, alinhado à primeira linha;
  - tipografia só 12/16 e 14/20; espaçamento na escala de 4px; ícones de 16px em `IconFrame` e botões, 14px em badges e anexos;
  - `ActivityTimeline` sai do catálogo; os widgets que o usam passam a usar `Activity`. As outras sobreposições (`blocks/application/timeline`, os blocks `record-group/activity`, as pastas vazias `blocks/application/activity/*`) ficam como estão.

## 1. Resumo

`packages/ui/src/patterns/activity/` (registry item `activity`, página `Patterns/Activity`) fornece:

- `core.ts` e `lib/activity-schema.ts`, sem React: `defineActivity`, os tipos das entradas e do valor, e as funções puras de agrupar por dia, contar e limpar filtros e resolver o estado de um conector;
- `ActivityFeed`, o componente composto padrão (o papel do `ViewSettingsMenu`): desenha o feed inteiro a partir do schema, das entradas e do valor (proposed: o nome);
- as partes para composição própria: `Activity`, `ActivityHeader`, `ActivityFilter`, `ActivityGroup`, `ActivityItem`, `ActivitySentence`, `ActivityTime`, `ActivityComment`, `ActivityConnectorStatus`, `ActivityComposer`.

O consumidor escreve o schema com `defineActivity` (textos, conectores, estados, filtros, ordenação), guarda o valor onde quiser e passa as entradas que restam depois de aplicar o valor.

## 2. Estado atual

- `packages/ui/src/patterns/widgets/crm/activity-timeline.tsx:51`: `ActivityTimeline` é uma `ol` com avatar de 32px, um selo de ícone no canto, título, descrição e `timeLabel` já formatado; rail com `before:` em `start-4`. Exporta os tipos `Activity` e `ActivityTimelineProps` (`widgets/crm/index.ts:3-4`).
- Usuários: `widgets/crm/activity-feed-widget.tsx:51` e `widgets/crm/contact-widget.tsx:199`, ambos com `activities: readonly Activity[]`, `emptyLabel` e `expand` (`ExpandableList`). Stories em `apps/storybook/src/patterns/widgets/crm/crm.stories.tsx:5,107`. Baseline de API em `docs/architecture/public-api-exports.json:314,685`.
- `packages/ui/src/patterns/record-group/composition/record-group-filter/record-group-filter.tsx`: o popover de filtro que o `ActivityFilter` replica, importando `ViewSettingsFilterSection` e `ViewSettingsSubmenu` por caminho; a contagem vem de `countActiveRecordGroupFilters`.
- `packages/ui/src/blocks/application/record-group/activity/record-group-activity-1/record-group-activity-1.tsx`: a frase ator, verbo muted, sujeito, preposição muted, objeto; o tempo já vem formatado (`atLabel`, `atTitle`).
- `packages/ui/src/lib/vocabulary.ts:96-125`: as categorias de status são `backlog`, `todo`, `in-progress`, `in-review`, `done`, `canceled`, `blocked`, com tons `neutral`, `purple`, `warning`, `teal`, `danger`. Não há categoria de tom `info`. `defineStatusAppearance` aponta um status de domínio para uma categoria e o status mantém o próprio rótulo.
- `packages/ui/src/helpers/date.ts`: `formatRelativeDay(dayOffset, locale)`, `dayOffsetInTimeZone(from, to, timeZone)`, `formatRelativeTime(value, now, locale)`, `formatDate` com `dateFormats.time` e `dateTimeLong`.
- `packages/ui/src/patterns/record-group/AGENTS.md` (Status): `RecordStatusBadge` é um `Badge` com fundo da cor a 8% e texto misturado a 90% com `--foreground`, medido em 4,95:1 com `--warning-foreground` no claro.
- O React 19 exporta um componente `Activity` (`react`). Não há conflito de módulo, mas o nome aparece em autocompletes junto do nosso.

## 3. Objetivos e não objetivos

### Objetivos

- Um feed de registro montado só com um `schema-ui.ts`, as entradas e um valor, sem componente próprio de linha no consumidor.
- O schema é só dados (compatível com JSON), como o do View Settings.
- Os três tipos de entrada (`action`, `comment`, `connector`) dividem a mesma linha e o mesmo alinhamento.
- Toda data visível passa por `@tc96/core/helpers/date`; todo tom de estado vem do vocabulário.
- `ActivityTimeline` deixa de existir e os dois widgets passam a desenhar o feed com as partes de `Activity`.

### Não objetivos

- Filtrar, ordenar, paginar ou buscar entradas dentro do pattern.
- Enviar um comentário, editar, responder ou refazer uma ação de conector: o pattern só oferece os slots e as callbacks.
- Editor de texto rico no composer: o campo é filho do consumidor (pode ser o `rich-text-editor`).
- Renderizar o corpo de um comentário a partir de rich text serializado.

## 4. O que consome

| De | O quê |
| --- | --- |
| `@tc96/primitives/card`, `badge`, `avatar`, `icon-frame`, `button`, `menu`, `text` | a moldura, o estado, os leadings, as ações e o popover |
| `@tc96/primitives/lib/vocabulary` | `statusAppearance`, `statusTextColor`, `statusLabels`/`enVocabularyLabels.status` e os ícones dos atores |
| `@tc96/core/helpers/date` | `dayOffsetInTimeZone`, `formatRelativeDay`, `formatRelativeTime`, `formatDate` |
| `@tc96/core/helpers/initials` | as iniciais do avatar |
| `view-settings/components/view-settings-filter-section.tsx` e `view-settings-submenu.tsx`, por caminho | as partes do popover, como o `record-group` faz |
| `record-group/composition/record-status-badge/`, por caminho | o badge de estado com fundo a 8% e texto a 90% (proposed: reusar em vez de um `Badge` próprio) |
| `record-group/lib/variants.ts` (`recordGroupShellClassName`), por caminho | a classe do painel `card` (proposed: importar a constante em vez de repetir a string) |

## 5. O que fornece

### 5.1 O schema (proposed)

```ts
const schema = defineActivity({
  version: 1,
  labels: {
    title: 'Atividade',
    filter: 'Filtrar e ordenar',
    filterSection: 'Filtrar',
    clearFilters: 'Limpar filtros',
    empty: 'Nenhuma atividade',
    kind: { action: 'Ações', comment: 'Comentários', connector: 'Conectores' },
  },
  connectors: [
    { id: 'gmail', label: 'Gmail', icon: 'email' },
    { id: 'google-calendar', label: 'Google Agenda', icon: 'calendar' },
    { id: 'whatsapp', label: 'WhatsApp', icon: 'whatsapp' },
    { id: 'webhook', label: 'Webhook', icon: 'webhook' },
  ],
  connectorStates: [
    { id: 'running', label: 'Em andamento', category: 'in-progress' },
    { id: 'scheduled', label: 'Agendado', category: 'in-review' },
    { id: 'sent', label: 'Enviado', category: 'done' },
    { id: 'received', label: 'Recebido', category: 'done' },
    { id: 'failed', label: 'Falhou', category: 'failed' },
    { id: 'canceled', label: 'Cancelado', category: 'canceled' },
  ],
  filters: [
    { id: 'kind', label: 'Tipo', allLabel: 'Todos' },
    { id: 'actor', label: 'Pessoa', allLabel: 'Todas' },
    { id: 'connector', label: 'Conector', allLabel: 'Todos' },
  ],
  sort: {
    label: 'Ordenar',
    options: [
      { value: 'newest', label: 'Mais recentes' },
      { value: 'oldest', label: 'Mais antigas' },
    ],
    default: 'newest',
  },
  comment: { variant: 'plain' },
})
```

- `category` aceita uma `StatusCategory` ou um `DomainState` (`failed` aponta para `blocked`), como `defineStatusAppearance`; o tom e o ícone saem de `statusAppearance`, nunca do schema. `label` é opcional: sem ele, o rótulo é o da categoria no vocabulário, no `locale` do componente.
- `icon` é um nome resolvido primeiro pela prop `icons` e depois por um mapa novo `activityIcons` em `@tc96/primitives/lib/vocabulary` (`automation`, `calendar`, `comment`, `email`, `webhook`, `whatsapp`), nomes genéricos, sem marca (proposed). Um nome desconhecido não desenha ícone, como no View Settings.
- `filters` é uma lista fechada de três ids (`kind`, `actor`, `connector`); cada um aparece só se estiver no schema. As opções de `kind` saem de `labels.kind`; as de `connector`, de `connectors`; as de `actor` vêm em tempo de execução pela prop `people` (as pessoas do registro), porque derivá-las das entradas filtradas apagaria opções.
- `sort` é opcional; sem ele, o submenu de ordenação não aparece.
- `groupBy` é opcional (dono, 2026-12-27): `{ label, options, default }`, com `day`, `actor`, `kind` e `none` como lista fechada; `none` é a primeira opção do submenu, com um separador depois dela, e é o padrão da story e do `record-single-legal-1`; `kind` usa os rótulos de `labels.kind`. Sem ele o feed é agrupado por dia e o submenu não aparece. Fora do agrupamento por dia, cada hora mostra o dia.
- `comment.variant` é o padrão do `ActivityFeed`; cada `ActivityComment` aceita a própria prop.
- O tipo do valor e os ids de conector e estado saem do schema, sem conversão (o mesmo `const` genérico de `defineViewSettings`).

### 5.2 As entradas (proposed)

```ts
type ActivityActor =
  | { kind: 'person'; id: string; label: string; imageUrl?: string }
  | { kind: 'system'; id: string; label: string; icon?: string }      // Automação
  | { kind: 'connector'; connector: ConnectorIdOf<S> }                 // rótulo e ícone do schema

interface ActivityEntryBase {
  id: string
  at: string            // instante ISO 8601
}

interface ActivityActionEntry extends ActivityEntryBase {
  kind: 'action'
  actor: ActivityActor
  verb: string
  subject?: string
  preposition?: string
  object?: string
}

interface ActivityCommentEntry extends ActivityEntryBase {
  kind: 'comment'
  actor: Extract<ActivityActor, { kind: 'person' }>
  verb?: string         // "comentou" vem de labels.commented quando ausente
  body: string          // texto simples; conteúdo rico vai por renderBody
  edited?: boolean
}

interface ActivityConnectorEntry extends ActivityEntryBase {
  kind: 'connector'
  connector: ConnectorIdOf<S>
  verb: string
  object?: string
  state: ConnectorStateIdOf<S>
  detail?: string       // a linha truncada, com o texto inteiro no title
  body?: string         // o texto inteiro, como uma publicação, abaixo do estado
}
```

As entradas são dados; nada de `ReactNode` em `core.ts`. O que é de React (leading de input, ações, anexos, corpo rico) entra por props do `ActivityFeed` (5.4).

### 5.3 O valor e as funções puras (proposed)

```ts
interface ActivityValue<S> {
  filters: { kind?: readonly ActivityKind[]; actor?: readonly string[]; connector?: readonly ConnectorIdOf<S>[] }
  groupBy?: ActivityGroupBy   // 'actor' | 'day' | 'kind' | 'none'
  sort?: SortValueOf<S>
}

defaultActivityValue(schema): ActivityValue<S>              // filtros vazios, groupBy e sort do schema
countActiveActivityFilters(value): number                    // soma dos valores marcados, como countActiveRecordGroupFilters
clearActivityFilters(value): ActivityValue<S>                // filtros vazios, mantém groupBy e sort
resolveConnectorState(schema, stateId, locale?): { category: StatusCategory; label: string }
resolveActivityFilters(schema, { people }): ViewSettingsFilter[]   // as opções de cada submenu
groupActivitiesByDay(entries, { locale, timeZone, now }): ActivityDay[]
// ActivityDay = { key: 'YYYY-MM-DD', dayOffset: number, label: string, entries: readonly E[] }
```

- `groupActivitiesByDay` mantém a ordem recebida (não ordena): abre um grupo novo a cada mudança de dia civil no `timeZone`. Com `timeZone` ausente usa o fuso do visitante (`defaultDateTimeZone`). `label` é `formatRelativeDay(dayOffset, locale)` para `-1`, `0` e `1`, e `formatDate(at, 'dayFull')` para os outros dias (proposed: o formato). `now` é obrigatório para tornar o resultado testável.
- Um filtro vazio ou ausente não restringe (a regra do View Settings).

### 5.4 Os componentes

| Parte | Contrato |
| --- | --- |
| `ActivityFeed` (proposed) | `schema`, `entries`, `value`/`defaultValue`/`onValueChange`, `people`, `now`, `locale`, `timeZone`, `icons`, `variant`, `commentVariant`, `count`, `loading`, `brands`, `entryActions?(entry)` com `onEntryAction`, `renderBody?(entry)`, `composer`. Desenha `Activity` > `ActivityHeader` (título, `count`, `ActivityFilter`) > um `ActivityGroup` por dia, pessoa ou tipo (`groupBy`) > um `ActivityItem` por entrada; sem entradas, o texto `labels.empty`. Controlado ou não controlado, com o aviso de desenvolvimento do View Settings. |
| `Activity` | a raiz, uma `section` nomeada pelo título; `variant: 'plain' \| 'card'` (padrão `plain`); `data-slot="activity"`, `data-variant`. |
| `ActivityHeader` | o cabeçalho do `RecordGroup` (`record-group/components/record-group-header.tsx`): título (`h2`), contagem em `Badge` neutro e um slot de ações. |
| `ActivityFilter` | o popover do `RecordGroupFilter`: gatilho ghost `icon-sm`, que vira `sm` com a contagem e o nome `label (n)`; seção de filtros, separador, submenus de agrupamento e de ordenação, separador, `labels.markRead` (com `onMarkRead`, desabilitado sem novas), "Limpar filtros" (mantém o menu aberto, desabilitado com contagem zero). Controlado pelo `ActivityValue`. |
| `ActivityGroup` | um dia: rótulo 12/16 muted e uma `ol` nomeada pelo rótulo; `label` opcional (os widgets usam um grupo sem rótulo). |
| `ActivityItem` | o `li`: grade `24px minmax(0,1fr) auto`, `gap-x-3`, `pb-5` (0 na última), rail `before:` de 1px no centro da trilha, de 36px abaixo do topo até 4px antes do fim, e nenhum na última linha (`not-last:`, em vez de uma prop `last`; proposed). Props `kind`, `icon` (em um `IconFrame` `xs` arredondado) ou `person` (um `Avatar` de 24px), `trailing`, `children`; `data-slot="activity-item"`, `data-kind`. |
| `ActivitySentence` | `actor`, `verb`, `subject`, `preposition`, `object` e `time` (um `ActivityTime` no fim da frase), no formato do `RecordGroupActivity1`. |
| `ActivityTime` | `<time dateTime>` 12/16 muted `tabular-nums`: no mesmo dia, `formatRelativeTime(at, now)`; em outro dia, `formatDate(at, 'time')`; `title` com `formatDate(at, 'dateTimeLong')`. |
| `ActivityComment` | `variant: 'plain' \| 'card'` (padrão `plain`). `plain`: cabeçalho na linha e o corpo numa superfície própria com borda, 4px abaixo. `card`: `Card` do COSS nas colunas de conteúdo e trailing, cabeçalho de 40px com autor, hora e ações, corpo com `p-3`; o avatar fica fora, na trilha de 24px, 4px abaixo, e o rail começa 4px depois. |
| `ActivityConnectorStatus` | `state` resolvido pelo schema: `RecordStatusBadge` com `color = statusTextColor(category)` e o rótulo; ao lado, `detail` em uma linha truncada, com o texto inteiro no `title`. |
| `ActivityComposer` | uma linha `24px minmax(0,1fr)` com o avatar de quem escreve e os filhos (campo e ações); borda superior e `pt-3`; não tem `form` nem envio próprio (proposed: o consumidor passa o `form` como raiz por `render`). |

Leading das linhas: pessoa, um `Avatar` `sm` (24px) com a foto ou as iniciais; sistema e conector, um `IconFrame` `xs` `rounded` (24px) com ícone de 16px; sem input; no composer, um `Avatar` de 24px. O trailing é `self-start`, 32px de altura, `gap-1`.

## 6. Invariantes

- O pattern não filtra, não ordena e não busca: `groupActivitiesByDay` só agrupa na ordem recebida.
- Todo tom vem de `statusAppearance` via a categoria do estado; `bun run vocabulary:check` não ganha exceção.
- Toda data passa por `@tc96/core/helpers/date`; `bun run dates:check` não ganha exceção.
- A variante do comentário é independente da do feed; em `card`, as ações da linha vão para o cabeçalho do card e o trailing da linha fica vazio.
- Uma entrada `connector` sempre desenha `ActivityConnectorStatus`; uma `action` nunca.
- `ActivityTime` sem `now` usa `new Date()` no render (proposed); as stories e os testes passam `now`.

## 7. Decisões de fronteira

- Camada: pattern (junta várias primitivas, é importado com API, serve mais de um caso), conforme `docs/architecture/layer-decision-map.md`.
- Imports por caminho em `view-settings` e `record-group`, como o `record-group` já faz com o `view-settings`; o registry item `activity` envia esses arquivos.
- `widgets/crm` passa a importar `activity/` por caminho; o registry item `widgets` ganha a dependência. `ActivityFeedWidget` e `ContactWidget` trocam `activities: readonly Activity[]` por `entries: readonly ActivityEntry[]` mais `now`, `locale` e `timeZone`, e desenham `Activity` > `ActivityGroup` sem rótulo dentro do `ExpandableList` (proposed). É uma quebra de API (o tipo `Activity` e `ActivityTimeline` saem do barrel), marcada com `!` no commit.
- `ActivityFilter` não reaproveita o componente `RecordGroupFilter` porque o valor dele é outro (o `ActivityValue` tem `sort` junto) e o `record-group` não é dependência natural de um feed (proposed).

## 8. Alternativas

- Entradas com `ReactNode` (`title`, `description`), como o `ActivityTimeline`: rejeitada, porque o schema e as funções puras deixariam de ser só dados e o filtro por tipo e conector não teria o que ler.
- Abas por tipo no cabeçalho: rejeitada pelo dono; o filtro vive no popover.
- `Badge` com variantes `success`/`warning`/`error`/`info` escolhidas no pattern: rejeitada, porque seria um tom declarado fora do vocabulário.
- Uma categoria `info` nova no vocabulário para "Recebido": ver a lacuna 1.

## 9. Transversais

- Acessibilidade: `section` nomeada pelo `h2`; cada dia é uma `ol` com `aria-label` do rótulo; avatar e `IconFrame` com `aria-hidden` (o nome está na frase); botões de ícone com `aria-label`; `time` com `dateTime` e `title`. Axe com `test: 'error'` em todas as stories, claro e escuro.
- Contraste: medir no `Twincan` o badge de cada categoria sobre o fundo e sobre o painel `card` (`bg-muted/72`), com atenção ao `warning` (a mistura de 90% do `RecordStatusBadge`), o texto muted da frase e da hora sobre o painel, e registrar em `docs/accessibility.md`.
- Override: o `Card` do painel `card` com `bg-muted/72` entra em `scripts/override-exceptions.json`, como a entrada do record group.
- Docs: um `activity.stories.tsx` com a página `Doc` gerada, JSDoc nas partes e props públicas, `composition.graph.json` com a story de referência autocontida, `AGENTS.md` do pattern no formato de `properties/AGENTS.md`.
- Testes: `bun test` para `lib/activity-schema.ts`; `play` no Storybook para o popover, a contagem, "Limpar filtros", as variantes e a geometria (trilha de 24px, trailing alinhado à primeira linha, rail). Escopo `activity` em `scripts/scopes.json`.

## 10. UX

O desenho segue os artboards do canvas: `Main` (feed `plain` com dois dias, comentário com anexo, Gmail enviado, desfazer, checkbox, Google Agenda com falha e "Tentar de novo", automação, WhatsApp agendado com "Cancelar", composer), `Shell` (as duas variantes lado a lado), `Filter` (popover fechado e aberto com Tipo marcado), `Comment` (comentário `plain` e `card`, inclusive dentro do feed `card`) e `Variants` (os três tipos, os leadings, os trailings e os seis estados).

## 11. Lacunas (fechadas em 2026-12-06 com as propostas)

1. [GAP: o vocabulário não tem categoria de tom `info`. O canvas pinta "Recebido" de azul. Proposta: `received` aponta para `done` (verde-azulado) e nenhum código muda no vocabulário; a alternativa é criar a categoria `info` (ou um estado de domínio `received` em uma categoria nova) em `packages/ui/src/lib/vocabulary.ts`, o que afeta todo menu de status — decides: dono]
2. [GAP: idioma dos rótulos padrão. Proposta: o schema exige `labels.title`, `labels.filter` e `labels.empty` e não há texto padrão no pattern (regra do `RecordGroupFilter`); só os rótulos de estado caem no vocabulário — decides: dono]
3. [GAP: nome do componente composto: `ActivityFeed` (proposta) convive com o widget `ActivityFeedWidget`; a alternativa é `ActivityView` — decides: dono]
4. [GAP: ícones dos conectores. Proposta: `activityIcons` em `@tc96/primitives/lib/vocabulary` com nomes genéricos (`email`, `calendar`, `whatsapp`, `webhook`, `automation`, `comment`) sobre ícones do Phosphor; logos de marca, se o consumidor quiser, vão pela prop `icons` — decides: dono]

## 12. Conversa (dono, 2026-12-27)

O dono escolheu a versão A de três propostas para o rodapé do single, com o filtro no cabeçalho e a contagem ao lado do título.

- `seenAt` conta o que outras pessoas e conectores fizeram depois da última visita, sem separar essas entradas em um grupo (dono, 2026-12-27); `viewerId` tira da conta o que quem lê fez. A contagem é um `Badge` neutro (`secondary`) ao lado do título, e marcar todas como lidas fica no menu do cabeçalho. Cada entrada nova tem `labels.markEntryRead` no menu `…`, com `onMarkEntryRead` e `readIds` (dono, 2026-12-27).
- `foldUpdates` junta duas ou mais atualizações seguidas em uma linha que abre no lugar. Comentário e ação de conector que falhou nunca entram nela.
- `renderReply` desenha o campo da resposta dentro da conversa do comentário, e `pending` troca a hora por `labels.sending`.
- Tudo é opcional: sem essas props e rótulos o feed é o de antes. O pattern continua sem filtrar, ordenar ou buscar.
