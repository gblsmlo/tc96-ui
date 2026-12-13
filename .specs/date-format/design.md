# Design: Formato de datas (`date-format`)

- **Status:** Accepted (dono, na conversa de 2026-11-29; os itens `(proposed)` valem como decididos; emendada no mesmo dia, quando o dono manteve os textos, o idioma e a moeda em português)
- **Date:** 2026-11-29
- **Origin:** pedido do dono em 2026-11-29: centralizar a exibição e o formato de datas nos displays, com um vocabulário de formatos.
- **Convenção:** o que o dono decidiu está escrito sem marca. O que o texto propõe leva `(proposed)`. O que ninguém decidiu é uma lacuna `[GAP: ... — decides: ...]`. Os nomes de código ficam em inglês.
- **Decisões do dono em 2026-11-29:**
  - a verificação é um script próprio de datas, separado do `vocabulary:check`;
  - as fixtures e stories do Storybook entram na fase 6;
  - o fuso padrão é o de quem está vendo, e o consumidor tem uma API para definir outro;
  - os textos, o vocabulário, o idioma padrão (`pt-BR`) e a moeda padrão (`BRL`) ficam como estavam; o pacote mantém a API para `pt-BR` e `en` (`locale` por prop e os dois dicionários do vocabulário). Isso substitui as decisões anteriores do mesmo dia de usar inglês e dólar como padrão e de traduzir os textos da ui, que foram feitas e depois revertidas.

## 1. Resumo

`packages/ui/src/helpers/date.ts` (`@tc96/core/helpers/date`) passa a ser a fonte única de como uma data aparece: uma lista fechada de formatos nomeados (`dateFormats`), uma função `formatDate(valor, formato, opções)` e as variantes de intervalo e de tempo relativo. Patterns, blocks e stories escolhem um formato pelo nome e nunca montam um `Intl.DateTimeFormat` nem um `Intl.RelativeTimeFormat`. `bun run dates:check` impede que um formatador volte a ser criado fora de `helpers/`.

O arquivo fica em `helpers/` porque não tem React, como `format.ts` para valores monetários (proposed).

## 2. Estado atual

- `helpers/date.ts:7` já tem seis formatos nomeados (`short`, `numeric`, `medium`, `long`, `dateTime`, `weekdayAndDay`) com cache de formatador, e `formatRelativeDay` para dias. Eles são usados em 20 arquivos de `packages/ui/src` e 8 de `apps/storybook/src`.
- 21 arquivos montam o próprio formatador: 6 patterns e 15 blocks (mapa na seção 8).
- `pt-BR` está fixo no código em `patterns/rich-text-editor/extra-blocks.tsx:172`, `blocks/application/rich-text-editor/rich-text-editor-4/comments.tsx:114` e `blocks/application/rich-text-editor/shared/suggestion-review-list.tsx:34`.
- `patterns/collection/shared/lib/format-value.ts:14` formata sem idioma, então a data sai no idioma do navegador.
- Os padrões de `locale` estão divididos: 21 componentes usam `en-US`; `pt-BR` é o padrão de `calendar-view`, de 21 blocks e de 6 constantes compartilhadas de blocks (`dashboard`, `data/shared/collection`, `data/shared/properties`, `table`, `grid`, `finance-3`).
- A moeda padrão é `BRL` em 24 lugares de `blocks/`, enquanto `helpers/format.ts:26` já tem `defaultAmountCurrency = 'USD'`.
- O fuso padrão é `UTC` em `date-property.tsx:87` e `:170`, `checklist.tsx:37` e `record-group-details-1.tsx:173`; nos outros componentes, sem `timeZone`, vale o fuso do ambiente.
- O tempo relativo com minutos e horas é montado à mão em `blocks/application/record-group/activity/record-group-activity-2/record-group-activity-2.tsx:50`.
- O carimbo de hora do record preview é o mesmo arquivo em `patterns/records/preview/hooks/` e em `blocks/application/record-preview/shared/`.
- A hora com `hour: '2-digit'` sai como `02:30 PM` em `en-US`.
- Uma data sem hora (`2026-06-19`) é lida como meia-noite local (`parseDateValue`), em UTC (`legal-6-fields.tsx:52`, `agenda-1-calendar.ts`) ou como meio-dia UTC (`serializeIsoDay`), conforme o arquivo.

## 3. Objetivos e não objetivos

### Objetivos

- Uma mesma situação (célula compacta, botão do date picker, tooltip, título de mês) mostra a data no mesmo formato em toda a codebase.
- Nenhum pattern ou block monta um formatador de data próprio nem escreve o idioma dentro do formatador; o idioma chega por `locale` e, sem ele, vale `defaultDateLocale` (`pt-BR`); um instante sem `timeZone` aparece no fuso de quem está vendo.
- Um dia sem hora nunca muda de data por causa do fuso.
- `bun run dates:check` falha em um formatador de data criado fora de `helpers/`.

### Não objetivos

- Tradução dos textos da ui e troca do idioma ou da moeda padrão dos patterns e blocks: ficam como estão (decisão do dono, 2026-11-29).
- Tons calculados a partir de uma data (vencido, vence hoje): continuam onde estão (fora do vocabulário, como já diz `ui-vocabulary`).
- Formato escolhido pelo usuário final em tempo de execução, ou um provider de React com idioma e fuso: idioma e fuso continuam chegando por prop (proposed).
- O formato de números além do padrão de idioma e moeda (`helpers/format.ts` não muda).
- Calendário do date picker (`@daypicker/react`): os nomes de mês e dia da grade são do componente.

## 4. O que fornece

```ts
export const defaultDateLocale = 'pt-BR'
export const defaultDateTimeZone: string | undefined = undefined

export const dateFormats = { /* seção 5 */ } satisfies Record<string, Intl.DateTimeFormatOptions>
export type DateFormat = keyof typeof dateFormats

export interface DateFormatOptions {
  hourCycle?: 'h11' | 'h12' | 'h23' | 'h24'
  locale?: string
  timeZone?: string
}

export function formatDate(value: Date | CalendarDate, format: DateFormat, options?: DateFormatOptions): string
export function formatDateRange(from: Date | CalendarDate, to: Date | CalendarDate, format: DateFormat, options?: DateFormatOptions): string
export function formatRelativeDay(dayOffset: number, locale?: string): string
export function formatRelativeTime(value: Date, now: Date, locale?: string): string
```

- `formatDate` guarda um formatador por formato, idioma, fuso e ciclo de hora, como `getDateFormatter` já faz.
- `formatDateRange` usa `Intl.DateTimeFormat.formatRange`, que junta as partes iguais: `Jun 19 – 24` e `19 – 24 de jun.` (proposed).
- `formatRelativeTime` segue os limites de hoje do `record-group-activity-2`: menos de um minuto, menos de uma hora, menos de um dia, dias. Abaixo de um minuto usa `format(0, 'second')`, que já dá `now` e `agora`, então o rótulo `justNow` sai da API do block (proposed).
- Saem da API pública `formatShortDate`, `formatNumericDate`, `formatMediumDate`, `formatLongDate`, `formatDateTime`, `formatWeekdayAndDay` (`helpers/date.ts`) e `formatTimeOfDay` (`helpers/time.ts`); `splitTimeOfDay` fica, porque o relógio desenha as partes com pesos diferentes (proposed). É uma mudança que quebra a API (`feat(ui)!`), e `docs/architecture/public-api-exports.json` é regenerado.

## 5. Formatos

### 5.1 Regra dos nomes (proposed)

O nome diz o que aparece, e o sufixo diz o tamanho.

| Parte do nome | Mostra |
| --- | --- |
| `day` | dia e mês |
| `date` | dia, mês e ano |
| `month` | mês e ano |
| `weekday` | dia da semana |
| `time` | hora e minuto |

| Sufixo | Tamanho |
| --- | --- |
| nenhum | mês abreviado (`Jun`) |
| `Numeric` | só números (`06/19`) |
| `Long` | mês por extenso (`June`) |
| `Full` | mês e dia da semana por extenso (`Friday, June 19`) |

As partes se juntam na ordem em que aparecem: `weekdayDay` é dia da semana com dia e mês, `dayTime` é dia e mês com hora, `dateTimeNumeric` é a data em números com hora. Fogem da regra só `monthName` (o mês sozinho) e `timeZoneOffset` (o fuso).

### 5.2 Lista

Exemplos para 19/06/2026 às 14:30 em `America/Sao_Paulo`, gerados com `bun` em 2026-11-29. A lista e o que cada formato substitui são (proposed).

| Formato | en-US | pt-BR | Situação | Substitui |
| --- | --- | --- | --- | --- |
| `day` | Jun 19 | 19 de jun. | chip de propriedade, célula compacta, schedule | `formatShortDate` |
| `dayNumeric` | 06/19 | 19/06 | eixo e linhas do dashboard | — |
| `dayFull` | Friday, June 19 | sexta-feira, 19 de junho | grupo de dia numa lista (agenda) | `formatWeekdayAndDay` (`Friday 19`), que só uma story usa |
| `date` | Jun 19, 2026 | 19 de jun. de 2026 | botão do date picker, intervalo da navbar, bloco de data do editor, célula de tabela | `formatMediumDate` |
| `dateNumeric` | 06/19/2026 | 19/06/2026 | colunas que precisam alinhar (legal, finance, dashboard) | `formatNumericDate` |
| `dateLong` | June 19, 2026 | 19 de junho de 2026 | texto corrido | `formatLongDate` |
| `dateFull` | Friday, June 19, 2026 | sexta-feira, 19 de junho de 2026 | cabeçalho do calendário, rótulo acessível de um dia | — |
| `month` | Jun 2026 | jun. de 2026 | rótulo de mês do dashboard | — |
| `monthLong` | June 2026 | junho de 2026 | título de mês do calendário e da agenda | — |
| `monthName` | Jun | jun. | selo de mês sobre o número do dia (agenda) | — |
| `weekday` | Fri | sex. | colunas do calendário, atalhos do schedule | — |
| `weekdayDay` | Fri, Jun 19 | sex., 19 de jun. | atalhos do schedule, item da agenda | — |
| `time` | 2:30 PM | 14:30 | comentários, tarefas, relógio da agenda, legal, próximo evento | `formatTimeOfDay` |
| `dayTime` | Jun 19 at 2:30 PM | 19 de jun., 14:30 | propriedades de dados, item da agenda | — |
| `dateTimeNumeric` | 06/19/2026, 2:30 PM | 19/06/2026, 14:30 | registro (legal, sugestões do editor, record preview) | — |
| `dateTimeLong` | June 19, 2026 at 2:30 PM | 19 de junho de 2026 às 14:30 | tooltip sobre uma data curta ou relativa | `formatDateTime` |
| `timeZoneOffset` | GMT-3 | GMT-3 | fuso do calendário; `formatDate` devolve só a parte do fuso | — |

`time` usa `hour: 'numeric'`, e não `'2-digit'`, para não escrever `02:30 PM`.

### 5.3 Relativos

| Função | en-US | pt-BR |
| --- | --- | --- |
| `formatRelativeDay` | Yesterday, Today, Tomorrow, In 3 days | Ontem, Hoje, Amanhã, Em 3 dias |
| `formatRelativeTime` | now, 5 minutes ago, 2 hours ago, 3 days ago | agora, há 5 minutos, há 2 horas, há 3 dias |

## 6. Dia e momento

- Um **dia** é uma data sem hora: `CalendarDate` (`helpers/calendar-date.ts`) ou a string `2026-06-19`. `formatDate` formata um dia em UTC a partir de `Date.UTC(ano, mês, dia)`, então o fuso nunca o move para o dia anterior (proposed).
- Um **momento** é um instante com hora (`Date` ou ISO com hora). Aparece no fuso descrito na seção 7.
- Quem lê uma string de propriedade decide se ela é dia ou momento com `parseIsoDate` e `parseDateValue`, e o teste com expressão regular de `legal-6-fields.tsx:52` sai (proposed).

## 7. Fuso

- Sem `timeZone`, um momento aparece no fuso de quem está vendo.
- O consumidor define outro fuso de dois jeitos (proposed):
  - por componente, com a prop `timeZone`, que todo componente que mostra um momento já recebe ou passa a receber;
  - para todo o app, editando `defaultDateTimeZone` na sua cópia de `helpers/date.ts`, que `formatDate` usa quando a prop falta. É o mesmo modelo do vocabulário: o consumidor edita a cópia.
- Os quatro lugares com `timeZone = 'UTC'` (seção 2) passam a usar `defaultDateTimeZone`. Muda o que se vê: uma data com hora em `DateProperty`, no checklist e em `record-group-details-1` passa a sair no fuso de quem está vendo.
- Um consumidor que renderiza no servidor passa `timeZone`, porque o fuso do servidor e o do navegador podem ser diferentes e a hora mudaria entre os dois (proposed).
- Os testes e os `play` que conferem uma hora passam `timeZone` explícito, para não depender do fuso da máquina (proposed).

## 8. Como patterns e blocks usam

Cada linha diz o formato que substitui o formatador local. Uma mudança visível está marcada.

### 8.1 Patterns (fase 3)

| Arquivo | Formatos |
| --- | --- |
| `calendar/composition/calendar-view/calendar-view.tsx:352` | `weekday`, `dateFull`, `monthLong`, `timeZoneOffset` |
| `collection/shared/lib/format-value.ts:14` | `date`; a coluna passa a receber `locale` e, sem ele, usa `defaultDateLocale` (muda: deixa de seguir o idioma do navegador) |
| `records/preview/hooks/use-record-preview-timestamp.ts:6` | `dateTimeNumeric` (muda: ganha o ano) |
| `properties/display/schedule/schedule-value.ts:88` | `day` |
| `properties/display/schedule/schedule-presets.ts:35` | `weekday`, `weekdayDay` |
| `properties/display/date-range/date-range-format.ts` | `formatDateRange` com `day` (muda: `Jun 19 – 24` em vez de `Jun 19 – Jun 24`) |
| `rich-text-editor/extra-blocks.tsx:172` | `date`, em `defaultDateLocale`, porque o editor não recebe `locale` |

### 8.2 Blocks (fase 4)

| Arquivo | Formatos |
| --- | --- |
| `application/navbar/navbar-7/navbar-7-date-range.tsx:22` | `formatDateRange` com `date` |
| `application/dashboard/shared/format-date.ts` | `dayNumeric`, `dateNumeric`, `weekday`, `time`, `month`; o arquivo sai |
| `application/rich-text-editor/shared/suggestion-review-list.tsx:34` | `dateTimeNumeric`, com o `locale` do block |
| `application/rich-text-editor/rich-text-editor-4/comments.tsx:114` | `time`, com o `locale` do block |
| `application/record-group/activity/record-group-activity-2/record-group-activity-2.tsx:50` | `formatRelativeTime`; o rótulo `justNow` sai |
| `application/record-preview/shared/use-record-preview-timestamp.ts` | `dateTimeNumeric`; a cópia fica, porque o mapa de exports do pacote não resolve um `.ts` em `patterns/` (`patterns/records/preview/AGENTS.md`) |
| `data/tasks/shared/tasks-fields.tsx:262` | `time` |
| `data/shared/properties/data-properties.tsx:119` | `dayTime` |
| `data/shared/table/format.ts:63`, `data/shared/grid/format.ts:63` | `date` e `day`; o parâmetro que aceita opções livres de `Intl` passa a aceitar um `DateFormat` |
| `data/agenda/agenda-1/agenda-1-calendar.ts:80` | `day`, `monthName`, `monthLong`, `dayFull`, `weekdayDay`, `dayTime`, `time` |
| `data/legal/legal-3/legal-3.tsx:82` | `time` |
| `data/legal/legal-6/legal-6-fields.tsx:49` | `dateNumeric`, pela regra de dia e momento |
| `data/legal/legal-7/legal-7.tsx:126` | `dateNumeric` |
| `data/legal/legal-8/legal-8-status-notice.tsx:50` | `dateNumeric` e `dateTimeNumeric` (muda em `en-US`: `06/19/2026` em vez de `6/19/26`) |

### 8.3 Usuários dos nomes antigos (fases 3, 4 e 6)

Os 20 arquivos de `packages/ui/src` e os 8 de `apps/storybook/src` que chamam os nomes que saem (seção 4) trocam pela chamada de `formatDate` com o formato da coluna "Substitui" da seção 5.2. Cada um migra na fase da sua camada.

### 8.4 Storybook (fase 6)

- Doze arquivos montam formatador de data: `blocks/application/rich-text-editor/fixtures/rich-text-editor-3.ts`, `rich-text-editor-5.ts`, `ui/date-picker/behavior.stories.tsx`, `patterns/collection/fixtures/calendar-toolbar.tsx`, `documents.ts`, `task-fields.tsx`, `tasks.ts`, `patterns/calendar/calendar-layouts.tsx`, `patterns/properties/usage/date/date-layouts.tsx`, `patterns/collection-toolbar/toolbar-layouts.tsx`, `patterns/surfaces/settings/usages/finance/accounts.stories.tsx` e `templates/contact-detail/contact-detail-template.tsx`.
- O formatador `en-CA` de `task-fields.tsx:87` gera uma chave de dia, e não um texto, e passa a usar `calendarDateKey` (proposed).
- `settings-integration-8.ts` e `ui/slider/usages.stories.tsx` formatam números e ficam fora.

## 9. Verificação

`bun run dates:check` (`scripts/check-dates.ts`, com testes em `scripts/check-dates.test.ts`) varre o código com o parser do TypeScript, como `check-vocabulary.ts`, e falha quando, fora de `packages/ui/src/helpers/` (proposed):

- um arquivo chama `Intl.DateTimeFormat` ou `Intl.RelativeTimeFormat`, com ou sem `new`;
- um arquivo chama `toLocaleDateString` ou `toLocaleTimeString`;
- um arquivo usa um nome que saiu da API (seção 4).

`toLocaleString` fica fora, porque o parser não sabe se o valor é número ou data e os dois usos de hoje são números (proposed).

As exceções ficam em `scripts/date-exceptions.json`, com arquivo, trecho e motivo. O script nasce na fase 2 com uma exceção para cada arquivo ainda não migrado, e as fases 3, 4 e 6 removem as entradas; a lista só diminui (proposed). A fase 2 varre `packages/ui/src`, e a fase 6 acrescenta `apps/storybook/src`. O script entra em `bun run check` e na linha das checagens do `AGENTS.md`.

`helpers/date.test.ts` testa cada formato em `en-US` e `pt-BR` com fuso fixo, um dia perto da meia-noite em fuso negativo, um intervalo dentro do mesmo mês e o uso de `defaultDateTimeZone` quando `timeZone` falta.

## 10. Fases

| Fase | Entrega | PR |
| --- | --- | --- |
| 1 | esta spec aprovada | 1 |
| 2 | `dateFormats`, `formatDate`, `formatDateRange`, `formatRelativeTime`, `defaultDateTimeZone`, testes, `dates:check` com as exceções iniciais, `AGENTS.md`, baseline da API pública | 1 |
| 3 | os 7 arquivos de patterns da seção 8.1, os usuários dos nomes antigos em `patterns/`, o fuso padrão de `DateProperty` e do checklist, `AGENTS.md` de `properties`, `rich-text-editor` e `data-grid` | 2 |
| 4 | os 15 arquivos de blocks da seção 8.2 | 3 |
| 5 | exceções esvaziadas para `packages/ui/src`; o que sobrar tem motivo escrito | 3 |
| 6 | os arquivos do Storybook das seções 8.3 e 8.4 e a raiz `apps/storybook/src` no `dates:check` | 4 |

A divisão em PRs é (proposed).

## 11. Lacunas

Nenhuma. A regra dos nomes e a lista da seção 5 foram aprovadas com a spec.

## 12. Notas da implementação (2026-11-29)

- `helpers/date.ts` ganhou duas funções que a seção 4 não listava: `parseDayOrInstant` (lê `2026-06-19` como `CalendarDate` e o resto como instante, no lugar do teste com expressão regular de `legal-6`, `legal-7` e da collection) e `resolveTimeZone` (devolve o fuso dado, o `defaultDateTimeZone` ou o de quem está vendo, para quem precisa de um nome de fuso, como o checklist e os blocks de dados).
- `DataGridColumnMeta` ganhou `locale` e `timeZone`, que a coluna de data usa.
- `blocks/application/dashboard/shared/format-date.ts` continua existindo como adaptador fino sobre `formatDate`, porque três dashboards o importam; não monta mais nenhum formatador.
- O editor de texto rico não recebe `locale`, então o bloco de data usa `defaultDateLocale` (`pt-BR`), o mesmo idioma que estava escrito no código.
