---
capability: docs-assembly
plan: 0001
owner: dono
status: Approved (dono, 2026-12-01); gates e dependências marcados (proposed) esperam a confirmação dele na fase
date: 2026-12-01
issue: none
branch: bb/fase-0-contrato-da-documenta-o-docs-assembly-thr_qbhz6vwpui (Fase 0); uma branch por fase depois (proposed)
inputs: requirements.md (Draft, 2026-12-01); design.md (Draft, 2026-12-01); AGENTS.md (raiz); apps/storybook/src/introduction/component-docs.mdx
---

### Inputs

| Arquivo | Situação |
| --- | --- |
| `.specs/docs-assembly/requirements.md` | Draft; OBJ-1 a OBJ-4, US-1 a US-5, CAP-1 a CAP-7 |
| `.specs/docs-assembly/design.md` | Draft; superfícies, grafo, formato do prompt, Storybook 11 |
| `AGENTS.md` (raiz) | regras do repo e convenção de comentários |
| `apps/storybook/src/introduction/component-docs.mdx` | contrato de doc vigente (`:8`) |

Sete fases, de 0 a 6 (dono, 2026-12-01). Uma fase só começa quando o gate das fases de que ela depende passou. Gates e dependências além da Fase 0 são (proposed).

### Visão geral

| Fase | Objetivo | Depende de | Capacidade |
| --- | --- | --- | --- |
| 0 | Contrato da documentação | — | CAP-1 |
| 1 | Primitivos no formato vigente | 0 | CAP-2 |
| 2 | Patterns com grafo de composição validado | 0 | CAP-3, CAP-7 (começo) |
| 3 | Registry entrega peças e referência de montagem | 2 | CAP-4 |
| 4 | Blocks no formato vigente, auditados como exemplos por domínio | 2 (ADR 0012 já decidido: substituído por `ui-vocabulary`) | CAP-5 |
| 5 | Templates por domínio com decomposição de cima para baixo | 3, 4 | CAP-6 |
| 6 | Loop de aceitação (evals do system prompt) | 1, 2, 3, 5 | CAP-7 |

As Fases 1 e 2 podem correr em paralelo depois da Fase 0 (proposed): uma mexe em `primitives/`, a outra em `patterns/`.

### Fase 0 — Contrato da documentação

Guard-rail: nenhum código de produto muda; só `AGENTS.md`, a skill `storybook-write` e `.specs/`. Nada de commit ou push sem o dono pedir.

| Tarefa | Entrega | Pronto quando |
| --- | --- | --- |
| T0.1 | Proposta de emenda da convenção de JSDoc, decidida pelo dono: exigido (2026-12-01) | DC2 |
| T0.2 | `AGENTS.md` e skill `storybook-write` alinhados a `component-docs.mdx` (depois de T0.1) | DC1 |
| T0.3 | `requirements.md` e `design.md` aprovados pelo dono | DC3 |
| T0.4 | Pontos abertos do ADR 0012 levados ao dono | DC4 |
| T0.5 | Momento do Storybook 11 decidido e registrado em `design.md` §7 | DC5 |
| T0.6 | Este plano gravado | DC6 |

Gate da Fase 0:

- DC1 — `AGENTS.md`, a skill `storybook-write` e `component-docs.mdx` descrevem o mesmo contrato; nenhuma apresenta seis páginas, `Variants` ou as cinco páginas como formato atual.
- DC2 — decisão do dono sobre JSDoc registrada, e o texto da convenção a reflete.
- DC3 — `requirements.md` e `design.md` aprovados pelo dono; o status deixa de ser Draft só com a aprovação dele.
- DC4 — ADR 0012 com status decidido pelo dono: Accepted, Superseded, ou adiado com nota de quando volta. Fechado em 2026-12-01: Superseded por `ui-vocabulary`.
- Situação em 2026-12-01: DC1 a DC6 valem; a Fase 0 está fechada.
- DC5 — decisão do Storybook 11 registrada na spec, com o motivo.
- DC6 — este arquivo existe, com as sete fases, gates e dependências.

### Fase 1 — Primitivos no formato vigente

- Migrar os 51 primitivos que ainda têm `playground.stories.tsx` para um `<component>.stories.tsx` com `Doc` gerada, um componente por PR ou por lote (proposed).
- Por componente: JSDoc nas props públicas, `subcomponents` completo, stories só de teste com `['!dev', '!autodocs']`, remoção das cinco páginas.
- Uma checagem que falha quando uma prop pública declarada por um componente de `Primitives` não tem JSDoc (proposed).
- Uma checagem que falha quando um componente de `Primitives` ainda tem `playground.stories.tsx`, `layouts.stories.tsx`, `behavior.stories.tsx`, `usages.stories.tsx` ou `api-reference.mdx` (proposed).
- Ao fim, `component-docs.mdx` perde a seção das cinco páginas.

Gate: a checagem acima passa para `Primitives`; `storybook:test` verde no CI; nenhum primitivo sem descrição de prop pública.

### Fase 2 — Patterns com grafo de composição validado

- Migrar os patterns que ainda estão nas cinco páginas para o formato vigente (`Patterns/Records/RecordDialog` já migrou).
- Escrever o grafo de cada pattern no formato decidido (`design.md` §4.3).
- Criar `bun run composition:check` e incluí-lo em `bun run check`.
- Primeira versão do gerador do prompt de montagem (`design.md` §5), para patterns.

Gate: `composition:check` passa para 100% dos patterns; a checagem de formato da Fase 1 passa também para `Patterns`; o prompt de um pattern de referência (`records/dialog`) é gerado sem erro.

### Fase 3 — Registry entrega peças e referência de montagem

- `build-registry.ts` passa a incluir `assembly.graph` e `assembly.reference` (`design.md` §4.4).
- O CLI (`tc96 add`) entrega a referência no formato que o dono decidir.
- Teste do registry: instalar `record-dialog` num consumidor tc96-mono de exemplo escreve as dependências e a referência, e o resultado passa `typecheck` e os cinco checks.

Gate: o teste acima passa no CI; `verify:public-api` atualizado.

### Fase 4 — Blocks no formato vigente, auditados como exemplos por domínio

- Migrar cada block das páginas antigas (API Reference, Playground, Layouts, Stories, Usages) para um `<block>.stories.tsx` com a página `Doc` gerada: JSDoc em inglês no block e em toda prop pública que ele declara, partes em `subcomponents`, stories só de teste com `['!dev', '!autodocs']`, `parameters.docs.api` removido (dono, 2026-12-01).
- Cada block ganha grafo de composição e prompt de montagem, como os patterns da Fase 2.
- Classificar cada block por domínio (LawTech, FinTech, SaaS) e marcar o que é exemplo de montagem de um pattern.
- Cada block exemplo cita o grafo do pattern que ele monta.
- A aparência de status segue `ui-vocabulary` (`@tc96/ui/lib/vocabulary`), que substituiu o ADR 0012 (dono, 2026-12-01).

Gate: nenhum block nas páginas antigas (a checagem de formato da Fase 1 cobre `Blocks`); todo block passa `composition:check`; todo block exemplo passa `vocabulary:check` e `dates:check` sem exceção nova; cada um tem prompt de montagem gerado.

### Fase 5 — Templates por domínio com decomposição de cima para baixo

- Um template por domínio, construído sobre `Patterns/Page`.
- Cada template documenta a decomposição: página → blocks → patterns → primitivos, com o grafo de cada nível.
- Rever ADR 0004 (templates só no Storybook) e ADR 0005 (templates instaláveis), que divergem, e o ADR 0009 (Draft), que transformou templates instaláveis em blocks, antes de começar.

Gate: um template por domínio decidido pelo dono, com decomposição documentada e prompt gerado.

### Fase 6 — Loop de aceitação

- Conjunto de evals: um system prompt lê só a documentação e monta componentes e templates num consumidor tc96-mono limpo.
- Cada eval é julgada por `typecheck` e pelos cinco checks.
- Upgrade do Storybook para o 11 aqui (dono, 2026-12-01; motivo em `design.md` §7).

Gate: taxa de evals que passam igual ou maior que a meta de OBJ-1 (lacuna em `requirements.md`).

### Registro da execução

| Data | Fase | Nota |
| --- | --- | --- |
| 2026-12-01 | 0 | Spec e plano escritos como Draft. A convenção de JSDoc já fora emendada no commit `1e3f81f0` ("allowed"). |
| 2026-12-01 | 0 | Decisão 1 do dono: JSDoc exigido no componente e em toda prop pública que ele declara. Saiu a documentação que a contradizia: `AGENTS.md` (convenção, seção de docs, `parameters.docs.api`), `component-docs.mdx` (as cinco páginas deixam de ser formato de componente; saíram o trade-off das tabelas à mão e a nota de migração), `patterns/widgets/AGENTS.md` e a skill `storybook-write`. As cinco páginas ficam só para blocks e para componentes ainda não migrados. |
| 2026-12-01 | 0 | Decisões do dono: o leitor da documentação é sempre um agente de IA; os blocks passam ao formato de um arquivo com `Doc` gerada e JSDoc exigido, na Fase 4; as cinco páginas não valem para nenhum item novo, block incluído. `AGENTS.md` e `component-docs.mdx` atualizados. |
| 2026-12-01 | 0 | DC4: ADR 0012 substituído pela spec `ui-vocabulary` (dono). O arquivo só existia sem commit no checkout principal; a cópia com o status novo está nesta branch. |
| 2026-12-01 | 0 | DC5: Storybook 11 na Fase 6 (dono). DC3: spec e plano aprovados (dono, "finalize e abra pr"). Casos de avaliação da skill reescritos para o arquivo único. Fase 0 fechada. |
| 2026-12-01 | 1 | 51 primitivos migrados para o arquivo único com `Doc` gerada e JSDoc em todas as props públicas (~700 plays portados). `bun run docs:check` criado (formato legado, recursivo, + JSDoc), no `check`. Exceção: `date-picker` (não tem componente próprio; é Popover + Calendar + InputGroup só no Storybook — decide o dono). `component-docs.mdx` passou a restringir as cinco páginas aos blocks. Gates: typecheck do Storybook zerado, `docs: ok`, plays dos primitivos 1062/1062 locais (3 corrigidos: asserções durante animação/foco). |
| 2026-12-01 | 2 | 36 nós de pattern migrados para o arquivo único; grafo de composição escrito para os 22 patterns instaláveis. O arquivo é `composition.graph.json`, não `composition.json` como o §4.3 propunha: na raiz do pattern, `composition.json` colide com a pasta `composition/` na resolução do Bun e vazava `nodes`/`edges` como exports públicos (fecha parcialmente a lacuna do §4.3; o lugar segue sendo decisão do dono). `bun run composition:check` criado (nós = exports reais; arestas provadas por JSX nas stories ou por JSX em `args` do `component` do meta; referência = id real), no `check`; `composition: ok` com 8 arestas fracas em aviso. `bun run assembly:prompt <item>` gera o prompt do §5; o de `record-dialog` gerou completo com `story:source` real (gate da fase). Plays locais: records+collection 376/376 e surfaces/state verdes após 1 correção (menu de filtro); o resto da matriz é do CI. |
| 2026-12-01 | 2 | Decisões do dono ao fechar as Fases 1 e 2: `date-picker` vira pattern (pendente); `composition.graph.json` mantido; as 8 arestas fracas ficam como aviso; `AGENTS.md` de pattern cita só a arquitetura interna — correções anotadas em `tasks/0002-agents-md-internal-scope.md`. |
| 2026-12-01 | 2 | Recomendação aceita pelo dono: as 8 arestas fracas viraram fortes (stories de record-dialog, flow-inspector e list escrevem a montagem literalmente) e a aresta fraca passou a ser violação do `composition:check`. Exigir todas as arestas na story de referência ficou de fora: os três corpos do RecordDialog são alternativos e não cabem numa story só. Corrigido no PR #635 um play do properties (`CalendarPopoverPlacementWinsOverAlign`) que a migração quebrou ao repetir o decorator do meta em 74 stories. |
| 2026-12-01 | 3 | Entrega decidida pelo dono: `ASSEMBLY.md` em `<patterns>/<pattern>/`. O item do registry leva `assemblies` (grafo do pattern + grafos dos patterns que ele embarca + código da story de referência); o build gera a referência sem Storybook e falha quando ela importa um arquivo local; o `prepareItem` reescreve os imports da referência e o `from` dos nós para os aliases do consumidor; o `tc96 add` grava o `ASSEMBLY.md` com o mecanismo de conflito existente. As 22 referências foram reescritas como montagem literal e autocontida, sem ler `args` (a conversão story → componente transformava `args` em código que não compila). Gate: `test:consumer:registry` passou localmente — 22 `ASSEMBLY.md` instalados num consumidor com aliases próprios, nenhum `@tc96/` restante, as 22 referências compilam no `tsc` do consumidor; `test:registry` 129/129. `docs:check` e `composition:check` entraram no job de PR do CI (`tooling.yml`); o harness do consumidor segue só no job `release`. |
| 2026-12-02 | 4 | Os 203 blocks passaram ao arquivo único: uma story `Default` por block (mais as variações reais), dados por `args`, sem MSW, sem story de estado e sem `play`; JSDoc no block, no `shared/` do grupo e em todo membro de `*Props`. Cada block tem `composition.graph.json` com `domains` (dono, 2026-12-01: `lawtech`, `fintech`, `saas`, ou `shared` sozinho), o próprio block como primeiro nó e arestas provadas no código do block. `docs:check` cobre `Blocks` (formato e JSDoc) e `composition:check` cobre os blocks; os dois aceitam prefixo de pasta. `assembly:prompt` gera sem Storybook, para patterns e blocks, e `--all` gera os 225. Corrigido o `vocabulary:check` que falhava no `main` (`record-group-finance-4`). Os 7 plays de `application/stats/finance` foram apagados por decisão do dono (2026-12-02); os 21 de `data/finance` também foram apagados por decisão dele (2026-12-02); foram removidos os plays do RecordDialog financeiro (`behavior.stories.tsx` de 3.117 linhas) e os ~47 que ficavam dentro das stories de tasks. |
| 2026-12-02 | 4 | Decisão do dono: os testes dos blocks de stats e de `data/finance` são apagados (o contrato de block vence); o CI fica como está por ora. |
| 2026-12-02 | 5 | Telas escolhidas pelo dono: Processos (LawTech), Lançamentos (FinTech), Negócios (SaaS), em `apps/storybook/src/templates/<domínio>/<nome>/`, sobre `PageWithSidebar`, cada uma com `composition.graph.json` (template, `domains`, blocks montados) validado pelo `composition:check`. `assembly:prompt templates/<domínio>/<nome>` gera o prompt com a seção Decomposition (tela → blocks → patterns → ui, seguindo o grafo de cada peça) e o código da página como referência; `--all` gera 228. Gates: os sete checks, typecheck, axe e play dos três templates. Lacunas de blocks reveladas pelas telas: `RecordPreview7` espera outro formato de registro que a lista `Legal` (a página casa duas listas pelo id); `FinanceRecordDialog` não tem lançamento `fintech` (usado o `saas`); `StatsFinance` fixa `h3` nos cards (a página precisou de um `h2` oculto para a ordem de títulos); nenhuma prévia de block serve a um negócio de CRM (usado `RecordPreview3`, de tarefa, sem valor, contato e etapa); a navegação lateral só é clicável no texto do link. Segue falhando o play de `Templates/Contacts` (anterior a estas fases). |

| 2026-12-02 | 6 | Início. Merge no `main` dos PRs #637 (Fase 3, com as três correções que ficaram de fora do #635), #638 (Fase 4) e #639 (Fase 5). Storybook 10.5 -> 11.0.1 (decisão do dono: o upgrade abre a fase); o docgen novo do 11 fica desligado (`docgenServer: false`) para manter as descrições de props do Base UI, decisão do dono pendente; o build passou a exigir heap de 8 GB. Meta OBJ-1 decidida: 9 evals, no mínimo 8/9. Executor das evals construído (`bun run evals`), ensaiado com `--dry-run`; a execução real espera o aval do dono para o gasto de API. |
