# 0012. Status passam por intents semânticos: ícone, tom, weight e label saem de uma fonte única

- **Status:** Superseded (dono, na conversa de 2026-12-01) por [`ui-vocabulary`](../ui-vocabulary/design.md). Antes: Draft, com a proposta 2 de três escolhida pelo dono em 2026-11-28. O vocabulário entregue em `packages/ui/src/lib/vocabulary.ts` (`@tc96/primitives/lib/vocabulary`) resolve o mesmo problema com sete categorias de status, estados de domínio que apontam para uma categoria e `bun run vocabulary:check`; os intents, a pasta `property-meta/` e o `meta:check` deste texto não serão feitos, e as lacunas abaixo não pedem mais decisão.
- **Date:** 2026-11-28
- **Origin:** pedido do dono em 2026-11-28: auditar os componentes que não usam os ícones do catálogo e apresentar "3 propostas definitivas para centralizar e resolver divergências de icons com objetivo de padronizar icon, tone, weight, label independente do component consumer"; o dono escolheu a proposta de estados semânticos em duas camadas
- **Supersedes:** none
- **Superseded by:** [`.specs/ui-vocabulary/design.md`](../ui-vocabulary/design.md) (dono, 2026-12-01)
- **Amends:** a decisão de 2026-11-25 de `docs/architecture/tc96-ui.md` (fonte única de ícone e tom), em dois pontos: o catálogo passa a ter label padrão, e status de domínio e estados de execução deixam de ter mapas próprios de ícone

## Context

| Força | Fonte |
| --- | --- |
| A fonte única de 2026-11-25 cobre só `WorkflowStatus` e `PriorityLevel`; status de domínio e estados de execução mantêm seus mapas, e o catálogo não tem label | `docs/architecture/tc96-ui.md:588`; `packages/ui/src/components/property-meta.tsx` |
| `PropertyOption` já carrega `icon`, `tone`, `weight` e `label`, e `SelectProperty` repassa o `weight` ao ícone | `packages/ui/src/patterns/properties/shared/property-catalog.ts`; `packages/ui/src/patterns/properties/display/select/select-property.tsx` |
| `DataOptionAppearance` dos blocos já restringe o tom a `PropertyTone`, mas o ícone é livre | `packages/ui/src/blocks/data/shared/properties/types.ts` |
| Workflow e prioridade divergem do catálogo em record-dialog 5 e 7, projects 1 a 3 e duas fixtures: backlog com `Circle`, in-progress com `RadioButton` e tom `warning`, urgent com `Warning` sem `fill` | auditoria de 2026-11-28; `packages/ui/src/blocks/application/record-dialog/record-dialog-5/options.ts`; `packages/ui/src/blocks/data/projects/projects-1/projects-1-options.ts` |
| O mesmo significado tem aparências diferentes entre blocos: `active` aparece como `CheckCircle`/`success`, `Scales`/`info`, `PlayCircle`/`success` e `Clock`/`info`; "concluído" é `teal` no catálogo e `success` em todos os mapas de domínio; `archived` usa o tom `danger` | `inventory-1-options.ts`, `legal-1-options.ts`, `marketing-1-options.ts`, `finance-3-options.ts` |
| Labels de status e prioridade são redefinidos em 8 arquivos, com padrões em inglês (`In progress`, 4 vezes) e em pt-BR (`Em andamento`, 7 vezes) | `record-preview-{1,2,3}/catalog.ts`, `projects-{1,2,3}/labels.ts`, `data/shared/properties/data-priority.ts`, `data/tasks/shared/labels.ts` |
| O ícone do campo (o rótulo "Status", "Prioridade") é repetido à mão em vez de vir de `propertyDisplayIcons` | toolbars de tasks 1 a 6, finance 1 e 2, projects 3 e `finance-3-entries-settings.tsx` |
| Estados de execução escrevem `text-*-foreground` à mão em vez de `propertyToneClassName` | `patterns/status-list/lib/variants.ts`, `patterns/flow/inspector/lib/variants.ts`, `patterns/flow/canvas/lib/variants.ts` |
| O CLI copia o código para o consumidor, que passa a ser dono do catálogo; editar um arquivo da cópia muda a aparência de todos os blocos | [ADR 0008](0008-ui-owned-source.md); `packages/registry` |
| Os blocos recebem textos por `labels`, com padrão em inglês e pt-BR nas stories | `packages/ui/src/blocks/AGENTS.md` |
| Exceções de estilo já são registradas com motivo e checadas por script | `scripts/override-exceptions.json`, `bun run overrides:check` |
| Os tons `purple` e `teal` foram medidos para ícones sobre o `--popover` do `Twincan` (7,29:1 e 3,66:1 no claro) | `docs/accessibility.md:279` |

## Decision

Vamos descrever todo status por um intent semântico de um conjunto fechado em `@tc96/primitives/property-meta`. O intent fixa o ícone, o tom e o weight. Cada vocabulário (workflow, execução e cada status de domínio) só associa seus valores a um intent e a um label padrão, e não escolhe ícone.

**Axis that decided it:** boundary

| Aspecto | Desenho |
| --- | --- |
| D1. Escopo | Status é o estado de um registro no seu ciclo de vida (pago, em andamento, falhou). Ficam fora: categorias e tipos (categoria de suporte, área jurídica, tipo de evento, canal, direção de lançamento, tipo de documento), que mantêm ícone próprio e tom de `PropertyTone`; e escalas (prioridade, risco, saúde), que são vocabulários ordenados à parte (D5) |
| D2. Camada 1, intents | `StatusIntent` é um conjunto fechado, e `statusIntentMeta: Record<StatusIntent, PropertyMeta>` dá `icon`, `tone` e `weight` de cada um (tabela abaixo). Dentro dos intents, um glifo tem um único significado. O consumidor muda a aparência de um intent editando esse arquivo na sua cópia, e a mudança vale para todos os blocos |
| D3. Camada 2, vocabulários | `defineStatusVocabulary({ valor: { intent, label } })` devolve `values`, `meta(valor)`, `label(valor, labels?)` e `options(labels?, values?)`, que gera `PropertyOption<V>[]` com `icon`, `tone`, `weight`, `label` e `value` na ordem declarada. A entrada não aceita `icon`, `tone` nem `weight`. Os valores continuam os do consumidor (`inProgress`, `settled`): o intent desacopla a chave da aparência, então nenhum bloco muda a forma dos dados |
| D4. Vocabulários prontos | `workflowStatus` (backlog, todo, in-progress, in-review, blocked, done, canceled) e `executionState` (idle, pending, queued, running, done, failed, skipped, not-run) ficam em `property-meta`. `workflowStatusMeta` passa a ser derivado de `workflowStatus`, para não quebrar quem o importa |
| D5. Escalas | `priority` continua uma escala com ícone, tom, weight (`fill`) e label padrão por nível, e `priorityMeta` fica como está. Risco e saúde viram escalas próprias ou entram como vocabulários de domínio (ver Open questions) |
| D6. Label | O vocabulário guarda o label padrão em inglês. O bloco faz override parcial por `labels`, e as stories passam pt-BR. Os blocos deixam de declarar labels padrão de status e prioridade (`defaultRecordPreview{n}CatalogLabels.status`, `defaultDataPriorityLabels`, `projects-{n}/labels.ts`) e passam a usar os do vocabulário |
| D7. Ícone do campo | O ícone do rótulo do campo vem de `propertyDisplayIcons` (`properties/core`), nunca de um import direto de Phosphor no bloco |
| D8. Tom fora dos vocabulários | Todo tom de status vem de `propertyToneClassName`; `status-list` e `flow` deixam de escrever `text-*-foreground` à mão |
| D9. Estrutura | `packages/ui/src/components/property-meta.tsx` vira a pasta `property-meta/`, como `menu/` e `badge/`: `index.ts` (o mesmo especificador `@tc96/primitives/property-meta`), `intents.ts`, `vocabulary.ts`, `workflow-status.ts`, `execution-state.ts`, `priority.ts`, `AGENTS.md`, `TOKENS.md` e `ACCESSIBILITY.md` |
| D10. Garantia | `bun run meta:check` (`scripts/check-meta.ts`, dentro de `bun run check`) falha quando um arquivo de `blocks/` ou `patterns/` fora de `property-meta/` declara uma entrada com `icon` e `tone` cuja chave ou `value` é um valor de algum vocabulário de status, ou quando um `*-options.ts` de bloco importa um ícone para um status. As exceções ficam em `scripts/meta-exceptions.json`, com motivo, como em `overrides:check` |
| D11. Storybook | O nó `UI/PropertyMeta` mostra cada intent, cada vocabulário pronto e cada escala, no padrão de seis páginas; o axe mede o contraste de cada tom nos dois temas |
| D12. Migração | Fase 1, workflow e prioridade: record-dialog 5 e 7, projects 1 a 3, `data-priority.ts`, as fixtures `patterns/collection/fixtures/tasks.ts` e `patterns/records/dialog/project-record.ts`, `ui/select/usages.stories.tsx` e os ícones de campo de D7. Fase 2, execução: `status-list`, `flow/canvas`, `flow/inspector` e legal-8. Fase 3, domínio, um domínio por PR: finance 1 a 4, inventory 1 e 2, legal 1 a 4 e 9, marketing 1 e 2, support 1 e 2, revenue 1 a 4 e record-dialog 4 |

### Intents propostos

Os sete primeiros repetem o `workflowStatusMeta` atual, para a fase 1 não mudar a aparência do que já usa o catálogo. Todos usam o peso `regular`.

| Intent | Significado | Ícone | Tom | Hoje vira este intent |
| --- | --- | --- | --- | --- |
| `idle` | ainda não entrou no fluxo | `CircleDashed` | `neutral` | backlog, planned, open (lançamento), queued, idle, not-run |
| `todo` | pronto para começar | `Circle` | `neutral` | todo, pending (projects-3), preparing, open (suporte) |
| `progress` | em andamento | `CircleHalf` | `purple` | in-progress, inProgress, running, active (caso jurídico) |
| `review` | em revisão ou aprovação | `ChartPieSlice` | `warning` | in-review, review, commercial-review, legal-review |
| `blocked` | impedido por algo interno | `Prohibit` | `danger` | blocked |
| `success` | terminou com o resultado esperado | `CheckCircle` | `teal` | done, completed, settled, paid, signed, resolved, customer |
| `canceled` | interrompido de propósito | `XCircle` | `neutral` | canceled |
| `draft` | rascunho, ainda editável | `PencilSimple` | `neutral` | draft |
| `waiting` | aguarda um terceiro ou um prazo | `Clock` | `warning` | pending (pagamento, suporte, prazo), active (cobrança) |
| `paused` | suspenso, pode voltar | `PauseCircle` | `warning` | paused, suspended |
| `attention` | pede ação: vencido, divergente | `WarningCircle` | `danger` | overdue, expired, defaulting, amount_mismatch, paid_after_cancel, open (falha) |
| `failed` | terminou sem o resultado | `WarningOctagon` | `danger` | failed, missed, dead |
| `closed` | encerrado sem juízo de valor | `MinusCircle` | `neutral` | closed, ended, inactive, archived, refunded, skipped |

### Mapeamento proposto da fase 3

| Bloco | Valor → intent |
| --- | --- |
| finance 1 e 2 | settled → `success`, pending → `waiting`, failed → `failed`, refunded → `closed` |
| finance 3 e 4 (lançamento) | open → `idle`, overdue → `attention`, settled → `success`, canceled → `canceled`, renegotiated → ver Open questions |
| finance 3 (cobrança) | active → `waiting`, paid → `success`, canceled → `canceled`, amount_mismatch → `attention`, paid_after_cancel → `attention` |
| inventory 1 e 2 | draft → `draft`, active → `success`, archived → `closed` |
| legal 1 e 9 (caso) | active → `progress`, suspended → `paused`, settled → `success`, closed → `closed` |
| legal 2 (contrato) | draft → `draft`, review → `review`, signed → `success`, expired → `attention` |
| legal 3 (prazo) | pending → `waiting`, done → `success`, missed → `failed` |
| legal 4 (cliente) | prospect → `idle`, active → `success`, inactive → `closed`, defaulting → `attention` |
| legal 8 (execução e falha) | queued → `idle`, running → `progress`, done → `success`, failed → `failed`, dead → `failed`; open → `attention`, resolved → `success` |
| marketing 1 e 2 | active → `progress`, paused → `paused`, ended → `closed`, learning → ver Open questions |
| support 1 e 2 | open → `todo`, pending → `waiting`, resolved → `success` |
| revenue 1 e 2 (estágio) | preparing → `todo`, commercial-review → `review`, legal-review → `review`, signed → `success` |
| record-dialog 4 (lead) | none → `idle`, qualified → `progress`, customer → `success`, inactive → `closed` |
| record-dialog 5 e 7 (projeto) | backlog → `idle`, planned → `todo`, in-progress → `progress`, completed → `success`, canceled → `canceled` |
| status-list | pending → `idle`, running → `progress`, done → `success`, failed → `failed`, skipped → `closed` |
| flow | idle e not-run → `idle`, running → `progress`, success → `success`, failed → `failed`, skipped → `closed` |

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| Catálogo fechado só para workflow, prioridade e execução, com status de domínio livres (proposta 1) | resolve as divergências da auditoria, mas deixa o mesmo significado com aparências diferentes entre blocos de domínio (`active`, "concluído" em `teal` e `success`); é a fase 1 desta decisão |
| Registro em runtime com `MetaProvider` e `useMeta` (proposta 3) | os patterns passariam a ler contexto em vez de receber dados prontos, contrariando a regra de componentes controlados; cria um segundo canal de i18n concorrendo com `labels`; toda story e teste precisaria de decorator; como o consumidor já é dono do código copiado, o ganho se resume a trocar a aparência por tenant |
| Manter a decisão de 2026-11-25 e migrar só os `*-options.ts` de workflow | mantém labels redefinidos em 8 arquivos e não dá ao consumidor um ponto único para padronizar a aparência |

## Consequences

- **Gains:**
  - um glifo significa a mesma coisa em todo bloco e pattern;
  - o consumidor muda a aparência de um intent ou o label padrão de um vocabulário num único arquivo da sua cópia;
  - um bloco novo não precisa escolher ícone nem tom para um status, só o intent e o label;
  - os valores dos dados não mudam, então a migração não quebra a API dos blocos.
- **Costs:**
  - mudança visual em muitas stories: in-progress de `warning` ou `info` para `purple`, concluído de `success` para `teal`, `archived` de `danger` para `neutral`, e os ícones próprios de domínio (`Scales`, `Handshake`, `GraduationCap`, `PlayCircle`, `EnvelopeOpen`) desaparecem;
  - os blocos de dados com label padrão em pt-BR (`data-priority.ts`, tasks, projects) passam a ter padrão em inglês, e o consumidor que dependia do padrão precisa passar `labels`;
  - `docs/architecture/public-api-exports.json` muda (novos exports de `property-meta`, labels padrão que saem dos blocos);
  - a decisão de 2026-11-25 precisa ser atualizada pelo dono em `docs/architecture/tc96-ui.md`.
- **Verifiable invariants:**

| Invariante | Tipo | Como verificar |
| --- | --- | --- |
| Nenhuma entrada de status com `icon` e `tone` fora de `property-meta/`, salvo exceção registrada | (proposed) static | `bun run meta:check`, com casos em `scripts/check-meta.test.ts` |
| A entrada de `defineStatusVocabulary` não aceita `icon`, `tone` nem `weight` | (proposed) static | `bun run typecheck`, com um `@ts-expect-error` em `property-meta/vocabulary.test.ts` |
| Dois intents nunca usam o mesmo ícone | (proposed) unit | `bun test packages/ui/src/components/property-meta` |
| `options()` devolve os valores na ordem declarada, com `icon`, `tone`, `weight` e `label` resolvidos e os labels sobrescritos só onde `labels` tem a chave | (proposed) unit | `bun test packages/ui/src/components/property-meta` |
| O ícone de cada intent tem contraste de pelo menos 3:1 nos dois temas | (proposed) a11y | play com axe em `UI/PropertyMeta`; razões registradas em `docs/accessibility.md` |
| Nenhum arquivo de `status-list` ou `flow` escreve `text-*-foreground` para um status | (proposed) static | `bun run meta:check` |

## Not verified

- Se todo renderer de status repassa `weight`: verificado em `SelectProperty` e `PropertyMetaIcon`; não verificado no `Badge`, nos cabeçalhos de coluna do kanban, nos chips do filtro e nos itens de `ViewSettings`.
- O contraste de `PauseCircle`, `PencilSimple`, `MinusCircle` e `WarningOctagon` nos tons propostos não foi calculado; os tons são os mesmos já medidos, mas o glifo muda a área pintada.
- A forma do `meta:check` (AST ou regex) e a lista de valores que ele conhece não foram prototipadas.

## Open questions

- [GAP: `success` fica em `teal`, como o done do catálogo, ou volta para o token `success`, como todos os mapas de domínio? — decides: o dono]
- [GAP: `failed` usa `WarningOctagon` para não repetir o `XCircle` de `canceled`, ou `canceled` troca de glifo e `failed` fica com `XCircle`? — decides: o dono]
- [GAP: `attention` (`WarningCircle`, regular) e prioridade urgente (`WarningCircle`, fill) dividem o glifo; aceitável por serem propriedades diferentes, ou a prioridade urgente troca de ícone? — decides: o dono]
- [GAP: `running` usa `progress` ou um intent próprio animado (`CircleNotch` girando, como o `flow` faz hoje)? — decides: o dono]
- [GAP: risco (critical, high, medium, low) e saúde (healthy, watch, atRisk) viram escalas centrais como a prioridade, ou vocabulários de domínio mapeados para intents? — decides: o dono]
- [GAP: renegotiated (finance 3 e 4), learning (marketing) e transfer (finance 3) entram em qual intent, ou pedem um intent novo? — decides: o dono]
- [GAP: dois valores do mesmo vocabulário no mesmo intent (commercial-review e legal-review em `review`) são permitidos, já que o label os distingue? — decides: o dono]
- [GAP: os ícones próprios de domínio (`Scales`, `Handshake`, `GraduationCap`) somem ou viram exceções em `scripts/meta-exceptions.json`? — decides: o dono]
- [GAP: confirmar o tipo de teste de cada invariante marcada `(proposed)` — decides: o dono]
