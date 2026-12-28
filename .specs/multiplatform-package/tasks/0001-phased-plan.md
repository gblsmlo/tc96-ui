---
capability: multiplatform-package
plan: 0001
owner: dono
status: Accepted (dono, 2026-12-21); fases executadas em ordem, uma branch e um PR por fase
date: 2026-12-20
issue: none
branch: docs/adr-0016-multiplatform-package (Fase 0); uma branch por fase depois (proposed)
inputs: .specs/adr/0016-multiplatform-package.md (Accepted); docs/architecture/tc96-ui.md; README.md; docs/cli.md; docs/consumers.md
---

### Inputs

| Arquivo | Situação |
| --- | --- |
| `.specs/adr/0016-multiplatform-package.md` | Accepted (2026-12-21); D1 a D15, sem pergunta em aberto; nome e conteúdo de `core` decididos na fase 2 (D11), build (D12) e npm público (D13) na fase 3, entrada `web` agregada (D14), consumidores e CLI no modelo de pacote (D15) na fase 4 |
| `docs/architecture/tc96-ui.md` | decisão "sem biblioteca npm" (`:275`) e a linha da tabela de decisões (`:446`) |
| `README.md` | apresenta o tc96 como código copiado, não dependência (`:24`, `:36`) |
| `packages/ui/package.json` | até 2026-12-21, a casca de symlinks e o `ui.manifest.json`; desde a fase 3, o pacote publicado `@tc96/ui` |

Nove fases, de 0 a 8. Uma fase só começa quando o gate das fases de que ela depende passou. A divisão das variantes dos primitivos em arquivo próprio fica fora deste plano, por decisão do dono (2026-12-20). Gates e dependências além da Fase 0 são (proposed).

### Visão geral

| Fase | Objetivo | Depende de | Entradas do ADR |
| --- | --- | --- | --- |
| 0 | Decisões abertas e limpeza da documentação já desatualizada | — | — |
| 1 | `tokens` gerados de `packages/themes` | 0 | D2 |
| 2 | `core` sem DOM, com a regra de fronteira | 0 | D3, D6 |
| 3 | Build e publicação de `tokens`, `core` e `web` | 1, 2 | D1, D4, D7, D8 |
| 4 | Consumidores e CLI no modelo de pacote; documentação reescrita | 3 | D1 |
| 5 | Piloto `native` | 3 | D5, D9 |
| 6 | Expansão do `native` | 5 | D5 |
| 7 | Patterns no `native` | 6 | D5 |
| 8 | Shell e navegação no `native` | 7 | D5 |

As Fases 1 e 2 podem correr em paralelo: uma mexe em `packages/themes`, a outra no código sem React. As Fases 4 e 5 também, depois da 3.

### Por onde começar

1. Feito em 2026-12-20: o dono respondeu as perguntas do ADR 0016 (T0.1). `web` guarda `primitives` e `patterns`; `blocks` e temas ficam no CLI; `@tc96/core` continua pacote próprio; os tokens ficam no formato de `packages/themes`; `packages/ui` será removido (fase 3). Ficam para depois o conteúdo e o nome de `core` (fase 2) e o npm público (fase 3).
2. Feito em 2026-12-20: o ADR 0016 responde ao motivo da decisão antiga (T0.2): `tc96-ui.md:275` diz que um pacote compilado não consegue importar o COSS do consumidor. No novo modelo o consumidor usa os primitivos do pacote, não os dele.
3. Feito em 2026-12-20: destino do pacote privado `packages/ui` decidido (T0.3), registrado como D10 no ADR.
4. Feito em 2026-12-20: documentos que já estão desatualizados hoje corrigidos (T0.4).
5. Feito em 2026-12-21: com o ADR aceito, as passagens de `tc96-ui.md` que ele troca estão marcadas como substituídas (T0.5).

### Fase 0 — Decisões abertas e limpeza da documentação

Guard-rail: nenhum código de produto muda; só `.specs/`, `docs/` e `README.md`.

| Tarefa | Entrega | Pronto quando |
| --- | --- | --- |
| T0.1 | Feito em 2026-12-20. Respostas do dono às perguntas em aberto do ADR 0016: camadas em `web`, formato dos tokens e destino de `packages/ui` estão decididos; nome e conteúdo de `core` (fase 2) e repositório privado (fase 3) seguem como perguntas com fase marcada | DC1 |
| T0.2 | Feito em 2026-12-20. ADR 0016 com uma linha em Context sobre `tc96-ui.md:275` e o que muda no novo modelo | DC2 |
| T0.3 | Feito em 2026-12-20. Destino de `packages/ui` decidido pelo dono: remover a casca de symlinks e mover o `ui.manifest.json` para `packages/primitives` (D10); a remoção em si é da fase 3 | DC3 |
| T0.4 | Feito em 2026-12-20. Documentos já desatualizados tratados (tabela "Documentação" abaixo, linhas da Fase 0): `installation-contract.md` e `public-api-baseline.md` | DC4 |
| T0.5 | Feito em 2026-12-21. Com o ADR aceito: `tc96-ui.md:3`, `:275` e `:446` marcados como substituídos, com link para o ADR 0016 | DC5 |

Gate da Fase 0:

- DC1 — as perguntas têm resposta registrada no ADR 0016 ou uma fase marcada para decidir (dono, 2026-12-20).
- DC2 — o ADR cita `tc96-ui.md:275` e diz por que o motivo não vale mais.
- DC3 — a decisão sobre `packages/ui` está no ADR 0016 (D10).
- DC4 — nenhum documento da Fase 0 na tabela "Documentação" descreve o layout de antes do ADR 0015 como atual.
- DC5 — ADR 0016 com status Accepted; as três passagens de `tc96-ui.md` apontam para ele.

### Fase 1 — `tokens` gerados de `packages/themes`

- Os tokens ficam no formato de dados de `packages/themes` (presets em TypeScript); não há migração para DTCG (dono, 2026-12-20).
- Gerar de cada preset de `packages/themes` as variáveis CSS e um objeto JS com os mesmos valores.
- O CSS do exemplo passa a vir do arquivo gerado; `themes:check` reprova quando ele está velho (já existe para os presets, ADR 0011).
- Decidir se `tc96 add --theme` continua, ou se o tema passa a vir só do pacote (proposed: continua até a Fase 4).

Gate: a web renderiza igual nas stories de `Foundations` antes e depois; `themes:check` verde.

Feito em 2026-12-20 (#878): `presetTokens` em `packages/themes/src/registry/tokens.ts` devolve os tokens de cada preset como objeto, com testes de paridade com o CSS nos 47 presets; o `presets.css` não mudou. `tc96 add --theme` continua.

### Fase 2 — `core` sem DOM, com a regra de fronteira

- Decidir o conteúdo e o nome da entrada `core` de `@tc96/ui`. `@tc96/core` continua pacote próprio e não vira `@tc96/ui/core` (dono, 2026-12-20); o que `@tc96/core` já tem sem React é o ponto de partida.
- Regra de lint: `core` não importa `primitives`, `patterns`, `blocks` nem `react-dom`.
- `tsc` de `core` com `lib` sem `dom`.

Gate: a regra de lint e o `tsc` sem `dom` rodam em `bun run check` e passam.

Feito em 2026-12-21, por delegação do dono (D11 no ADR): a entrada continua `@tc96/ui/core`; contratos de props de Button, Text, Input, Checkbox e Card em `packages/core/src/contracts/` (`@tc96/core/contracts/*`), com `packages/primitives/src/contracts.test.ts` (`test:primitives`, no `test` e no CI de unidade) conferindo a web contra eles; `boundaries:check` recusa React, React DOM, React Native e `@tc96/primitives`, `patterns` e `blocks` em `packages/core/src` (INV-1); `core:check` roda `tsc -p packages/core/tsconfig.core.json` sem `dom` (INV-3), fora `helpers/clipboard.ts` e `property-tone.ts`, e entra em `check`, `ci:static` e no job `static` do CI.

### Fase 3 — Build e publicação de `tokens`, `core` e `web`

- Remover o pacote privado `packages/ui` (só symlinks e `ui.manifest.json`) e mover o `ui.manifest.json` para `packages/primitives`, o que libera o nome `@tc96/ui` (D10); ajustar o que lê `packages/ui/ui.manifest.json` (por exemplo `packages/registry/src/build-registry.ts`, `ui-registry:check`, `sync:coss`).
- Decidir se `@tc96/ui` é público no npm com o repositório privado, como o CLI hoje (pergunta em aberto do ADR).
- Voltar a ter build do pacote: hoje "o build da biblioteca foi removido" e o `pack:check` confere só o CLI (`tc96-ui.md:275`).
- `exports` das quatro entradas, sem nada na raiz; `sideEffects: ["*.css"]`; `react` como peer e `react-native` como peer opcional.
- `styles.css` gerado para apps sem Tailwind.
- changesets para versão e changelog.
- App de exemplo no CI que instala o tarball de `bun pm pack` e compila (INV-4).
- `public-api:check` passa a conferir também as entradas publicadas.

Gate: a primeira versão publicada instala e compila num app fora do monorepo; INV-1, INV-3 e INV-4 do ADR passam.

Feito em 2026-12-21, por delegação do dono (D10, D12 e D13 no ADR):

- A casca `packages/ui` saiu e o manifesto está em `packages/primitives/ui.manifest.json`; `build-registry.ts`, `scripts/coss.ts` (`ui-registry:check`, `sync:coss`), os checks de `scripts/`, `tsconfig.base.json`, `biome.json`, o Storybook e os documentos leem os pacotes reais. `test:blocks` roda `packages/blocks/src`. Os prompts dos blocks no registry mudaram: com os diretórios reais, `assembly-prompt.ts` acha as declarações que os symlinks escondiam.
- `packages/ui` é o pacote `@tc96/ui`: `src/tokens` e `src/core` reexportam `@tc96/themes` e as partes sem DOM de `@tc96/core`; as entradas `web/primitives/<item>` e `web/patterns[/<pasta>]` vêm do manifesto e do agregado (`scripts/ui-package.ts`).
- `bun run ui:build` gera `dist/ui` com tsdown (D12), `tokens.css`, `web/styles.css` e `web/theme.css` pelo Tailwind 4.3.3, e o `package.json` publicado.
- changesets (`.changeset/config.json`, só `@tc96/ui` versionado) com o changeset da primeira versão; `bun run ui:version` grava `0.1.0`.
- `publish-ui.yml`, só por `workflow_dispatch`: build, `test:consumer:package`, `ui:pack:check`, `public-api:check` e `npm publish --provenance` de `dist/ui`.
- INV-4: `bun run test:consumer:package`, no job `package` do `tooling.yml`; `bun run ui:pack:check` confere a lista do tarball; `public-api:check` confere as chaves de `exports` contra `docs/architecture/ui-package-exports.json` (o job `static` roda `ui:build` antes).
- INV-1 e INV-3 cobrem `packages/ui/src/core` (`boundaries:check`, camadas `package-core` e `package-tokens`; `core:check`).
- Falta do gate: a primeira publicação, que depende do `bun run ui:version` e de disparar o `publish-ui.yml`.
- Em 2026-12-21, decisão do dono (D14 no ADR): entrada agregada `@tc96/ui/web` (`packages/ui/src/web/index.ts`, sem nome repetido entre módulos, conferido no `ui:build` e em `scripts/ui-barrel.test.ts`; `test:consumer:package` mede o tree-shaking); o Chat do COSS passou de `packages/primitives/src/components/chat` para o pattern `packages/patterns/src/chat/conversation` (item `chat-conversation` do registry, no lugar do item de ui `chat`); o pattern `calendar` passou a `calendar-view`.

### Fase 4 — Consumidores e CLI no modelo de pacote

- `apps/example`, `apps/storybook` e `apps/docs` importam de `@tc96/ui/web` as camadas que entraram no pacote (`primitives` e `patterns`).
- O CLI para de instalar o que o pacote entrega (hoje instala os componentes de `ui` de `registry/ui/<item>.json`); continua com `blocks` e temas, que ficam no CLI (dono, 2026-12-20).
- Guia de migração para quem já tem as cópias: trocar os imports e apagar os arquivos copiados.
- Reescrever ou retirar os documentos da tabela "Documentação", linhas da Fase 4.

Gate: nenhum documento da Fase 4 apresenta o código copiado como o único caminho para as camadas que estão no pacote; o CLI recusa instalar uma camada publicada.

Feito em 2026-12-21, por delegação do dono (D15 no ADR):

- Consumidores: `apps/example` depende de `@tc96/ui` (`workspace:*`), aponta `ui`, `components` e `patterns` para `@tc96/ui/web` e importa `ActionBar` e `TextProperty` de `@tc96/ui/web` no `src/ssr.tsx`; os testes de consumidor instalam o tarball de `dist/ui` e não copiam mais o COSS. `packages/ui/package.json` tem `exports` de fonte (`./web`, `./core`, `./tokens`) para o workspace. `apps/docs` não importa componentes. `apps/storybook` e `packages/blocks` ficam em `@tc96/primitives` e `@tc96/patterns`, de propósito (D15).
- CLI: `tc96 add` recusa com código 1 os itens de ui, os patterns e `view`, com `bun add @tc96/ui` e o import; instala blocks com os imports de ui e patterns reescritos para `@tc96/ui/web` e `@tc96/ui` nas dependências do pacote dos blocks; não segue mais `registryDependencies` nem grava barrel e `ASSEMBLY.md`. `tc96 init` não cria mais `primitives` nem `patterns`. O registry emite só os blocks e `published.json`; o build confere cada nome que um block importa contra o agregado.
- Guia de migração: `docs/migrate-to-package.md`. Documentos da tabela abaixo reescritos.
- Evidência do gate (2026-12-21, worktree `feat/cli-package-model`): `bun run test:registry` 85 testes, 0 falhas, entre eles a recusa de `checklist`, `button` e `view` (`packages/registry/src/cli.test.ts`), a instalação de um block com os imports reescritos para `@tc96/ui/web` e a dependência `@tc96/ui` a instalar quando o consumidor não a declara; `bun run test:consumer:registry` recusa `checklist`, `button` e `chat-conversation` no CLI empacotado e instala os 175 blocks (1062 arquivos, 533 importando de `@tc96/ui/web`), que passam no `tsc` contra o `@tc96/ui` empacotado; `bun run test:consumer:ssr` renderiza no servidor patterns importados de `@tc96/ui/web`; `bun run test:consumer:package`, `ui:build`, `public-api:check`, `build`, `typecheck`, `lint:ci`, `pack:check`, `ui-registry:check`, `boundaries:check`, `skills:check`, `dates:check`, `vocabulary:check` e `docs:build` passam.
- Pendente, passo manual do dono: a release do CLI. A versão continua `0.34.0` em `packages/registry/src/build-registry.ts`, porque mudar a versão publica no merge (`.github/workflows/publish.yml`). A release quebra quem instala ui e patterns pelo CLI e só deve sair depois da primeira publicação de `@tc96/ui` (`bun run ui:version` e o `publish-ui.yml`), senão `bun add @tc96/ui`, pedido pela recusa e pela instalação de blocks, falha.

### Fase 5 — Piloto `native`

- Entrada `native` com Button, Text, Input, Checkbox e Card, sobre Uniwind; só o Checkbox usa o rn-primitives.
- `apps/storybook-native`: Storybook para React Native em Expo SDK 58, com os mesmos tokens ([ADR 0035](../../adr/0035-native-pilot-baseline.md)).
- Jest com `@react-native/jest-preset` e React Native Testing Library, só para `native`.
- Regra de lint: `native` não importa `web` (INV-2).

Gate: os cinco componentes rodam no Storybook nativo. O dono escolheu o Uniwind depois de Button e Text (ADR 0035).

A fase é feita na branch `feat/native`, com um PR por etapa contra ela; `feat/native` entra em `main` só quando a última fase do `native` termina (dono, 2026-12-27).

### Fase 6 — Expansão do `native`

- Os demais componentes, pelos que os apps mobile usam primeiro.
- Fonte da ordem, lida em 2026-12-27: `tc96-mono`, `finple` e `tagarella` têm as mesmas duas telas mobile, login e lista de tarefas; o segundo lote sai do que a versão web dos três importa.

| Lote | Componentes | Por quê |
| --- | --- | --- |
| 1 | Field, Alert, Spinner, Empty | as duas telas mobile os desenham à mão |
| 2 | Select, AlertDialog, Badge, Tabs, ToggleGroup | a web usa Select nos três projetos; os outros quatro, só no `tagarella` |
| 3 | Switch | as configurações e o `RecordDialogCreateMore` da fase 7 pedem um (dono, 2026-12-27) |
| 4 (proposed) | os demais | a web de nenhum dos três os importa; entram quando um app pedir |

- O lote 2 não trouxe dependência: Select e AlertDialog abrem no `Modal` do React Native, sem o portal que o rn-primitives exige do app.
- Table, Stack e Toolbar ficam de fora, mesmo usados na web: a lista mobile usa `FlatList`, e `View` com classes faz o papel dos outros dois.
- Uma página por componente na documentação, em `apps/docs/content/docs/native/`. O Storybook para React Native veio para a fase 5 (ADR 0035).

Gate: cada componente `native` tem teste, história e página.

### Fase 7 — Patterns no `native`

- Só os patterns que se encaixam no celular (dono, 2026-12-27). Ficam em `packages/native/src/patterns/` e saem em `@tc96/ui/native`.
- Encaixa o que cabe em uma coluna, funciona só com o toque e não pede dependência nova.
- Fonte da ordem, lida em 2026-12-27: o que a web de `tc96-mono`, `finple` e `tagarella` importa, e o que as telas mobile dos três desenham à mão.

| Lote | Patterns | Por quê |
| --- | --- | --- |
| 1 | StateSurface, List | a lista de tarefas mobile desenha à mão o erro, o vazio e a linha |
| 1 | RecordGroup, SelectProperty, RecordDialog | a web dos três os importa |
| 2 | StatusBadge, CheckboxCard, SettingsSection e SettingsRow, StatusList, SearchInput, Wizard | encaixam, mas nenhum dos três apps os importa direto (dono, 2026-12-27) |
| 3 | Checklist, Activity, Composer, Chat | encaixam em parte e pedem desenho próprio; o dono pediu para terminar os patterns antes de `feat/native` entrar na `main` (2026-12-28) |

Ficam de fora (proposed):

- `navbar`, `page`, `side-panel`, `header-shared`, `layout-shared` e `record-preview`: no celular, a moldura e a troca de tela são do navegador do app.
- `data-table`, `data-grid`, `kanban`, `gallery`, `calendar-view`, `flow`, `command` e as barras de `collection`: pedem tela larga, arrastar ou teclado.
- `charts`, `widgets` e `rich-text-editor`: pedem dependência nativa nova.

Decisões do lote 1:

- `RecordDialog` ocupa a tela e tem os botões no topo. No Android, os eventos do teclado vêm da janela do app, e não da janela do `Modal` (`ReactRootView.java:934-977`, React Native 0.88.2), então nada garante um rodapé acima do teclado.
- Não há ícone padrão: uma biblioteca de ícones pediria `react-native-svg`, uma dependência nova.
- `RecordDialogCreateMore` entrou depois, com o `Switch`.

Decisões do lote 2:

- `Wizard` mostra os passos em uma barra e só o título do atual: a lista de passos da web ocuparia a tela.
- `Wizard` não tem o `event.preventDefault()` da web: quem segura a pessoa em um passo é o `value` controlado.
- `SettingsSection` ficou sem os campos por schema e sem o grupo que abre e fecha.

Decisões do lote 3:

- `Checklist` não arrasta nem edita o título na linha: `onItemPress` abre o item, e o app monta o texto do prazo e de quem faz em `detail`.
- `Activity` tem as peças do feed, sem o schema, os filtros e o menu da web. A hora é um texto pronto, porque a web usa `Intl.RelativeTimeFormat`, e nada garante essa API no motor de JavaScript do celular.
- `Composer` é uma peça só. A tecla de retorno cria uma linha, e só o botão envia; as sugestões de `@` e `/` ficam na web.
- `Chat` é a conversa. O painel do assistente usa as mesmas peças com `bubble={false}`, e a lista de conversas é a `List`. Reações e resposta a uma mensagem ficam de fora.
- `ChatConversation` mede a própria posição para ficar acima do teclado: o `KeyboardAvoidingView` do React Native mede dentro do pai e erra pela altura do cabeçalho.

Gate: cada pattern `native` tem teste, história e página.

Refinamento visual (dono, 2026-12-28), antes de a fase ir para a `main`: cada pattern comparado lado a lado com o da web, em espaçamento, organização e tokens.

- `theme.css` e `themes.ts` ganham as sombras da web, com valores finais.
- Fica diferente da web de propósito: linhas de 44 pontos para o toque, botões do `RecordDialog` no topo e a barra de progresso do `Wizard`.

### Fase 8 — Shell e navegação no `native`

- A moldura do app com a navegação do sistema, pelo Expo Router (dono, 2026-12-27; [ADR 0036](../../adr/0036-native-shell-on-expo-router.md)). Sai em `@tc96/ui/native/router`.

| Lote | Patterns | Por quê |
| --- | --- | --- |
| 1 | ShellTheme, ShellTabs, ShellStack, ShellScreen | os três apps já usam o Expo Router, com uma pilha de telas sem as cores do tema |
| 1 | ShellFloatingTabs | barra de abas que flutua sobre o conteúdo, igual nos dois sistemas (dono, 2026-12-27) |

- As histórias rodam um app do Expo Router em memória, com o `ExpoRoot`, sem uma pasta de rotas.

Gate: abas, pilha, folha e tela conferidas no celular, nos dois temas.

### Documentação

O que fica desatualizado e o que fazer. "Fase 0" é o que já está desatualizado hoje, independente do ADR.

| Documento | O que fica errado | Ação (proposed) | Fase |
| --- | --- | --- | --- |
| `docs/architecture/installation-contract.md` | descrevia todas as camadas num `@tc96/ui` só (`:5`), layout anterior ao ADR 0015 | feito em 2026-12-20: reescrito para os pacotes atuais; feito em 2026-12-21: sem instalação de ui e patterns pelo CLI, com a recusa e a reescrita dos imports dos blocks | 0 e 4 |
| `docs/architecture/public-api-baseline.md` | inventário da 0.1.0 com imports que já não existem (`:3`) | feito em 2026-12-20: mantido como registro histórico, com uma linha no topo dizendo isso; o ADR 0009 o cita como fonte (agora `:5`) | 0 |
| `docs/architecture/tc96-ui.md` | "sem biblioteca npm" (`:3`, `:275`, `:446`); "o tc96 não distribui UI" (`:261`) | feito em 2026-12-21: `:3`, `:261`, `:275` e `:446` marcados como substituídos, com link para o ADR 0016; o histórico ficou | 0 (T0.5) |
| `README.md` | "You do not add it as a dependency" (`:24`); "Source, not a dependency" (`:36`) | feito em 2026-12-21: apresentação, "Why", início rápido e catálogo reescritos para o pacote | 4 |
| `docs/consumers.md` | consumidor é "o monorepo que recebe o fonte" (`:3`); seção `ui components` (`:177`) | feito em 2026-12-21: seção do pacote no lugar de patterns e `ui components`; blocks, temas e `init` atualizados | 4 |
| `docs/cli.md` | o CLI instala componentes, patterns, blocks e temas como fonte (`:3`); "Updating" por `--diff` (`:98`) | feito em 2026-12-21: só blocks e temas, com a recusa, a reescrita dos imports e o link para o guia de migração | 4 |
| `docs/install-with-ai-agent.md` | prompts para instalar patterns e blocks pelo CLI | feito em 2026-12-21: o prompt de patterns virou instalar e importar o pacote; blocks e temas mantidos | 4 |
| `apps/docs/content/docs/installation.mdx`, `cli.mdx`, `index.mdx` | instalação só pelo CLI (`installation.mdx:103`, `:146`) | feito em 2026-12-21, com `action-bar.mdx` e `collection.mdx`, que mandavam `tc96 add collection` | 4 |
| `apps/storybook/src/introduction.mdx` | "copies React patterns as source" (`:7`) | feito em 2026-12-21: instalação pelo pacote e UI e Patterns importados de `@tc96/ui/web` | 4 |
| `packages/skills/skills/block-write`, `template-assembly` | instalação por `tc96 add` | feito em 2026-12-21: `SKILL.md` e `references/` de ui e patterns trocados por import do pacote; `evals/` sem mudança | 4 |
| `AGENTS.md` dos pacotes que entram em `web` | descrevem a distribuição pelo registry | não há `AGENTS.md` na raiz de `packages/primitives` nem de `packages/patterns`; os das pastas ainda citam "o item do registry leva esta pasta" e ficam para uma limpeza à parte; feito em 2026-12-21 só onde o código mudou (`collection/AGENTS.md`, `widgets/AGENTS.md`) | 4 |
