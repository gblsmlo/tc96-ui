# 0016. O design system vira o pacote publicado `@tc96/ui`, com entradas `tokens`, `core`, `web` e `native`

- **Status:** Accepted (dono, na conversa de 2026-12-21: "continue até a conclusão do plano")
- **Date:** 2026-12-20
- **Origin:** conversa com o dono em 2026-12-20: o `tc96-ui` vai atender apps do monorepo, apps fora dele e, depois, apps React Native e desktop (Electron ou Tauri), todos com a mesma cara
- **Supersedes:** a decisão "não há biblioteca npm" de `docs/architecture/tc96-ui.md` (2026-10-01, reafirmada no ADR 0015), para os componentes que entram no pacote
- **Amends:** [ADR 0001](0001-instalador-proprio.md): o CLI deixa de ser o único caminho de entrega dos componentes; [ADR 0011](0011-themes-package.md): os presets de `packages/themes` passam a gerar também a entrada `tokens`

## Context

| Força | Fonte |
| --- | --- |
| O produto publica só o CLI, que copia o fonte para o consumidor; os pacotes do workspace são privados | `docs/architecture/tc96-ui.md`, nomes internos (ADR 0015) |
| O dono quer que vários apps tenham a mesma cara; com cópias, cada app edita a sua e as correções não chegam sozinhas | conversa com o dono, 2026-12-20 |
| Os consumidores são de três tipos: apps do monorepo, apps fora dele e apps React Native; o desktop será Electron ou Tauri | conversa com o dono, 2026-12-20 |
| "Sem biblioteca npm": um pacote compilado não consegue importar o COSS do consumidor sem embutir uma cópia própria ou depender de um caminho que não resolve; reabrir só se surgir um consumidor sem COSS | `docs/architecture/tc96-ui.md:275` |
| Os componentes dependem de `@base-ui/react` e Tailwind, que só funcionam no navegador | `docs/architecture/tc96-ui.md`, stack do consumidor |
| O Metro lê o campo `exports` por padrão desde o React Native 0.79 | [React Native 0.79](https://reactnative.dev/blog/2025/04/08/react-native-0.79) |
| As ferramentas de código único para web e React Native exigem reescrever a web (Tamagui, React Native Web) ou ainda são experimentais (React Strict DOM 0.0.55) | [Tamagui](https://github.com/tamagui/tamagui), [React Strict DOM](https://github.com/facebook/react-strict-dom) |
| O Fluent UI mantém web e React Native como implementações separadas, em repositórios próprios | [Fluent UI](https://github.com/microsoft/fluentui), [Fluent UI React Native](https://github.com/microsoft/fluentui-react-native) |

## Decision

Vamos publicar o design system como um pacote npm, `@tc96/ui`, com quatro entradas e nenhuma na raiz. A web e o React Native têm implementações separadas, que seguem o mesmo contrato de props e os mesmos tokens. As entradas separam por tecnologia de tela, não por aparelho: o desktop (Electron ou Tauri) usa `web`, e não há entradas `mobile` nem `desktop`.

O motivo de `tc96-ui.md:275` deixa de bloquear: no novo modelo o consumidor usa os primitivos do próprio pacote no lugar das cópias de COSS dele, então o pacote não importa nada do consumidor. O consumidor sem COSS, que a decisão antiga previa como motivo de reabertura, passa a ser atendido. As decisões abaixo são do dono, 2026-12-20; em 2026-12-21 ele aceitou o ADR e delegou as perguntas em aberto às fases que as decidem.

**Axis that decided it:** ownership. Uma correção tem um lugar só e chega a todos os apps com uma atualização de versão.

| Aspecto | Desenho |
| --- | --- |
| D1. Entradas | `@tc96/ui/tokens`, `@tc96/ui/core`, `@tc96/ui/web` e `@tc96/ui/native`. Todo import nomeia a plataforma. O nome `core` fica (D11) |
| D2. `tokens` | Cores, espaços, fontes e raios, gerados dos presets de `packages/themes` (ADR 0011) como variáveis CSS e como objeto JS. O formato de dados de `packages/themes` (presets em TypeScript) continua; não há migração para DTCG (dono, 2026-12-20). Não importa nada |
| D3. `core` | Tipos das props e lógica em TypeScript puro; as variantes ficam no arquivo de cada componente por enquanto (dono, 2026-12-20). `@tc96/core` continua pacote próprio e não vira `@tc96/ui/core` (dono, 2026-12-20). Importa só `tokens`; sem DOM e sem React Native |
| D4. `web` | Os `primitives` e os `patterns` de hoje, sobre Base UI e Tailwind, e um `styles.css` gerado para apps sem Tailwind. Os `blocks` e os temas continuam instalados pelo CLI, como fonte copiada (dono, 2026-12-20). Serve navegador, Electron e Tauri |
| D5. `native` | Componentes React Native sobre [rn-primitives](https://github.com/founded-labs/react-native-reusables) e Uniwind; `StyleSheet` com os tokens se o piloto reprovar o Uniwind. React Native 0.81 ou mais (Expo SDK 54) |
| D6. Fronteira | `core` não importa `web` nem `native`; `native` não importa `web`. Uma regra de lint garante, porque o pacote único não impede o import |
| D7. Dependências | `react` é peer; `react-native` é peer opcional (`peerDependenciesMeta`), para não obrigar apps web a instalá-lo |
| D8. Publicação | changesets gera versão e changelog; um app de exemplo no CI instala o pacote empacotado (`bun pm pack`) antes de publicar |
| D9. Testes | `web` continua no `bun test`; `native` usa Jest com `@react-native/jest-preset` e React Native Testing Library |
| D10. Pacote privado `packages/ui` | A casca de symlinks e o `ui.manifest.json` ocupam o nome `@tc96/ui`. O pacote é removido e o `ui.manifest.json` passa para `packages/primitives` (dono, 2026-12-20). A remoção acontece na fase 3, não na fase 0. Feito em 2026-12-21: a casca saiu, o manifesto está em `packages/primitives/ui.manifest.json` e `packages/ui` passou a ser o pacote publicado (D12) |
| D11. Nome e conteúdo de `core` | A entrada continua `@tc96/ui/core`; `@tc96/core` segue pacote privado do workspace (D3). Na fase 3, `core` reexporta as partes de `@tc96/core` sem DOM e sem React (os helpers, `vocabulary`, `composer-query` e os contratos) e os contratos de props em `packages/core/src/contracts/` (`@tc96/core/contracts/*`): nomes de variantes e tamanhos e props comuns de Button, Text, Input, Checkbox e Card, os cinco do piloto `native`, em tipos e listas `as const`. Ficam fora da entrada `helpers/clipboard.ts` (usa `navigator`) e `property-tone.ts` (classes Tailwind e variáveis CSS); `vocabulary.ts` importa dele só o tipo `PropertyTone`. Um teste em `packages/primitives/src/contracts.test.ts` impede que a web e o contrato divirjam. Decidido em 2026-12-21, na fase 2, por delegação do dono |
| D12. Build e entradas publicadas | `bun run ui:build` (`scripts/build-ui.ts`) usa o [tsdown](https://tsdown.dev) 0.23.11 (Rolldown e `rolldown-plugin-dts`): JS ESM e `.d.ts` por entrada, numa só passada e com código comum em `dist/ui/chunks`, com `@tc96/core`, `utils`, `primitives`, `patterns` e `themes` embutidos e todo pacote npm externo. O esbuild do repositório não gera `.d.ts`, e `tsc` sozinho deixaria nos tipos os imports dos pacotes privados. Um chunk com um módulo `'use client'` recebe a diretiva. O `dist/ui` tem `tokens/index.js`, `tokens.css`, `core/index.js`, `web/primitives/<item>.js` (um por item do `ui.manifest.json`; o `chat`, sem índice, um por módulo, `web/primitives/chat/<módulo>`), `web/patterns/index.js` e `web/patterns/<pasta>.js` (um por barrel do agregado), `web/styles.css` (Tailwind 4.3.3 compilado sobre os arquivos do pacote, com o preset padrão) e `web/theme.css` (`@theme inline`, variantes e `@source` para apps com Tailwind). Os segmentos `primitives` e `patterns` existem porque nomes se repetem entre as camadas (`calendar`, `chat`). Nota de 2026-12-21 (D14): o `chat` saiu do manifesto e os módulos `web/primitives/chat/<módulo>` deixaram de existir; o Chat está em `web/patterns/chat/conversation` e o pattern de calendário em `web/patterns/calendar-view`. O `package.json` gerado tem `exports` só dessas entradas, sem `.`, `sideEffects: ["*.css"]`, `react`, `react-dom`, `@base-ui/react` e `@thesvg/icons` como peers, `react-native` como peer opcional e as dependências nas versões que os pacotes do workspace declaram. As entradas `web` não têm arquivo em `packages/ui/src`: `scripts/ui-package.ts` as deriva do manifesto e do agregado, para não manter uma lista à mão. Decidido em 2026-12-21, na fase 3, por delegação do dono |
| D13. Publicação no npm | `@tc96/ui` é público no npm, licença MIT, como o `@tc96/cli`, com o repositório privado: o tarball traz só o código compilado e os `.d.ts`, sem o fonte dos pacotes privados (`ui:pack:check`). A versão vem do changesets (só `@tc96/ui` é versionado; os outros pacotes são privados), e o workflow `publish-ui.yml`, só por `workflow_dispatch`, publica `dist/ui` com `--provenance`. `packages/ui/package.json` fica em `0.0.0` até o primeiro `bun run ui:version`, que consome o changeset da primeira versão e grava `0.1.0`; o workflow recusa `0.0.0`. Decidido em 2026-12-21, na fase 3, por delegação do dono |
| D14. Entrada `@tc96/ui/web`, `chat/conversation` e `calendar-view` | Decidido pelo dono em 2026-12-21. (1) `@tc96/ui/web` é uma entrada agregada que reexporta todo primitivo web e todo pattern (`import { CalendarView, Button } from '@tc96/ui/web'`), de `packages/ui/src/web/index.ts`; as subpastas `web/primitives/<item>` e `web/patterns/<pasta>` continuam e não há entrada `.` (D1 vale). Dois módulos com o mesmo nome no agregado quebram o `ui:build` (`scripts/ui-barrel.ts`), porque o `export *` descartaria o nome sem erro; o `test:consumer:package` confere que importar só `Button` de `web` empacota quase o mesmo que `web/primitives/button` (`sideEffects: ["*.css"]`). (2) O Chat do COSS sai dos primitivos e vira o pattern `chat/conversation` (`packages/patterns/src/chat/conversation`, `@tc96/patterns/chat/conversation/<parte>`, `@tc96/ui/web/patterns/chat/conversation`), fora do `ui.manifest.json`; as entradas `web/primitives/chat/*` saem. (3) O pattern `calendar` passa a `calendar-view` (`@tc96/patterns/calendar-view`, `@tc96/ui/web/patterns/calendar-view`), o nome do componente que exporta. Consequência para o CLI: o item de ui `chat` sai e o Chat passa a ser o item de patterns `chat-conversation`; quem instalou `chat` reinstala por `tc96 add chat-conversation`. O pattern de calendário não tinha item no registry, então nenhum item `calendar` muda de nome (o item de ui `calendar` é o primitivo e continua). A versão do CLI não muda nesta decisão |

## Open questions

Respondidas pelo dono em 2026-12-20 e movidas para a tabela de decisões: camadas em `web` (D4), formato dos tokens (D2), destino de `packages/ui` (D10). Nome e conteúdo de `core` decididos em 2026-12-21, na fase 2, por delegação do dono (D11). Publicação no npm decidida em 2026-12-21, na fase 3, por delegação do dono (D13). Entrada agregada `web`, Chat como pattern e `calendar-view` decididos pelo dono em 2026-12-21 (D14). Nenhuma pergunta em aberto.

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| Manter só o CLI (registry, como o shadcn) | Cada app edita a cópia, a mesma cara se perde e as correções não chegam sozinhas; com duas plataformas, cada componente vira uma cópia por app e por plataforma |
| Código único com React Native Web ou Tamagui | Obriga a reescrever a web atual, feita sobre Base UI e Tailwind, e prende o design system à ferramenta |
| React Strict DOM | Ainda experimental (0.0.55); a documentação diz que nem tudo funciona no nativo |
| Quatro pacotes separados (`@tc96/ui-tokens`, `-core`, `-web`, `-native`) | Mais publicação e versões a alinhar; a fronteira seria garantida pelas dependências, mas o dono preferiu um pacote com entradas |
| Migrar os tokens para o formato [DTCG](https://www.designtokens.org) | O DTCG tem conversores prontos para outras plataformas, mas o formato atual de `packages/themes` já é revisado por preset; o dono manteve o formato (2026-12-20) |
| Entradas `mobile` e `desktop` | Separam por aparelho: `web` já roda no celular e no Electron ou Tauri, e `desktop` duplicaria componentes |

## Consequences

- **Gains:**
  - Uma correção chega a todos os apps com uma atualização de versão.
  - O número da versão mostra qual design system cada app usa.
  - O contrato em `core` deixa o React Native entrar sem mudar a web.
- **Costs:**
  - Processo de publicação: versão, changelog, empacotamento e CSS gerado.
  - Uma quebra só da web obriga major também para quem usa `native`.
  - Dois executores de teste (Bun e Jest).
  - Uniwind e NativeWind v5 são recentes; o piloto pode levar a `StyleSheet`.
- **Phases:** em [`.specs/multiplatform-package/tasks/0001-phased-plan.md`](../multiplatform-package/tasks/0001-phased-plan.md), com a documentação que sai ou muda em cada fase.
- **Verifiable invariants:**

| Invariante | Tipo | Como verificar |
| --- | --- | --- |
| INV-1. `core` não importa `web` nem `native` | static | `bun run boundaries:check` (`scripts/check-boundaries.ts`): `packages/core/src` não importa `react`, `react-dom`, `react-native`, `@react-native/*`, `@rn-primitives/*` nem `@tc96/primitives`, `patterns` ou `blocks`; roda em `check`, `ci:static` e no job `static` do CI (desde a fase 2). Desde a fase 3 vale também para `packages/ui/src/core` (camada `package-core`, que recusa ainda `@tc96/core/helpers/clipboard` e `@tc96/core/property-tone`), e `bun run ui:pack:check` confere que nada que `dist/ui/core/index.js` carrega importa um pacote |
| INV-2. `native` não importa `web` | static | regra de lint no CI (a partir da fase 4) |
| INV-3. `core` compila sem tipos do DOM | static | `bun run core:check`: `tsc -p packages/core/tsconfig.core.json`, com `lib` `ES2023` e `types: []`, sobre `packages/core/src` e, desde a fase 3, `packages/ui/src/core`; roda em `check`, `ci:static` e no job `static` do CI (desde a fase 2) |
| INV-4. O pacote publicado instala e compila fora do monorepo | build | `bun run test:consumer:package` (`scripts/test-consumer-package.ts`): `ui:build`, `bun pm pack` em `dist/ui`, um app fora do repositório instala o tarball e os peers, o `tsc` confere todas as entradas e o `bun build` empacota um primitivo, um pattern, `core`, `tokens` e `web/styles.css` (desde 2026-12-21, D14, `Button` e `CalendarView` vêm de `@tc96/ui/web`, e o teste mede o tree-shaking dessa entrada); job `package` do `tooling.yml` em todo pull request e passo do `publish-ui.yml` (desde a fase 3) |
