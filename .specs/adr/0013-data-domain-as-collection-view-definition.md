# 0013. Domínio de dados como definição sobre a collection view

- **Status:** Accepted (2026-12-11, com a migração dos domínios e #779). D1 e D6 superseded por [ADR 0014](0014-collection-as-single-source.md) em 2026-12-11. D2 vale com outro nome de arquivo: a definição mora em `<domínio>-definition.ts` e exporta `<domínio>Definition` (com contextos, `<domínio>-<contexto>-definition.ts` reunidas em `<domínio>-views.ts`), renomeação decidida em [`.specs/collection/design.md`](../collection/design.md) junto com o ADR 0014. D7 vale com outro nome de função: `extendCollection`, renomeação decidida no mesmo design. D3, D4 e D5 valem como escritos.
- **Amended by:** [ADR 0019](0019-blocks-foundation.md), em 2026-12-22: um domínio tem blocks numerados, um por caso de uso (D1); os nomes de pasta, de arquivo e de import seguem `BLOCK-09` (D2 a D5); e o consumidor pode editar o arquivo copiado, depois das props e da definição (D7)
- **Date:** 2026-12-10
- **Origin:** issues #745, #746, #748 (gblsmlo/tc96-ui)
- **Supersedes:** none
- **Amends:** [ADR 0009](0009-blocks-layer.md), no aspecto D1, para a categoria `data`

## Context

| Força | Fonte |
| --- | --- |
| Os 13 domínios de dados em `packages/ui/src/blocks/data` são blocks montados à mão, cerca de 32.000 linhas no total. Cada um monta a mesma toolbar, colunas, view settings, ações de seleção e paginação sobre os patterns de coleção | issue #745; medição de #746 (`wc -l` em `packages/ui/src/blocks/data`) |
| Cada block expõe de 5 a 46 callbacks, que o consumidor liga um a um; um único gesto pode disparar várias delas | medição de #746 nos `types.ts` de `packages/ui/src/blocks/data/*`; o `Inbox` tem 10 callbacks `on*` (`packages/ui/src/blocks/data/inbox/types.ts:155-173`) |
| Instalar ou atualizar um domínio copia tudo de novo, e a CLI não guarda registro do que instalou | issue #745; `packages/registry/src/files.ts:19-37`; `docs/architecture/tc96-ui.md:275`, `:387` |
| ADR 0009 D1: "variação estrutural é block; configuração por props é pattern". Um domínio é configuração sobre a collection view, sem variação numerada | `.specs/adr/0009-blocks-layer.md`, D1 |
| Os domínios de dados são um block cada, sem número, por decisão do dono | `packages/ui/src/blocks/AGENTS.md:70-82`; `.specs/finance-unified-block/design.md`, decisão 1 |
| O skill entregue já documenta um `defineCollectionView` do lado do consumidor, com outra forma; reescrito em #779 (decisão do dono, 2026-12-10, #746) | `packages/skills/skills/block-write/references/collection.md:43-82` |
| A definição não importa React: o `core.ts` de um pattern é a parte sem React, para uso sem renderizar. Uma definição usada fora da tela (validar a URL, montar a consulta no servidor, `bun test`) não pode carregar componente. Hoje o Lemind mantém listas próprias de ordenação e filtro ao lado da rota | `AGENTS.md`, seção Pattern structure; decisão do dono, 2026-12-10 (#746); relato do dono sobre o consumidor Lemind, 2026-12-10 (#746), para a lista `TASKS_COLLECTION_SORTS` |
| A forma da definição, do estado e das mudanças é o contrato que todo domínio segue | `.specs/collection-view/design.md` (Draft, #747) |

## Decision

Vamos tratar cada domínio de dados como uma **definição** sobre o pattern `collection-view`, e não como um block com montagem própria. A definição é só dado: declara ids, tamanhos, filtros, ordenações, ações, rótulos e textos, e não importa React (decisão do dono, 2026-12-10, #746). Cada ação declara em que escopo roda e quantos registros aceita, `max` (decisão do dono, 2026-12-10, #746). As células, os renderizadores de registro, os ícones e os encaixes ficam em um segundo objeto, o mapa de partes, indexado pelos mesmos ids e checado contra a definição pelo tipo (decisão do dono, 2026-12-10, #746). Um componente público fino monta `CollectionView` com a definição e o mapa de partes (proposed).

**Axis that decided it:** contract. A decisão fixa a forma que todo domínio declara e o que o consumidor monta. Não muda onde o código de cada domínio mora (ver D2).

| Aspecto | Desenho |
| --- | --- |
| D1. O que é um domínio de dados | Uma definição de dados, sem React, construída com `defineCollectionView` sobre o pattern `collection-view` (ids, tamanhos, filtros, ordenações, ações, rótulos e textos), com o nome `defineCollectionView` decidido pelo dono (decisão do dono, 2026-12-10, #746); e um mapa de partes, construído com `defineCollectionParts` e indexado pelos mesmos ids, com células, renderizadores de registro, ícones e encaixes (decisão do dono, 2026-12-10, #746). Um componente público fino renderiza `CollectionView` com os dois (proposed). Não tem variações numeradas e não monta toolbar, colunas, ações de seleção nem view settings: essa montagem passa para o pattern (proposed). Pelo critério de D1, configuração por props, a definição não é block (proposed). Nas outras categorias, "block" mantém o sentido de D1. A forma da definição, do estado e das mudanças está em `.specs/collection-view/design.md` e não é repetida aqui. A referência do skill, `packages/skills/skills/block-write/references/collection.md:43-82`, é reescrita em #779 para receber a definição do tc96 (decisão do dono, 2026-12-10, #746). |
| D2. Onde a definição mora | `packages/ui/src/blocks/data/<domínio>/<domínio>-view.ts` (definição, sem React, exporta `<domínio>View`) e `packages/ui/src/blocks/data/<domínio>/<domínio>-parts.tsx` (mapa de partes, exporta `<domínio>Parts`), exportados pelo `index.ts` da pasta. Nome kebab-case, pelo que o arquivo exporta (o dono escreveu `inbox.view.ts` e `inbox.parts.tsx`, na amostra da decisão de 2026-12-10). A pasta, o nome do item no registry e o alias não mudam. (proposed) `packages/ui/package.json` ganha `./blocks/*-view` para importar a definição sem React (#754); o caminho instalado ainda não foi verificado. |
| D3. Import no repositório | `@tc96/blocks/data/<domínio>`, por exemplo `@tc96/blocks/data/inbox`, pela entrada `"./blocks/*"` de `packages/ui/package.json:32`. |
| D4. Import instalado | `<alias blocks>/<domínio>`. Com a configuração padrão do tc96-mono, `@tc96/blocks/<domínio>`, sem a pasta `data` (`packages/registry/src/manifest.ts:633`, `:695`). |
| D5. O import do consumidor muda? | **Não.** `import { Inbox } from '@tc96/blocks/inbox'` continua resolvendo. Mudam as props de `Inbox`: os pares valor/callback passam a `state`, `onStateChange`, `onAction` e, opcionais, `definition` e `parts` (proposed); saem `categories`, `columnSizes`, `icons`, `dueToneClasses`, `viewSettingsSchema`, `defineInboxViewSettings` e `inboxViewSettingsSchema`. A troca é de uma vez, numa versão quebrada, sem período depreciado (decisão do dono, 2026-12-10, #746; ver #756). A prop `categories` sai pelo `remove` do `extendCollectionView`, por usuário, na tela (decisão do dono, 2026-12-10, #746). Abrir marca como lido não é do pattern: o pattern informa `open` e o servidor do consumidor marca como lido (decisão do dono, 2026-12-10, #746; o texto de #756 é ajustado com #756). O consumidor Lemind monta `Inbox` com `columnSizes`, `icons` e `dueToneClasses`, e com `viewSettingsSchema`, já usados por ele (relato do dono sobre o consumidor Lemind, 2026-12-10, #746); o Lemind migra junto com a troca. |
| D6. O pattern (proposed) | `packages/ui/src/patterns/collection-view/`, item novo do registry (#754). `core.ts` sem React; `parts.ts`, arquivo raiz com os tipos do React apenas (`defineCollectionParts`, `CollectionViewProps`). Camada `patterns`: importa outros patterns por caminho e nunca importa um block. |
| D7. Mudar um domínio instalado | O consumidor muda um domínio com `extendCollectionView(view, { change, remove, add })`, chamada na renderização, e sem editar o arquivo copiado (decisão do dono, 2026-12-10, #746). Os três verbos são separados (decisão do dono, 2026-12-10, #746): `change` altera um id que existe; `remove` tira um id que existe; `add` acrescenta um id novo. `change` e `remove` aceitam só ids existentes, então um id renomeado no tc96 vira erro de tipo, e não coluna fantasma; um `add` com id já usado falha na definição. Um `add` exige: em coluna, o campo no registro e a célula no mapa de partes; em filtro ou ordenação, só os dados; em ação, a função correspondente em `actions` (decisão do dono, 2026-12-10, #746). `remove` não tira o que outra parte usa (erro de tipo), e `extendCollectionView` não muda regra de comportamento (abrir marca como lido, por exemplo, é da definição do tc96) nem a estrutura da tela: um controle extra na toolbar entra por encaixe no mapa de partes, e uma tela diferente é outra definição (decisão do dono, 2026-12-10, #746). A função é pura e barata, porque roda na renderização a cada usuário: 2,18 µs por chamada, medidos no protótipo. Caso real, relatado pelo dono: o Lemind esconde a categoria "monitoramento" de quem não pode abrir falhas (relato do dono sobre o consumidor Lemind, 2026-12-10, #746). Editar a cópia continua possível, porque o consumidor é dono dos arquivos (ADR 0001). Em `data`, isto amenda D1, que diz "edita como ponto de partida", e o trecho de `docs/architecture/layer-decision-map.md:133`, que diz "edita livremente" (proposed). Uma cópia editada aparece como `conflict` no próximo `tc96 add` até #780. |

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| Definição carregando componentes (`cell: Componente` na coluna, renderizadores, slots e ícones dentro da definição) | Decisão do dono, 2026-12-10 (#746). (1) O `core.ts` de um pattern é a parte sem React, para uso sem renderizar (`AGENTS.md`, seção Pattern structure), então uma definição com componentes não pode morar ali. (2) A definição serve fora da tela (validar a URL, montar a consulta no servidor, `bun test`) com os mesmos filtros e ordenações; a inferência do dono é que o Lemind ganha, porque hoje mantém listas próprias de ordenação (relato do dono sobre o consumidor Lemind, 2026-12-10, #746). (3) Trocar uma célula não toca a definição: o consumidor troca uma entrada do mapa de partes. (4) Uma atualização lê-se como diferença de dados, sem JSX misturado. |
| Controlador por domínio (`useInbox(...)` devolve as props do pattern) | Cada domínio repete a lógica de estado. O consumidor ainda liga um controlador por domínio. Fica preso ao React, então não é testável como estado puro, e nada se estende sem editar. |
| Instalador com arquivo de lock (manter os blocks e fazer a CLI lembrar o que gravou) | Resolve a atualização segura, mas não as cerca de 32.000 linhas repetidas nem os 5 a 46 callbacks. Fica como fase 7 (#780), quando houver consumidor em produção. |
| Definições dentro do pattern (`patterns/collection-view/domains/<domínio>`) | Muda o import do consumidor. Pattern não carrega regra de negócio (`AGENTS.md` da raiz). |
| Camada e alias novos (`views/` ou `domains/`) | Muda o alias `components.json` de todo consumidor, o custo que ADR 0009 D9 já pagou uma vez. |
| Extensão com um mapa único, em que id existente altera e id novo acrescenta | Um id renomeado pelo tc96 viraria, em silêncio, uma coluna fantasma, e um id novo do tc96 sobrescreveria o do consumidor sem aviso. Com verbos separados, o `change` de id inexistente vira erro de tipo e um `add` com id já usado falha na definição (decisão do dono, 2026-12-10, #746). |
| Manter cada domínio como block e descer só as peças compartilhadas | É o estado de hoje: `blocks/data/shared/collection/` (12 arquivos) e `shared/table/` (9) já guardam as peças comuns, e os 13 domínios ainda as ligam com 5 a 46 callbacks cada. Mantém os callbacks por campo e o custo de copiar a cada atualização. |
| `canSelect` por linha na definição | Só o Projects precisa dele. O mapa de partes troca a célula de seleção, e a definição não ganha opção (decisão do dono, 2026-12-10, #746). |

Resposta à objeção ao primeiro rascunho (dois arquivos que se ligam por id de texto, sem checagem de tipo): o mapa de partes é tipado pelos ids da visão, então célula faltando, sobrando ou renomeada não compila. Esta resposta é da análise deste ADR, não de uma decisão do dono.

## Consequences

- **Gains:**
  - Um objeto de estado e um relato por gesto: `onStateChange(next, change)` e `onAction(action)`, em vez de 5 a 46 callbacks por domínio. Alvo: o `Inbox` passa de 10 callbacks `on*` para 0 em `types.ts`.
  - A montagem (toolbar, colunas, ações, view settings, paginação) é escrita uma vez, no pattern.
  - O domínio fica só com o que é dele: células, renderizadores, catálogos e rótulos.
  - Uma regra de filtro vira regra da definição: ao trocar a visão, um filtro que não é mais oferecido sai do estado. Não há código só do Inbox para isso.
  - A definição sem React serve fora da tela: validar a URL, montar a consulta no servidor e testar com `bun test` usam os mesmos filtros e ordenações.
  - Trocar uma célula troca uma entrada do mapa de partes; a definição não muda (decisão do dono, 2026-12-10, #746).
  - Um id do mapa de partes que não existe na definição, ou uma coluna sem célula, não compila.
- **Costs:**
  - O mapa de partes é código React: células, renderizadores, ícones e encaixes são componentes. O consumidor copia e troca entradas desse mapa; a definição continua igual ao tc96.
  - Dois arquivos por domínio (`<domínio>-view.ts` e `<domínio>-parts.tsx`), aceitos para uma definição que roda sem React (decisão do dono, 2026-12-10, #746).
  - `collectionViewType<T>()` é uma chamada dentro de dado: é a única forma de levar o tipo do registro sem uma chamada curried.
  - Uma ação acrescentada reporta a `actions[id]`, não a `onAction`: um segundo canal para ler a execução. Custo aceito para que um handler faltando seja erro de tipo.
  - Os erros de tipo dos guards são longos: cada guard nomeia a regra como propriedade faltante, aceito no lugar de aceitação silenciosa.
  - Duplicar um id dentro de uma definição, `max` com `on: ['row']` e remover todas as layouts são erros só em tempo de execução; um cast ou JavaScript puro passa pelos tipos.
  - Quebra de contrato: as props de `Inbox` mudam e saem `defineInboxViewSettings`, `inboxViewSettingsSchema` e `categories`, no #756, de uma vez. Um consumidor precisa migrar.
  - Uma cópia editada gera `conflict` no próximo `tc96 add` até #780, porque a CLI não guarda o que instalou.
  - `extendCollectionView` roda na renderização, então precisa ser função pura e barata (decisão do dono, 2026-12-10, #746).
  - A regra que tira do estado um filtro sem opção oferecida pode apagar um valor válido se um catálogo chegar tarde com uma lista parcial não vazia.
  - Nas fases 2 a 5, o `blocks/data/shared/collection` antigo e as cópias no pattern convivem até #777.
  - Migrar 13 domínios em fases (#756, #758, #763, #764, #770) é o esforço de migração.
  - Até #779, o skill entregue continua ensinando um `defineCollectionView` com outra forma. Um agente que siga o skill escreve um helper local diferente.
- **Verifiable invariants:**

| Invariante | Tipo | Como verificar |
| --- | --- | --- |
| INV-1. A pasta de um domínio não tem mais arquivos de montagem (toolbar, columns, selection-actions, schema-ui, footer) ao fim da sua fase | static | `ls packages/ui/src/blocks/data/inbox \| grep -E "toolbar\|columns\|selection-actions\|schema-ui\|footer"` não retorna nada (#756) |
| INV-2. Um pattern nunca importa um block | static | `bun run boundaries:check` |
| INV-3. Um gesto chama `onStateChange` exatamente uma vez | component | plays em `apps/storybook/src/patterns/collection-view`, com `toHaveBeenCalledTimes(1)`: `cd apps/storybook && bunx vitest run --project=storybook src/patterns/collection-view` |
| INV-4. A regra de próximo estado: gesto de dois campos, limpar filtros, visão que tira um filtro | unit | `bun test packages/ui/src/patterns/collection-view` |
| INV-5. O import do consumidor não muda: `@tc96/blocks/<domínio>` continua instalando em `<alias>/<domínio>` | contract (proposed) | teste de instalação do registry, a adicionar em `packages/registry/src/cli.test.ts` (#754, #756) |
| INV-6. A API pública bate com a linha de base | static | `bun run public-api:check` |
| INV-7. O visual dos domínios não muda | component | plays de `apps/storybook/src/blocks/data/inbox` e dos demais domínios passam sem mudança visual (#756) |
| INV-8. `shared/table` e `shared/grid` deixam de existir | static | `ls packages/ui/src/blocks/data/shared` não lista `table` nem `grid` (#777) |
| INV-9. A renderização das visões não regride | integration (proposed) | benchmark `bun run bench:views`, rodado na release |
| INV-10. `core.ts` e todo `<domínio>-view.ts` não importam React em tempo de execução | static | `grep -nE "from '(react\|@phosphor-icons/react)'" packages/ui/src/patterns/collection-view/core.ts packages/ui/src/blocks/data/*/*-view.ts` não retorna nada (#754) |
| INV-11. As regras de `extendCollectionView` valem por tipo e em tempo de execução: um `change` ou `remove` de id inexistente, um `remove` de id usado por outra parte, um `add` de id já existente não compilam | static e unit | `*.type-test.ts` com `@ts-expect-error` roda em `bun run typecheck`; `bun test packages/ui/src/patterns/collection-view/lib` (#754) |
| INV-12. Um `add` com id já usado pela definição falha na definição | unit (proposed) | `bun test packages/ui/src/patterns/collection-view` (#754) |
| INV-13. Uma ação de seleção com `max: 1` fica desabilitada com dois registros selecionados | component (proposed) | play em `apps/storybook/src/patterns/collection-view` (#756) |

## Documents to update in the cleanup phase

Fase de limpeza (fase 6 do plano, #779 para os itens da lista dela):

- `AGENTS.md` (pedido de #748); inclui a seção Pattern structure, com o novo arquivo raiz `parts.ts`
- `docs/architecture/layer-decision-map.md` (pedido de #748)
- `packages/ui/src/blocks/AGENTS.md` (lista de #779)
- `docs/architecture/tc96-ui.md` (lista de #779)
- `packages/skills/skills/block-write/references/collection.md` (lista de #779; fora do escopo desta entrega, `defineCollectionView` em `:43-82`)
- `packages/ui/package.json`, entradas `./patterns/*/parts` e `./blocks/*-view` (#754)

## Open questions

- [GAP: um contexto é uma visão da mesma definição ou uma definição própria? Proposta do arquiteto, `(proposed)`: definição própria por contexto — decides: dono, em #764]
- Os demais pontos abertos estão na lista completa de `.specs/collection-view/design.md` §21.
