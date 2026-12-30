# Tasks no `lemind`: a primeira capacidade a usar os blocks do pacote

- **Status:** aprovado pelo dono em 2026-12-30; etapa 1 em andamento
- **Date:** 2026-12-30
- **Origin:** pedido do dono em 2026-12-30 ("planeja nova migração (sugiro tasks)")
- **Decisão:** [ADR 0044](../adr/0044-blocks-as-a-dependency.md)
- **Muda no [plano do piloto](plan.md):** Tasks passa à frente de Auth. O diálogo de tarefas sai da fase 3 e vem para cá
- **Lido em:** `lemind`, `origin/main` `3fe63c0ee` de 2026-12-29

## Meta

A capacidade `tasks` do `apps/admin` monta o quadro e o diálogo de tarefas de `@tc96/ui`. O `lemind` não guarda mais nenhuma cópia desses dois blocks, e a tela não muda.

## Por que Tasks primeiro

| Fato | Fonte |
| --- | --- |
| Usa só dois blocks: `Tasks1` (lista, tabela e kanban) e `RecordDialogTasks1` (criar) | `apps/admin/src/features/tasks` |
| As 26 cópias que os dois usam são iguais às de hoje, sem uma linha de diferença além de import e formatação | comparação de 2026-12-30 com a `main` |
| Só 8 arquivos importam os blocks, todos dentro da feature | busca por `ui/blocks/` |
| Os wrappers já estão no lugar que o ADR pede: `TasksCollectionView` e `TaskRecordCreate`, em `features/tasks/components` | os dois arquivos |
| O app já depende de `@tc96/ui` e já importa o CSS do pacote | `apps/admin/package.json`, `src/styles/globals.css` |
| Nenhum export de pattern saiu depois da 0.43.0, a versão que o `lemind` usa | `public-api-exports.json`, 32 módulos |

Auth tinha dois impedimentos que Tasks não tinha: o `apps/web` não dependia de `@tc96/ui`, e faltava decidir o lugar de `AuthSplitLayout`. O índice de `auth` a exporta desde a onda 4.

## O que já é do app e fica

- A definição do quadro (`config/tasks-collection.ts`), que estende `tasks1Definition` com textos, colunas e filtros.
- As células próprias (`components/tasks-collection-parts.tsx`): prazo com SLA, criador, prioridade e status.
- O schema do diálogo (`config/task-record-dialog.ts`), que estende `recordDialogTasks1Schema`.
- A prévia e a página da tarefa, que já são montadas com patterns do pacote e não usam block.

## Etapas

### 1. Publicar `Tasks` aqui
- Entrada nova: `@tc96/ui/web/blocks/data`, com `Tasks1`, `Tasks2` e o que os índices deles já exportam.
- Data tem um índice só, com os grupos já publicados (dono, 2026-12-30; ADR 0044, D1). O `import()` aponta para um arquivo do app, não para o índice.
- `data` em `blockIndexes` e em `publishedBlocks`; o teste de bundle ganha `Tasks1`, com limite medido e sem Plate, Yjs nem React Flow.
- Pronto quando: `test:consumer:package`, `test:registry`, `blocks:check` e `public-api:check` passam.

### 2. Lançar a versão
- `bun run ui:version` em uma branch `chore/release-*`. O CI dela roda também o build e as stories com teste, que os PRs comuns pulam.
- O merge publica no npm pelo `publish.yml`. Precisa de um sim próprio do dono.
- Pronto quando: `@tc96/ui` está no npm com `web/blocks/data`.

### 3. Trocar no `lemind`, em um PR
- Worktree própria, a partir da `origin/main`: a cópia local está em `feat/campaigns-capability`, com mudanças de outra sessão.
- Subir `@tc96/ui` em `apps/admin` e `packages/ui` para a versão nova, no mesmo commit.
- Trocar o import nos 8 arquivos:

| De | Para |
| --- | --- |
| `@lemind/ui/blocks/data/tasks/tasks-1` (5 arquivos) | `@tc96/ui/web/blocks/data` |
| `@lemind/ui/blocks/records/record-dialog-tasks/record-dialog-tasks-1` (3 arquivos) | `@tc96/ui/web/blocks/records/record-dialog` |

- Apagar 17 arquivos, 1.174 linhas, de `packages/ui/src/blocks`: `data/tasks/` (11), `records/record-dialog-tasks/` (3) e `records/shared/record-dialog/task-{labels,schema-ui,types}.ts` (3).
- `data/shared/` fica: agenda, CRM, documentos, financeiro e jurídico ainda usam.
- Nenhuma mudança de texto, coluna, filtro ou layout.

### 4. Provar que nada mudou
- `bun run test:scope tasks --deps`, que lê também as 7 features que dependem de Tasks. São 20 arquivos de teste com `task` no nome.
- `bun run typecheck`, `bun run lint` e `bun fmt --check`.
- As jornadas de Tasks do Playwright, e a tela antes e depois: lista, kanban, diálogo de criar e celular.
- O tamanho do JavaScript da rota de tarefas, antes e depois. Meta: até 5% de diferença.
- Busca por `blocks/data/tasks` e `record-dialog-tasks` sem resultado fora de `docs/runs`.

### 5. Medir e seguir
- Registrar: arquivos e linhas a menos, tempo de lint, o que quebrou ao subir a versão e se alguma prop faltou.
- Com o resultado, confirmar a ordem do resto: Auth, depois Records por assunto.

## Riscos

| Risco | O que fazer |
| --- | --- |
| Subir a versão muda telas de outras features, que usam os patterns do mesmo pacote | Commit separado para a versão, com os testes do admin, antes de trocar os imports |
| Duas cópias dos tipos ao mesmo tempo, a do kit e a do pacote | Trocar os 8 arquivos no mesmo commit |
| Outra sessão mexe em `packages/ui` ao mesmo tempo | Conferir PRs abertos do `lemind` antes de começar |

## Not verified

- O tamanho da rota no build real do `lemind`.
- Se as jornadas do Playwright cobrem o kanban e o diálogo: só vi que elas existem em `apps/playwright/src/tasks`.
- O efeito da versão nova nas outras features: nenhum nome saiu dos patterns, mas o comportamento não foi comparado.
