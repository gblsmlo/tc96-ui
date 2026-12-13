# Design: Status padronizado das views da coleção (`collection-view-status`)

- **Status:** Draft (o texto espera a revisão do dono)
- **Date:** 2026-12-06
- **Origin:** pedido do dono em 2026-12-06: a API de status dos seis layouts fica igual (`<ListView loading={loading} />`, `<DataGrid loading={loading} />`), e cada layout monta por dentro o que aparece.
- **Convenção:** o que o dono decidiu está escrito sem marca. O que o texto propõe leva `(proposed)`. O que ninguém decidiu é uma lacuna `[GAP: ... — decides: ...]`. Os nomes de código ficam em inglês.
- **Decisões do dono em 2026-12-06:**
  - nada de Zustand;
  - o `CollectionProvider` continua guardando só as preferências (layout e agrupamento), e o loading não entra nele;
  - as props de status não levam JSDoc inline;
  - os textos padrão de carregamento e de vazio vêm do vocabulário (`viewStatusLabels`), para o consumidor editá-los num lugar só;
  - no Calendar, o vazio é a grade sem nenhum compromisso. Ele não ganha `emptyMessage`;
  - no Kanban, o vazio é a coluna sem nenhum card, como já é hoje, com o texto de `emptyGroupLabel` dentro da coluna. Ele não ganha `emptyMessage`.

## 1. Resumo

Os seis layouts (`CalendarView`, `DataGrid`, `DataTable`, `GalleryView`, `KanbanView`, `ListView`) passam a estender os mesmos tipos de status, declarados uma vez em `packages/ui/src/patterns/collection/types/view-status.ts`.

- **O consumidor escreve as mesmas props em qualquer layout:** `loading`, `loadingCount`, `loadingLabel`, `loadingAnatomy` e `emptyMessage`, além de `loadingMore` e `onEndReached` onde houver rolagem infinita.
- **Cada layout decide por dentro:**
  - como o esqueleto aparece;
  - o que fica desligado enquanto carrega;
  - os próprios valores padrão.

## 2. Objetivos e não objetivos

### Objetivos

- Um nome, um tipo e um sentido para cada prop de status nos seis layouts.
- `emptyMessage` aceita `ReactNode` em todo layout que mostra um estado vazio.
- O `CollectionLayoutOutlet` repassa `loading` e `emptyMessage` ao layout ativo, e o valor do bloco do layout vence.
- A forma do esqueleto (`loadingAnatomy`) continua com o tipo de cada layout, pelo genérico do tipo comum.

### Não objetivos

- **Um provider ou uma store para o status.** O status é estado do servidor e chega por props. Fica a revisar quando duas partes fora do outlet precisarem do mesmo loading, por exemplo a paginação e o corpo do frame.
- **Uma prop `status: 'loading' | 'empty' | 'ready'` no lugar dos booleanos** (proposed). Ela quebraria a API pública dos seis layouts, e o vazio já se deduz dos registros.
- **O estado de erro** (proposed). Ele fica acima da coleção, num `Alert` com ação de tentar de novo.
- **Unificar os valores padrão.** `loadingCount` e `loadingLabel` dependem da forma de cada layout.

## 3. O que já existe

| Layout | `loading`, `loadingCount`, `loadingLabel` | `loadingAnatomy` | `emptyMessage` | `loadingMore`, `onEndReached` |
| --- | --- | --- | --- | --- |
| `DataGrid` | sim | `DataGridRowSkeletonAnatomy` | `string` | sim |
| `DataTable` | sim | `DataTableRowSkeletonAnatomy` | `string` | sim |
| `ListView` | sim | `ListRowSkeletonAnatomy` | `ReactNode` | não |
| `GalleryView` | sim | `GalleryRowSkeletonAnatomy` | `ReactNode` | não |
| `KanbanView` | sim | `KanbanCardSkeletonAnatomy` | não (só `emptyGroupLabel`) | não |
| `CalendarView` | sim | não | não | não |

Hoje cada layout declara a própria cópia dessas props, com JSDoc próprio e com pequenas diferenças de tipo.

## 4. O que é fornecido

### 4.1 Tipos comuns

Ficam em `collection/types/view-status.ts` e são reexportados por `collection/types/index.ts`.

```ts
export interface CollectionViewLoadingProps {
  loading?: boolean
  loadingCount?: number
  loadingLabel?: string
}

export interface CollectionViewSkeletonProps<TAnatomy> {
  loadingAnatomy?: TAnatomy
}

export interface CollectionViewEmptyProps {
  emptyMessage?: ReactNode
}

export interface CollectionViewStatusProps<TAnatomy>
  extends CollectionViewLoadingProps,
    CollectionViewSkeletonProps<TAnatomy>,
    CollectionViewEmptyProps {}

export interface CollectionViewEndReachedProps {
  loadingMore?: boolean
  loadingMoreRowCount?: number
  onEndReached?: () => void
  endReachedThreshold?: number
}
```

O tipo está partido em pedaços (proposed) para que um layout estenda só o que de fato desenha. Assim, nenhum layout aceita uma prop que ignora.

### 4.2 Quem estende o quê

| Layout | Estende |
| --- | --- |
| `DataGrid` | `CollectionViewStatusProps<DataGridRowSkeletonAnatomy>`, `CollectionViewEndReachedProps` |
| `DataTable` | `CollectionViewStatusProps<DataTableRowSkeletonAnatomy>`, `CollectionViewEndReachedProps` |
| `ListView` | `CollectionViewStatusProps<ListRowSkeletonAnatomy>` |
| `GalleryView` | `CollectionViewStatusProps<GalleryRowSkeletonAnatomy>` |
| `KanbanView` | `CollectionViewLoadingProps`, `CollectionViewSkeletonProps<KanbanCardSkeletonAnatomy>` |
| `CalendarView` | `CollectionViewLoadingProps` |

### 4.3 Outlet

`CollectionLayoutOutletProps` estende `Pick<CollectionViewStatusProps<never>, 'loading' | 'emptyMessage'>`.

- **O outlet repassa os dois como valor padrão:** `bloco.loading ?? loading` e `bloco.emptyMessage ?? emptyMessage`.
- **`emptyMessage` só chega aos layouts que estendem `CollectionViewEmptyProps`.**
- **`loadingCount`, `loadingLabel` e `loadingAnatomy` não entram no outlet** (proposed), porque o sentido e o tipo mudam por layout. Eles ficam no bloco de cada layout.

## 5. Invariantes

- O nome de uma prop de status é igual nos seis layouts. Um layout novo estende os tipos de §4.1 e não redeclara as props.
- Enquanto `loading` está ligado, o layout mostra esqueletos no lugar dos registros e marca `aria-busy`. Também desliga arrastar, reordenar, selecionar horário e `onEndReached`, como já descrevem os `AGENTS.md` de cada layout.
- O vazio aparece só sem registros e sem `loading`.
- `loadingMore` aparece só com registros e sem `loading`.
- Um valor no bloco do layout vence o valor do outlet, inclusive `false`.

## 6. Valores padrão (ficam por layout)

Os textos vêm de `viewStatusLabels` em `@tc96/primitives/lib/vocabulary` (`packages/ui/src/lib/vocabulary.ts`), com as versões `pt-BR` e `en` em `ptBRVocabularyLabels.viewStatus` e `enVocabularyLabels.viewStatus`. O consumidor muda um texto editando a sua cópia do vocabulário, ou passa outro valor pela prop.

| Layout | `loadingCount` | `loadingLabel` | `emptyMessage` | Vazio de grupo ou coluna |
| --- | --- | --- | --- | --- |
| `DataGrid` | 5 | `loadingRow` (`Carregando linha`) | `empty` (`Nenhum registro para exibir.`) | não se aplica |
| `DataTable` | 5 | `loadingRow` | `empty` | não se aplica |
| `ListView` | por grupo, o do layout | `loadingItem` (`Carregando registro`) | `empty` | `emptyGroup` (`Nenhum item neste grupo.`) |
| `GalleryView` | 4, ou `pageSize` | `loadingItem` | `empty` | não se aplica |
| `KanbanView` | 1 por coluna | `loadingCard` (`Carregando card`) | a coluna sem cards | `emptyColumn` (`Nenhum item nesta coluna.`) |
| `CalendarView` | 3 | `loadingAppointment` (`Carregando compromisso`) | a grade sem compromissos | não se aplica |

Mudam três textos padrão que estavam em inglês:
- `Loading item` passa para `Carregando registro`, na List e na Gallery.
- `No items to show.` passa para `Nenhum registro para exibir.`, na List e na Gallery.
- `No items in this group.` passa para `Nenhum item neste grupo.`, na List.

Sem JSDoc nas props, a página de documentação gerada deixa de mostrar a descrição e o valor padrão dessas props. Esta tabela e o vocabulário passam a ser a fonte desses valores.

## 7. Plano

1. **Tipos comuns e extensão** (esta entrega): criar `view-status.ts`. Os seis layouts estendem os tipos e removem as declarações próprias. `emptyMessage` de `DataGrid` e `DataTable` passa para `ReactNode`. O outlet ganha `emptyMessage`. Os textos padrão passam a vir de `viewStatusLabels`. A base da API pública é regenerada.
2. **`KanbanView`:** nada a fazer. O vazio é a coluna sem cards, com `emptyGroupLabel`, que já tem o padrão `viewStatusLabels.emptyColumn` (decidido pelo dono em 2026-12-06).
3. **`CalendarView` com `loadingAnatomy`** (proposed). O vazio do calendário é a grade sem compromissos, então ele não estende `CollectionViewEmptyProps` (decidido pelo dono em 2026-12-06).
4. **`ListView` e `GalleryView` com `loadingMore` e `onEndReached`** (proposed), pelo `useEndReached` de `collection/shared/hooks`.

## 8. Verificação

- `bunx biome check` nos arquivos tocados, `bun run typecheck` e `bun run storybook:typecheck`.
- `bun run boundaries:check`, `bun run public-api:check` (depois do `--record`) e `bun run docs:check`.
- `bun run test:scope collection --deps`, que roda os testes de interação dos seis layouts que o outlet monta.
