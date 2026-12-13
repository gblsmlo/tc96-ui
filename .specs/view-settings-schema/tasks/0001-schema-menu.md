# Plano: menu de exibição a partir de um schema (`view-settings-schema`)

- **Status:** Accepted (dono, 2026-12-05)
- **Design:** `.specs/view-settings-schema/design.md`
- **Branch:** `feat/view-settings-schema` (própria, a partir de `feat/view-settings-full-menu`)
- **Execução:** subagents Sonnet, um por tarefa, em sequência; a sessão principal revisa o diff de cada tarefa antes da próxima. O consumidor (Lemind) fica fora deste plano.

## T1. Funções puras

- `packages/ui/src/patterns/view-settings/lib/view-settings-schema.ts` (React-free): tipos do schema e do valor (design §5.1, §5.2), `defineViewSettings` com validação, `resolveViewSettingsLayout`, `defaultViewSettingsValue`, `countActiveFilters`, `isViewSettingsModified`, `clearViewSettingsFilters`, `resetViewSettings`, `snapshotViewSettings`, `restoreViewSettings`.
- Testes `view-settings-schema.test.ts` ao lado: cada invariante de §6 (schema e funções puras), ida e volta por `JSON.stringify`, igualdade sem ordem, valor por layout, migração de snapshot.
- Pronto quando: `bun test packages/ui/src/patterns/view-settings`, Biome e `typecheck` passam.

## T2. Componente e hook

- Mapa de ícones da moldura em `@tc96/primitives/lib/vocabulary` e a resolução de nome e de `appearance`.
- `ViewSettingsMenu` novo (design §5.3) sobre `ViewSettings`, `ViewSettingsSubmenu`, o submenu de múltipla escolha e o grupo de campos; `useViewSettingsState` (§5.4). Remove `defineViewSettingsSubmenu` e a API antiga.
- Exports em `components/index.ts`, JSDoc em todo export e prop pública, `public-api-exports.json` regenerado, `AGENTS.md` da pasta (`Map`, `Invariants`).
- Pronto quando: Biome, `typecheck`, `docs:check`, `boundaries:check`, `public-api:check`, `vocabulary:check` passam.

## T3. Stories

- `Default` com um schema escrito como `schema-ui.ts` do Storybook e o hook, no lugar dos `useState`; `InlineModeTabs` e `StackedModeTabs` com o mesmo conteúdo.
- `play` de teste: os três tipos de item e os campos, troca de layout (Kanban com Prioridade e Status, e o valor de cada layout guardado), opções em tempo de execução com `loading`, limpar, redefinir, contagem no gatilho, ordem sem efeito em "Redefinir".
- Pronto quando: `bunx vitest run --project=storybook src/patterns/view-settings src/patterns/collection-toolbar` passa.

## T4. Blocks do escopo

- Um por vez: `data/tasks` (`tasks-schema-ui.ts`), `data/documents` (`documents-schema-ui.ts`), `data/projects` (`projects-tasks-schema-ui.ts`, `projects-queue-schema-ui.ts`), cada toolbar usando `ViewSettingsMenu`.
- Ordenação com direção como `single`; colunas da tabela como grupo de campos; o block liga o valor à tabela.
- `composition.graph.json` de cada block atualizado; stories e plays dos blocks passando.
- Pronto quando: Biome, `typecheck`, `storybook:typecheck`, `composition:check`, `vocabulary:check`, `dates:check` e as plays dos blocks tocados passam.
