# Design: Documentação como superfície de montagem (`docs-assembly`)

- **Status:** Approved (dono, na conversa de 2026-12-01: "finalize e abra pr" ao fechar a Fase 0). Os itens marcados `(proposed)` e as lacunas restantes continuam esperando a decisão dele, na fase que os usa.
- **Date:** 2026-12-01
- **Origin:** conversa do dono em 2026-12-01 (ver [`requirements.md`](requirements.md))
- **Plano:** [`tasks/0001-phased-plan.md`](tasks/0001-phased-plan.md)
- **Convenção:** o que o dono decidiu está escrito sem marca. O que o texto propõe leva `(proposed)`. O que ninguém decidiu é uma lacuna `[GAP: ... — decides: ...]`. Os nomes de código ficam em inglês.

## 1. Resumo

O agente montador lê quatro superfícies, cada uma com uma pergunta: a página `Doc` gerada (que peças e props existem), `story:source` (como fica o código pronto), o grafo de composição do pattern (que parte entra em qual) e o prompt de montagem (o que montar, com que regras e como provar). As três primeiras já existem ou nascem do código; o prompt as junta num texto que o Storybook entrega. O registry passa a levar o grafo e a referência junto com o código (Fase 3).

## 2. Objetivos e não objetivos

### Objetivos

- Toda informação que o agente precisa sai de uma superfície gerada ou validada por script, nunca de texto solto que pode envelhecer.
- Cada superfície responde a uma pergunta; nenhuma repete a outra.
- O resultado do agente é julgado só por `typecheck` e pelos cinco checks.

### Não objetivos

- Documentar regras de manutenção do repo para o agente montador: elas ficam no `AGENTS.md` raiz e nos `AGENTS.md` de pattern.
- Substituir o Storybook MCP por um servidor próprio.

## 3. O que consome

| Fonte | O que dá | Situação em 2026-12-01 |
| --- | --- | --- |
| `<component>.stories.tsx` + página `Doc` | stories por `args`, partes em `subcomponents`, props com descrição em JSDoc | 9 componentes (`component-docs.mdx:8`) |
| `react-docgen-typescript` em `.storybook/main.ts` | a tabela de props, inclusive as descrições do Base UI | configurado (`apps/storybook/.storybook/main.ts:32-45`) |
| `@storybook/addon-mcp` | servidor MCP em `/mcp`, com `docs-list` e `storybook-story-preview`, lido de um manifesto de componentes | `^10.6.1` declarado, 10.6.9 resolvido (`apps/storybook/package.json:34`) |
| `bun run story:source <id>` | a story como componente pronto, com imports, helpers e dados | `scripts/story-source.ts`, `scripts/story-component.ts` |
| `index.ts` de cada pattern e `docs/architecture/public-api-exports.json` | a lista do que pode ser importado | `bun run verify:public-api` |
| Registry | os arquivos do item, seguindo os imports a partir do barrel | `packages/registry/src/build-registry.ts:110-180`; nenhum markdown, grafo ou prompt |

## 4. O que fornece: a superfície legível por máquina

### 4.1 Página `Doc` gerada (peças e props)

Contrato vigente de `component-docs.mdx:8`: um `<component>.stories.tsx` titulado `<Layer>/<Component>`, `component` e `subcomponents` no meta, a primeira story é o estado padrão, descrições de props em JSDoc do componente. Para o agente, a página é lida pelo MCP, não pelo HTML.

Invariantes:

- toda prop pública que o componente declara tem JSDoc em inglês, fonte única da descrição; uma prop repassada do Base UI mantém a descrição dele (dono, 2026-12-01);
- toda parte exportada pelo componente está em `subcomponents` (proposed);
- uma story só de teste leva `tags: ['!dev', '!autodocs']` e não entra no manifesto que o agente lê (proposed).

### 4.2 `story:source` (código de referência)

Já é a fonte de código copiável (`AGENTS.md`, "Visual work"): o snippet do MCP perde helpers, dados e imports. O prompt de montagem embute a saída de `story:source` da story de referência, nunca o snippet do MCP.

Invariante (proposed): toda story citada como referência num grafo ou prompt passa por `story:source` sem erro; checado pelo script da Fase 2.

### 4.3 Grafo de composição por pattern

Cada pattern declara que parte entra em qual. Formato (proposed): um arquivo `composition.json` na pasta do pattern, ao lado do `index.ts`:

```json
{
  "pattern": "records/preview",
  "nodes": [
    { "id": "RecordPreview", "from": "@tc96/ui/patterns" },
    { "id": "RecordGroup", "from": "@tc96/ui/patterns" }
  ],
  "edges": [
    { "parent": "RecordPreview", "child": "RecordGroup", "slot": "children", "cardinality": "many" }
  ],
  "reference": "patterns-records-preview--default"
}
```

- `nodes`: exports do `index.ts` do pattern ou de `@tc96/ui/<component>`.
- `edges`: `parent` aceita `child` em `slot` (`children` ou o nome de uma prop), com `cardinality` `one` ou `many`; uma aresta `provider` diz que `child` exige `parent` acima dele (proposed).
- `reference`: id da story que mostra a montagem completa.

Validação (proposed, Fase 2): `bun run composition:check` falha quando um nó não é export real (lido do `index.ts`), quando uma aresta não aparece como aninhamento JSX em nenhuma story do pattern (lido pela mesma AST de `story:source`), ou quando `reference` não existe.

O grafo é declarado e validado, não derivado só do código: os imports dizem quem depende de quem, mas não que parte o consumidor coloca dentro de qual; o aninhamento das stories prova a aresta sem inventá-la (proposed).

Decidido pelo dono em 2026-12-01: o grafo fica em `composition.graph.json`, ao lado do `index.ts`. O nome `composition.json` foi descartado porque, na raiz do pattern, o Bun resolve `./composition` para o JSON antes da pasta `composition/` e publicava `nodes` e `edges` como exports. Uma aresta só passa quando alguma story escreve a parte filha dentro da pai (ou a passa por `args` do `component` do meta); a aresta fraca, presente só dentro de um auxiliar, é violação (dono, 2026-12-01).

### 4.4 Registry com referência de montagem (Fase 3)

O item continua sendo montado pelos imports (`build-registry.ts:110-180`) e passa a levar (proposed):

- `assembly.graph`: o `composition.json` do pattern e o dos patterns que ele importa, para o agente ver a cadeia (RecordGroup dentro de RecordPreview);
- `assembly.reference`: a saída de `story:source` da story de referência, com os imports reescritos para os aliases do `components.json` do consumidor.

Decidido pelo dono em 2026-12-01: o consumidor recebe a referência como arquivo, `<patterns>/<pattern>/ASSEMBLY.md`, gravado pelo `tc96 add` junto do código instalado, com as partes e seus imports, as arestas de cada grafo e o código da referência. Um `ASSEMBLY.md` editado pelo consumidor é preservado numa reinstalação, salvo se ele aprovar a troca.

O item leva `assemblies: [{ item, graphs, reference: { story, code } }]`. O `build-registry.ts` gera o código da referência sem servidor, com o mesmo `storySnippets` do `story:source`, e falha quando ele ainda importa um arquivo local das stories: a referência precisa ser autocontida, porque o consumidor não tem esses arquivos. O `prepareItem` reescreve os imports da referência e o `from` de cada nó para os aliases do consumidor. Não verificado: se o schema `registry-item.json` do shadcn, que o item declara, aceita a chave `assemblies`.

### 4.5 Templates por domínio (Fase 5)

Um template é a tela inteira que só existe no Storybook (ADR 0004; ADR 0009 em Draft), montada sobre `PageWithSidebar` ou `PageWithoutSidebar` de `Patterns/Page`. O dono escolheu em 2026-12-02 um por domínio: Processos (LawTech), Lançamentos (FinTech) e Negócios (SaaS).

Desenho (proposed):

- Pasta `apps/storybook/src/templates/<domínio>/<nome>/`, com `<nome>-template.tsx` (a página, que recebe os dados prontos por props e guarda só estado de interface), `<nome>.stories.tsx` (`Templates/<Domínio>/<Nome>`, uma story) e `composition.graph.json`.
- O grafo do template tem `template`, `domains`, o próprio template como primeiro nó (`from: "./<nome>-template"`), o shell de página e cada block que a tela monta. `bun run composition:check` prova as arestas contra o código do template, como faz com os blocks.
- A decomposição tela → blocks → patterns → primitivos não é escrita à mão: cada block e cada pattern já tem o próprio grafo, e `bun run assembly:prompt templates/<domínio>/<nome>` os encadeia numa seção `Decomposition`. A referência do prompt de um template é o código da própria página, que é o que se copia.

[GAP: ADR 0009 continua Draft e o 0005 segue Accepted, embora o código já siga o 0009 (não existe `packages/templates`; o `AGENTS.md` diz que template nunca é instalado) — decides: o dono, ao revisar o 0009 e marcar o 0005 como substituído]

## 5. O formato do prompt que o Storybook fornece

Um prompt por componente, pattern, block ou template, gerado das superfícies de §4, nunca escrito à mão (proposed). Seções, nesta ordem:

```md
# Assemble <Name>

## Goal
<one sentence: what the result renders; from the component JSDoc>

## Target
Layout tc96-mono. Imports: @tc96/ui/<component>, @tc96/ui/patterns, @tc96/utils (cn).
<aliases read from the consumer's components.json when present>

## Parts
<table: part, import, required props with type and description; from the Doc manifest>

## Composition
<edges of the graph as "Parent > Child (slot, cardinality)"; from composition.json>

## Rules
- Controlled: data comes through props; no fetch, filter, sort or persistence.
- No CSS, tokens or theme; layout classes only, merged with cn.
- Status, priority and property icons, tones and labels from @tc96/ui/lib/vocabulary.
- Dates through @tc96/ui/helpers/date; never Intl.DateTimeFormat.
- Imports go down: blocks -> patterns -> ui -> utils.

## Reference
<story:source output of the reference story>

## Acceptance
bun run typecheck
bun run check:ui-registry && bun run boundaries:check && bun run overrides:check && bun run vocabulary:check && bun run dates:check
```

Entrega (proposed): um botão `Copy assembly prompt` na página `Doc` e o mesmo texto pelo MCP. Se o `addon-mcp` não aceitar uma ferramenta própria, o prompt vira uma story-documento lida por `docs-list` (ver §9).

As regras de `## Rules` saem de uma lista única no repo, a mesma que os cinco checks aplicam, para o prompt não divergir dos scripts (proposed).

### 5.1 Loop de aceitação (Fase 6)

Meta do dono (2026-12-02): 9 evals, três por domínio (um pattern, um block, uma tela), com no mínimo 8/9 aprovadas (OBJ-1).

Desenho (proposed), em `scripts/evals/` (`bun run evals`):

- `cases.ts` declara cada caso: domínio, nível, o pedido em pt-BR, os itens cuja documentação o modelo recebe (os prompts de `assembly:prompt`, inclusive os de template) e os itens que o `tc96 add` instala no consumidor.
- `run-evals.ts` monta um consumidor tc96-mono limpo, instala os itens, envia a cada caso o pedido mais a documentação ao modelo (Claude Opus 5.5 por padrão, esforço `high`, streaming, fallback do servidor para recusas) e julga o arquivo devolvido no consumidor: `tsc` só nos diagnósticos desse arquivo, sem `Intl` de datas, sem `fetch`, sem import relativo para fora e sem `@tc96/` quando os aliases do consumidor diferem. Escreve um relatório com aprovado ou reprovado por caso, o total contra OBJ-1 e o uso de tokens.
- `--dry-run` gera os prompts sem chamar a API; a execução real gasta API e só roda com o aval do dono.

## 6. Decisões de fronteira

| Decisão | Motivo |
| --- | --- |
| O agente nunca lê o código-fonte do repo do tc96-ui | o critério de pronto é "lendo só a documentação" (dono, 2026-12-01) |
| O leitor de toda superfície é um agente, inclusive nos blocks | o consumidor não copia e cola: pede a um agente que entenda como montar (dono, 2026-12-01) |
| Código de referência só por `story:source` | o snippet do MCP perde helpers, dados e imports (`AGENTS.md`) |
| O prompt é gerado, não escrito | texto escrito à mão envelhece; o gerado é testado pelas evals |
| O grafo é validado contra as stories | um grafo sem prova repete o problema das fontes desatualizadas |

## 7. Momento do upgrade para o Storybook 11

Decidido pelo dono em 2026-12-01: o upgrade é feito na Fase 6, no começo do loop de evals, como proposto.

Motivos:

- As Fases 1 a 5 dependem do comportamento atual da página `Doc` (o `DocsPage` próprio em `.storybook/docs-page.tsx` e o `react-docgen-typescript` configurado em `main.ts`); trocar a versão no meio da migração de 51 primitivos mudaria a base sob os componentes já migrados.
- O que o 11 pode trazer para o agente (manifesto, MCP) só é medido pelas evals, que nascem na Fase 6; ali o ganho vira número.
- O que o 11 muda não foi verificado nesta fase (ver §9).


## 8. Alternativas

| Alternativa | Por que perdeu |
| --- | --- |
| Manter as cinco páginas e gerar o prompt delas | o MDX da API Reference é escrito à mão e não é lido pelo docgen; o formato já foi substituído (dono, 2026-12-01) |
| Grafo derivado só dos imports | imports mostram dependência, não que parte entra em qual (proposed) |
| Mandar o `AGENTS.md` do pattern como referência ao consumidor | ele fala com quem mantém o repo (pastas, scripts, exceções), não com quem monta (proposed) |
| Servidor MCP próprio | duplica o `addon-mcp` já instalado; só se o addon não aceitar o prompt (proposed) |

## 9. Não verificado

- Se o `addon-mcp` 10.6.9 aceita uma ferramenta própria (para entregar o prompt): os nomes `docs-list`, `storybook-story-preview` e `get-storybook-story-instructions` foram vistos no `dist` do pacote; a extensão não foi testada.
- O que o Storybook 11 muda em autodocs, docgen e no `addon-mcp`.
- Se o manifesto que o MCP lê já exclui as stories marcadas `!autodocs`.

## 10. Lacunas

- Fechadas em 2026-12-01: formato e lugar do grafo (§4.3) e como a referência chega ao consumidor (§4.4), ambas pelo dono.
