# Design: Propriedades do registro a partir de um schema (`record-properties-schema`)

- **Status:** Draft
- **Date:** 2026-12-06
- **Origin:** pedido do dono em 2026-12-06: transformar as propriedades do registro em schema first, como a view settings (`.specs/view-settings-schema/design.md`). Proposta aprovada na conversa do mesmo dia: contrato no pattern `properties`, seis tipos nesta versão (`select`, `person`, `people`, `tags`, `date`, `text`).
- **Convenção:** o que o dono decidiu está escrito sem marca; o que o texto propõe leva `(proposed)`.

## 1. Resumo

Os blocks `RecordProperties1`, `RecordProperties2` e `RecordProperties3` deixam de receber um catálogo de rótulos e ícones mais uma função `render` por linha. Passam a receber um schema (só dados, escrito com `defineRecordProperties`), um valor e `onValueChange(next, { id })`. O pattern `properties` desenha o display de cada propriedade a partir do `kind`. Dados do servidor (pessoas, tags, tipos) entram pela prop `options`, por id.

## 2. Estado atual

- `blocks/application/record-properties/record-properties-{1,2,3}/`: três blocks com o mesmo laço; o catálogo guarda o componente do ícone (`catalog.ts`), e cada item traz `render` e `pending` (`types.ts`).
- O consumidor monta cada display, as opções e o estado (`apps/storybook/src/blocks/application/record-properties/fixtures/task-properties.tsx`).
- Consumidores no repo: as três stories e `Blocks/Application/Single Shell` (`layout/fixtures/single-page.tsx`).
- A API dos blocks está publicada no registry: a mudança quebra consumidores (`feat(blocks)!`).

## 3. Objetivos e não objetivos

Objetivos:

- Um consumidor monta as propriedades de um registro com um `schema-ui.ts` e um valor, sem desenhar displays.
- O schema é só dados: `JSON.parse(JSON.stringify(schema))` dá um schema equivalente.
- O tipo do valor sai do schema.

Não objetivos:

- Schema vindo do servidor; condições entre propriedades; versão e migração de valor salvo (o valor é o próprio registro, que vem do servidor, não uma preferência guardada).
- Os outros displays (email, phone, schedule, reference, attachments, flag, date range): ficam para uma próxima versão; até lá, a prop `render` do block desenha qualquer valor.

## 4. O que fornece

### 4.1 Schema (pattern `properties`, `lib/record-properties-schema.ts`, sem React)

```ts
interface RecordPropertySchemaOption<V extends string = string> {
  readonly value: V
  readonly label: string
  readonly icon?: string                         // nome em propertyIcons
  readonly appearance?: { readonly kind: 'status' | 'priority'; readonly value: string }
  readonly imageUrl?: string                     // person, people
  readonly fallback?: string                     // person, people
  readonly supportingLabel?: string              // person, people
}

type RecordProperty =
  | { kind: 'select'; options?; allowEmpty?: boolean }
  | { kind: 'person'; options?; display?: 'avatar' | 'full' }
  | { kind: 'people'; options?; display?: 'chips' | 'stack' }
  | { kind: 'tags'; options?; display?: 'chips' | 'count' }
  | { kind: 'date'; allowClear?: boolean }
  | { kind: 'text'; copyable?: boolean }
// todos com id, label, icon?, placeholder?, readOnly?

interface RecordPropertiesDefinition {
  readonly properties: readonly RecordProperty[]
}
```

- Tipo do valor: `select` e `person` → valor de opção ou `null`; `people` e `tags` → lista de valores; `date` e `text` → `string | null`. Sem `options` no schema, o valor é `string`.
- `defineRecordProperties(schema)` lança em id vazio ou repetido e em opção repetida dentro de uma propriedade; `defaultRecordPropertiesValue(schema)` devolve `null` ou lista vazia por propriedade.

### 4.2 `RecordPropertyValue` (pattern `properties`, `composition/record-property-value/`)

Desenha o display de uma propriedade do schema: `SelectProperty`, `PersonProperty`, `PeopleProperty`, `TagsProperty`, `DateProperty` ou `TextProperty`, com `ariaLabel` igual ao rótulo. Recebe `property`, `value`, `onValueChange`, `options` (as do servidor, que vencem as do schema), `variant`, `readOnly`, `locale`, `timeZone` e `labels` por tipo de display. Os nomes de ícone e as aparências se resolvem pelo vocabulário (`propertyIcons`, `statusAppearance`, `priorityAppearance`); um nome sem resolução renderiza sem ícone. `text` confirma por `onCommit`.

### 4.3 Blocks

```tsx
<RecordProperties1
  schema={taskSchema}
  value={task}
  onValueChange={(next, { id }) => save(id, next[id])}
  options={{ owner: people, tags }}
  loading={task === null}
/>
```

- Props: `schema` (padrão: o schema de tarefa do grupo, exportado como `defaultRecordPropertiesSchema`), `value` (sem ele, os padrões), `onValueChange`, `options`, `loading` (`boolean` ou por id: esqueleto no lugar do valor), `visible` (ids e ordem das linhas), `render` (por id, substitui o display), `readOnly`, `locale`, `timeZone`, `displayLabels`, `labels`, `ariaLabel`, `className`.
- Sai: `catalog`, `create*Catalog`, `items`, `pending` e `render` por item.
- A lógica comum fica em `blocks/application/record-properties/shared/`; cada block fica com o que o distingue:
  - 1: o rótulo leva o ícone da propriedade; valores `plain`;
  - 2: rótulos sem ícone; valores `plain` com os próprios ícones;
  - 3: valores em badge; o rótulo leva o ícone só quando o valor não tem ícone próprio (`select` com opções sem ícone, `tags`, `people`, `text`).

## 5. Invariantes

- O schema não tem função nem componente.
- Uma propriedade sem opções no schema e sem opções nas props renderiza o display vazio, sem lançar.
- `onValueChange` recebe o valor inteiro com só a propriedade alterada trocada, e `details.id`.
- Sem `onValueChange`, ou com `readOnly` (do block ou da propriedade), os displays são somente leitura.
- `loading` verdadeiro, ou verdadeiro no id, troca o valor por um esqueleto nomeado por `labels.loadingValue(label)`.

## 6. Plano

1. Contrato puro e `bun test`.
2. `RecordPropertyValue` no pattern, com story.
3. Blocks, `shared/` do grupo e o schema de tarefa padrão.
4. Stories dos blocks e `Single Shell`.
5. `AGENTS.md`, `composition.graph.json`, `public-api-exports.json`.
