---
capability: docs-assembly
plan: 0002
owner: dono
status: Draft (anotado para correção; dono, 2026-12-01)
date: 2026-12-01
issue: none
inputs: AGENTS.md (raiz, linhas 80-81); packages/ui/src/patterns/**/AGENTS.md (34 arquivos)
---

### Decisão

O `AGENTS.md` de um pattern cita só a arquitetura interna do pattern: as pastas dele, a direção dos imports entre elas, os invariantes, o contrato `data-*` e as exceções de estilo que ele mesmo declara. Não cita o que é escopo de arquitetura externa (dono, 2026-12-01).

Conta como externo: páginas, nós e arquivos do Storybook (`apps/storybook/...`, `Patterns/...`, `Behavior`, `Playground`, `Layouts`, `Usages`, `Variants`, "six pages"), outras camadas e apps (`blocks/`, `apps/example`, `packages/registry`, `packages/themes`), docs e specs do repo (`docs/architecture/`, `docs/accessibility.md`, `.specs/`) e scripts e comandos do repo (`scripts/`, `bun run ...`).

### Conflito com o `AGENTS.md` raiz

`AGENTS.md:80-81` exige, em todo `AGENTS.md` de pattern, as seções `Dependents` ("code outside the pattern that imports it by file path"), `Verify` ("the commands") e `Pointers`. As três são escopo externo pela decisão acima. A correção começa por aí: o template e a regra das linhas 80-81 passam a pedir só o interno, e `properties/AGENTS.md` (a referência) é o primeiro a mudar.

[GAP: onde passa a morar o que sai dos `AGENTS.md` de pattern (quem importa o pattern por caminho, os comandos de verificação) — decides: o dono]

### Inventário (gerado em 2026-12-01, 358 citações externas)

Número da linha de cada citação, por categoria. As linhas citam o estado da branch `feat/docs-assembly-phase-1-2`.

| Arquivo | Citações | Linhas por categoria |
| --- | --- | --- |
| `action-bar/AGENTS.md` | 7 | Scripts e comandos do repo: 33, 38, 39; Storybook: 40, 43; Docs e specs do repo: 47, 48 |
| `calendar/AGENTS.md` | 11 | Scripts e comandos do repo: 21, 55, 56, 58; Storybook: 27, 43, 57, 63; Docs e specs do repo: 61, 67, 69 |
| `charts/AGENTS.md` | 6 | Outras camadas e apps: 18; Storybook: 39, 41, 44; Scripts e comandos do repo: 40; Docs e specs do repo: 48 |
| `chat/assistant/AGENTS.md` | 9 | Outras camadas e apps: 23, 56; Docs e specs do repo: 47, 64, 65; Scripts e comandos do repo: 54, 55; Storybook: 57, 60 |
| `chat/chats-panel/AGENTS.md` | 11 | Outras camadas e apps: 22, 71; Storybook: 23, 72, 75; Scripts e comandos do repo: 60, 69, 70; Docs e specs do repo: 62, 79, 80 |
| `checklist/AGENTS.md` | 9 | Docs e specs do repo: 15, 102, 103; Outras camadas e apps: 20; Scripts e comandos do repo: 87, 92, 93; Storybook: 95, 98 |
| `collection/AGENTS.md` | 13 | Docs e specs do repo: 9; Outras camadas e apps: 74, 96; Scripts e comandos do repo: 84, 157, 158, 160, 161; Storybook: 98, 102, 127, 133, 162 |
| `collection-pagination/AGENTS.md` | 8 | Docs e specs do repo: 17, 47; Outras camadas e apps: 18; Scripts e comandos do repo: 33, 38, 39; Storybook: 40, 43 |
| `data-grid/AGENTS.md` | 12 | Docs e specs do repo: 13, 153, 154; Scripts e comandos do repo: 22, 112, 138, 144, 145, 147; Storybook: 23, 24, 146 |
| `data-table/AGENTS.md` | 15 | Scripts e comandos do repo: 20, 22, 68, 73, 74, 76; Outras camadas e apps: 21; Storybook: 23, 36, 42, 75, 81; Docs e specs do repo: 79, 85, 87 |
| `editable/AGENTS.md` | 12 | Docs e specs do repo: 12, 78, 97, 98; Outras camadas e apps: 20; Scripts e comandos do repo: 81, 86, 87, 88, 89; Storybook: 90, 93 |
| `flow/canvas/AGENTS.md` | 14 | Scripts e comandos do repo: 19, 53, 61, 62, 64, 69; Outras camadas e apps: 24, 25; Docs e specs do repo: 55, 73, 75; Storybook: 63, 67, 74 |
| `flow/inspector/AGENTS.md` | 10 | Docs e specs do repo: 3, 53, 70, 71; Outras camadas e apps: 23; Scripts e comandos do repo: 55, 61, 62; Storybook: 63, 66 |
| `flow/step-library/AGENTS.md` | 9 | Outras camadas e apps: 22; Scripts e comandos do repo: 48, 56; Storybook: 54, 55, 59; Docs e specs do repo: 63, 64, 65 |
| `gallery/AGENTS.md` | 9 | Scripts e comandos do repo: 17, 38, 39, 41; Storybook: 40, 46; Docs e specs do repo: 44, 50, 52 |
| `kanban/AGENTS.md` | 9 | Scripts e comandos do repo: 20, 50, 51, 53; Storybook: 52, 58; Docs e specs do repo: 56, 62, 64 |
| `kanban-card/AGENTS.md` | 9 | Outras camadas e apps: 19; Scripts e comandos do repo: 20, 39, 40; Storybook: 33, 41, 44; Docs e specs do repo: 48, 49 |
| `list/AGENTS.md` | 8 | Outras camadas e apps: 18; Storybook: 42, 45, 48, 53; Scripts e comandos do repo: 43, 44; Docs e specs do repo: 52 |
| `list-view/AGENTS.md` | 12 | Scripts e comandos do repo: 17, 18, 47, 52, 53, 55; Storybook: 44, 54, 60; Docs e specs do repo: 58, 64, 66 |
| `page/AGENTS.md` | 11 | Storybook: 3, 40, 44, 47, 52; Outras camadas e apps: 18; Docs e specs do repo: 19, 51; Scripts e comandos do repo: 41, 42, 43 |
| `properties/AGENTS.md` | 20 | Outras camadas e apps: 24, 126; Storybook: 69, 74, 104, 106, 123, 128, 130; Scripts e comandos do repo: 77, 109, 116, 117, 118, 119, 121, 122; Docs e specs do repo: 110, 134, 135 |
| `records/dialog/AGENTS.md` | 15 | Outras camadas e apps: 19; Storybook: 21, 41, 60, 94, 95, 98, 103; Scripts e comandos do repo: 82, 91, 92, 93; Docs e specs do repo: 86, 102, 104 |
| `records/group/AGENTS.md` | 16 | Outras camadas e apps: 30, 31, 33, 167; Storybook: 58, 86, 107, 146, 168, 171, 173; Scripts e comandos do repo: 160, 165, 166; Docs e specs do repo: 177, 178 |
| `records/preview/AGENTS.md` | 11 | Outras camadas e apps: 24, 25; Storybook: 34, 62, 65; Scripts e comandos do repo: 54, 60, 61; Docs e specs do repo: 55, 69, 70 |
| `rich-text-editor/AGENTS.md` | 14 | Storybook: 24, 43, 87, 97, 100; Outras camadas e apps: 25, 26, 31; Scripts e comandos do repo: 27, 89, 95, 96; Docs e specs do repo: 104, 105 |
| `stats/AGENTS.md` | 8 | Outras camadas e apps: 17, 18; Storybook: 41, 43, 46; Scripts e comandos do repo: 42; Docs e specs do repo: 50, 51 |
| `status-list/AGENTS.md` | 7 | Outras camadas e apps: 20; Docs e specs do repo: 31, 48; Scripts e comandos do repo: 39, 40; Storybook: 41, 44 |
| `surfaces/settings/AGENTS.md` | 9 | Outras camadas e apps: 19, 60; Scripts e comandos do repo: 49, 58, 59; Storybook: 61, 64; Docs e specs do repo: 68, 69 |
| `surfaces/state/AGENTS.md` | 7 | Scripts e comandos do repo: 36, 42, 43; Storybook: 44, 47; Docs e specs do repo: 51, 52 |
| `toolbar/AGENTS.md` | 10 | Outras camadas e apps: 16, 18; Storybook: 33, 45, 48; Scripts e comandos do repo: 37, 43, 44; Docs e specs do repo: 52, 53 |
| `view-settings/AGENTS.md` | 10 | Docs e specs do repo: 18, 56; Outras camadas e apps: 19; Storybook: 26, 36, 49, 52; Scripts e comandos do repo: 42, 47, 48 |
| `view-switcher/AGENTS.md` | 8 | Outras camadas e apps: 16, 17; Scripts e comandos do repo: 34, 39, 40; Storybook: 41, 44; Docs e specs do repo: 48 |
| `widgets/AGENTS.md` | 10 | Storybook: 15, 31, 80, 83; Outras camadas e apps: 23; Scripts e comandos do repo: 71, 78, 79; Docs e specs do repo: 87, 88 |
| `wizard/AGENTS.md` | 9 | Outras camadas e apps: 22, 62; Scripts e comandos do repo: 50, 60, 61; Storybook: 63, 66; Docs e specs do repo: 70, 71 |

### Pronto quando

- `AGENTS.md:80-81` descreve um template só com o interno.
- Nenhum `AGENTS.md` de pattern cita um caminho, página ou comando fora da pasta do pattern.
- Uma checagem (proposed: uma regra a mais em `bun run docs:check`) falha quando um `AGENTS.md` de pattern volta a citar escopo externo.

### Outras correções anotadas

| Item | Decisão | Situação |
| --- | --- | --- |
| `date-picker` | Vira pattern (dono, 2026-12-01): sai de `Primitives`, ganha pasta em `packages/ui/src/patterns/`, componente com JSDoc, item no registry, `composition.graph.json` e um arquivo de stories único | pendente; enquanto isso fica na exceção de `scripts/docs-format-exceptions.json` |
| Nome do grafo | `composition.graph.json` mantido (dono, 2026-12-01) | feito |
| 8 arestas fracas do `composition:check` | Viraram fortes; a aresta fraca passou a ser violação (dono, 2026-12-01) | feito |
| `packages/ui/src/blocks/AGENTS.md` (61 KB) | Descreve as páginas antigas dos blocks (controles, Usages, States, timers de story) e cita escopo externo | pendente; mesma regra dos `AGENTS.md` de pattern |
| JSDoc dos patterns | `docs:check` não cobre `packages/ui/src/patterns`; a regra útil cobre só o que o `index.ts` de cada pattern exporta (898 lacunas contando também os internos) | pendente (proposed) |
