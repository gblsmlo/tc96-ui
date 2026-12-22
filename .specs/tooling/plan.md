# Tooling, scripts e testes: plano

- **Status:** aprovado pelo dono em 2026-12-22; fase 1 entregue no PR; fases 2 a 4 não iniciadas.
- **Date:** 2026-12-22
- **Origin:** pedido do dono em 2026-12-22: entender os scripts e tasks do projeto, cortar o que se repete ou não tem escopo e testar o que é valor para o produto.
- **Issue:** [#961](https://github.com/gblsmlo/tc96-ui/issues/961)
- **Base:** `main` em `21810e00`.

## O que é valor

O produto é o pacote `@tc96/ui` e a CLI que instala blocks e themes. Um teste ou script fica no repositório quando protege um destes pontos:

| # | Valor | Prova |
|---|---|---|
| V1 | O componente funciona na tela e é acessível | stories com play e axe |
| V2 | O pacote e a CLI instalam e compilam fora do repositório | `test:consumer:*`, `pack:check` |
| V3 | A API pública não quebra sem aviso | `public-api:check` |
| V4 | A lógica pura está certa: collection, datas, schemas, CLI | `bun test` |
| V5 | As camadas e as regras de código são respeitadas | lint, types e checagens próprias |

O que não protege nenhum deles sai.

## Auditoria

Lido no código, medido por busca e por execução em 2026-12-22.

| # | Achado | Onde | Fase |
|---|---|---|---|
| T1 | As stories só rodam em `chore/release-*` ou à mão; a última execução verde é de 2026-11-26 | `.github/workflows/storybook.yml:31` | 2 |
| T2 | A execução manual de 2026-12-22, em `feat/app-shell-pattern`, teve 8 falhas: toolbar, contacts, stats-6 e dashboard-4 | run do workflow Storybook | 2 |
| T3 | A publicação do `@tc96/ui` não roda testes unitários nem stories | `.github/workflows/publish-ui.yml` | 2 |
| T4 | O teste da instalação pela CLI só roda no release | `.github/workflows/tooling.yml:98` | 2 |
| T5 | Os 14 arquivos de teste de `scripts/` não rodam em nenhum script nem workflow: 181 passam, 1 falha | `scripts/*.test.ts` | 1 |
| T6 | A falha é real: `mounts-collection` procura os layouts em `@tc96/primitives/`, e eles estão em `@tc96/patterns`. O `domains:check` passa sem checar a regra | `scripts/check-domains.ts:876` | 1 |
| T7 | 5 arquivos de teste de `action-bar` e `layout-shared` ficam fora da lista manual (38 testes, todos passam) | `scripts/test-patterns.ts` | 1 |
| T8 | `test:themes` e as checagens de vocabulary, dates, domains, blocks, skills e themes não rodam em PR | `.github/workflows/` | 1 |
| T9 | Os benchmarks somam 2.579 linhas de código e 2.534 de resultados. Os seis de layout não rodam em workflow; `bench:views` roda no release, sem meta. A comparação já falha em `list` e `calendar` | `scripts/bench/`, `scripts/bench-views.ts` | 3 |
| T10 | `test:scope` tem 500 linhas, boa parte para cronometrar o modo watch | `scripts/test-scope.ts` | 3 |
| T11 | 13 testes de blocks repetem a regra "sem React" do `domains:check`, e procuram um caminho que não existe mais (`@tc96/ui/lib/vocabulary`) | `packages/blocks/src/data/*/*definition.test.ts` | 3 |
| T12 | São 57 scripts na raiz. `check`, `ci:static` e os workflows têm cada um a sua lista, e elas divergem | `package.json` | 4 |
| T13 | `dates`, `motion` e `vocabulary` têm cada um a sua cópia da busca e das exceções | `scripts/check-*.ts` | 4 |
| T14 | A preparação do ambiente está copiada em 8 jobs | `.github/workflows/` | 4 |
| T15 | `ci:affected` só imprime um aviso, com o `tc96-affected` do ci-kit já instalado | `package.json` | 4 |
| T16 | `docs/TESTING.md` ainda é o template vazio | `docs/TESTING.md` | 4 |

Não verificado: `kanban` e `data-grid` passaram de 55 s na comparação completa. Só a montagem foi conferida, sem piora.

## Fases

Um PR por fase, salvo onde a fase diz outra coisa.

| Fase | Entrega | Depende de |
|---|---|---|
| 1. Proteções | T5 a T8 | — |
| 2. Stories e publicação | T1 a T4 | — |
| 3. Remoção | T9 a T11 | 1 |
| 4. Uma lista só | T12 a T16 | 1, 3 |

### Fase 1: proteções

- `mounts-collection` passa a reconhecer `@tc96/patterns`, e o que ela acusar é corrigido ou vira exceção com motivo.
- Os testes de `scripts/` e o `test:themes` entram no `unit.yml`.
- `test:patterns` descobre as pastas com teste, sem lista manual (#785). Os `AGENTS.md` que citam a lista mudam junto.
- As checagens que faltam entram no job `static`.

Pronto quando: todo `*.test.ts(x)` do repositório roda uma vez no CI, e a #839 pode ser fechada ou tem o que resta escrito nela.

### Fase 2: stories e publicação

- Primeiro as falhas: #911, #912, #913 e as que uma execução na `main` ainda mostrar.
- As stories rodam em todo PR que muda o que elas desenham (#895), só no tema claro. Os dois temas rodam na `main` e antes de publicar.
- A instalação pela CLI roda nos PRs que mudam blocks, patterns ou registry (#789).
- `publish-ui.yml` e `publish.yml` exigem unitários, stories e consumidor.

Custo conhecido: cada uma das 5 partes levou de 3 a 5 minutos nos dois temas, em paralelo. O tempo com um tema é medido no PR.

A #895 pede os dois temas no PR. Este plano propõe um só; a diferença é decidida no PR da fase, com o tempo medido.

### Fase 3: remoção

- **Benchmarks:** saem `scripts/bench/`, `scripts/bench-views.ts`, os sete scripts `bench:*`, o passo do `release`, `docs/architecture/performance-scenarios.md` e as citações nos `README.md` e `AGENTS.md` dos patterns.
- No lugar entram dois testes com `bun test`: no `DataGrid`, mover o foco renderiza só as linhas afetadas; no `Kanban`, atualizar o pai não renderiza os cards de novo.
- `docs/architecture/tc96-ui.md` registra que a decisão de 2026-10-03 foi substituída.
- **`test:scope`:** sai o modo watch e o campo `watch` de `scopes.json`. Ficam formato, lint, testes e stories do escopo.
- **Blocks:** sai a checagem "sem React" dos 13 testes. O resto de cada teste fica.

### Fase 4: uma lista só

- `static:check` roda todas as checagens próprias. O hook, o `check` e o CI chamam esse comando.
- As checagens usam uma base comum para ler arquivos, aplicar exceções e imprimir falhas. O `blocks:check` entra nela.
- `ci:affected` usa o `tc96-affected`, sem o workspace do Storybook.
- Os workflows usam uma action local para preparar o ambiente.
- `docs/TESTING.md` é preenchido com a tabela de valor deste plano.

Scripts da raiz, de 57 para 22:

| Uso | Scripts |
|---|---|
| Desenvolver | `storybook`, `docs:dev`, `test:scope`, `format`, `sync:coss`, `themes:build` |
| Verificar | `typecheck`, `lint`, `format:check`, `static:check`, `test`, `test:stories`, `test:consumer`, `public-api:check`, `pack:check`, `check` |
| Entregar e automatizar | `build`, `ui:version`, `ci:staged`, `ci:static`, `ci:affected`, `prepare` |

`test`, `test:consumer`, `build` e `pack:check` recebem o alvo como argumento, no lugar de um script por alvo. O `ci:static` fica porque o hook do ci-kit o chama pelo nome; ele roda `static:check` e `typecheck`.

## Decisões

| # | Decisão | Quem | Data |
|---|---|---|---|
| D1 | Os benchmarks saem do repositório. Substitui a decisão de 2026-10-03 (benchmark por layout) | dono | 2026-12-22 |

## Em aberto

- A `main` não tem proteção: um CI vermelho não impede o merge. Ligar a proteção é decisão do dono, e faz sentido depois da fase 2.
