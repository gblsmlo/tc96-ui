# 0016. O design system vira o pacote publicado `@tc96/ui`, com entradas `tokens`, `core`, `web` e `native`

- **Status:** Proposed (pedido do dono na conversa de 2026-12-20; espera a revisão dele)
- **Date:** 2026-12-20
- **Origin:** conversa com o dono em 2026-12-20: o `tc96-ui` vai atender apps do monorepo, apps fora dele e, depois, apps React Native e desktop (Electron ou Tauri), todos com a mesma cara
- **Supersedes:** se aceito, a decisão "não há biblioteca npm" de `docs/architecture/tc96-ui.md` (2026-10-01, reafirmada no ADR 0015), para os componentes que entram no pacote
- **Amends:** [ADR 0001](0001-instalador-proprio.md): o CLI deixa de ser o único caminho de entrega dos componentes; [ADR 0011](0011-themes-package.md): os presets de `packages/themes` passam a gerar também a entrada `tokens`

## Context

| Força | Fonte |
| --- | --- |
| O produto publica só o CLI, que copia o fonte para o consumidor; os pacotes do workspace são privados | `docs/architecture/tc96-ui.md`, nomes internos (ADR 0015) |
| O dono quer que vários apps tenham a mesma cara; com cópias, cada app edita a sua e as correções não chegam sozinhas | conversa com o dono, 2026-12-20 |
| Os consumidores são de três tipos: apps do monorepo, apps fora dele e apps React Native; o desktop será Electron ou Tauri | conversa com o dono, 2026-12-20 |
| Os componentes dependem de `@base-ui/react` e Tailwind, que só funcionam no navegador | `docs/architecture/tc96-ui.md`, stack do consumidor |
| O Metro lê o campo `exports` por padrão desde o React Native 0.79 | [React Native 0.79](https://reactnative.dev/blog/2025/04/08/react-native-0.79) |
| As ferramentas de código único para web e React Native exigem reescrever a web (Tamagui, React Native Web) ou ainda são experimentais (React Strict DOM 0.0.55) | [Tamagui](https://github.com/tamagui/tamagui), [React Strict DOM](https://github.com/facebook/react-strict-dom) |
| O Fluent UI mantém web e React Native como implementações separadas, em repositórios próprios | [Fluent UI](https://github.com/microsoft/fluentui), [Fluent UI React Native](https://github.com/microsoft/fluentui-react-native) |

## Decision

Vamos publicar o design system como um pacote npm, `@tc96/ui`, com quatro entradas e nenhuma na raiz. A web e o React Native têm implementações separadas, que seguem o mesmo contrato de props e os mesmos tokens. As entradas separam por tecnologia de tela, não por aparelho: o desktop (Electron ou Tauri) usa `web`, e não há entradas `mobile` nem `desktop`.

**Axis that decided it:** ownership. Uma correção tem um lugar só e chega a todos os apps com uma atualização de versão.

| Aspecto | Desenho |
| --- | --- |
| D1. Entradas | `@tc96/ui/tokens`, `@tc96/ui/core`, `@tc96/ui/web` e `@tc96/ui/native`. Todo import nomeia a plataforma |
| D2. `tokens` | Cores, espaços, fontes e raios, gerados dos presets de `packages/themes` (ADR 0011) como variáveis CSS e como objeto JS. Não importa nada |
| D3. `core` | Tipos das props, variantes e lógica em TypeScript puro. Importa só `tokens`; sem DOM e sem React Native |
| D4. `web` | Os componentes de hoje, sobre Base UI e Tailwind, e um `styles.css` gerado para apps sem Tailwind. Serve navegador, Electron e Tauri |
| D5. `native` | Componentes React Native sobre [rn-primitives](https://github.com/founded-labs/react-native-reusables) e Uniwind; `StyleSheet` com os tokens se o piloto reprovar o Uniwind. React Native 0.81 ou mais (Expo SDK 54) |
| D6. Fronteira | `core` não importa `web` nem `native`; `native` não importa `web`. Uma regra de lint garante, porque o pacote único não impede o import |
| D7. Dependências | `react` é peer; `react-native` é peer opcional (`peerDependenciesMeta`), para não obrigar apps web a instalá-lo |
| D8. Publicação | changesets gera versão e changelog; um app de exemplo no CI instala o pacote empacotado (`bun pm pack`) antes de publicar |
| D9. Testes | `web` continua no `bun test`; `native` usa Jest com `@react-native/jest-preset` e React Native Testing Library |

## Open questions

| Pergunta | Por que importa |
| --- | --- |
| Quais camadas entram em `web`: só `primitives`, ou `primitives` e `patterns`? Os `blocks` continuam pelo CLI? | Define o que deixa de ser copiado e o que o CLI ainda entrega |
| `@tc96/ui/core` colide com o nome do pacote `@tc96/core` (funções sem React, ADR 0015). Renomear um dos dois? | Dois "core" com papéis diferentes confundem quem importa |
| Os tokens seguem o formato de dados de `packages/themes` ou migram para o formato [DTCG](https://www.designtokens.org)? | O DTCG tem conversores prontos para outras plataformas; o formato atual já é revisado por preset |
| O repositório continua privado com o pacote público, como o CLI hoje? | O tarball expõe o fonte das entradas publicadas |

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| Manter só o CLI (registry, como o shadcn) | Cada app edita a cópia, a mesma cara se perde e as correções não chegam sozinhas; com duas plataformas, cada componente vira uma cópia por app e por plataforma |
| Código único com React Native Web ou Tamagui | Obriga a reescrever a web atual, feita sobre Base UI e Tailwind, e prende o design system à ferramenta |
| React Strict DOM | Ainda experimental (0.0.55); a documentação diz que nem tudo funciona no nativo |
| Quatro pacotes separados (`@tc96/ui-tokens`, `-core`, `-web`, `-native`) | Mais publicação e versões a alinhar; a fronteira seria garantida pelas dependências, mas o dono preferiu um pacote com entradas |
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
- **Phases:**
  1. Tokens gerados de `packages/themes`, com a web renderizando igual.
  2. Contrato em `core`, sem tipos do DOM, com a regra de fronteira no CI.
  3. Publicação de `tokens`, `core` e `web`, com o app de exemplo no CI.
  4. Piloto `native` com Button, Text, Input, Checkbox e Card num app Expo SDK 54.
  5. Expansão do `native`, pelos componentes que os apps mobile usam.
- **Verifiable invariants:**

| Invariante | Tipo | Como verificar |
| --- | --- | --- |
| INV-1. `core` não importa `web` nem `native` | static | regra de lint no CI (a partir da fase 2) |
| INV-2. `native` não importa `web` | static | regra de lint no CI (a partir da fase 4) |
| INV-3. `core` compila sem tipos do DOM | static | `tsc` de `core` com `lib` sem `dom` (a partir da fase 2) |
| INV-4. O pacote publicado instala e compila fora do monorepo | build | app de exemplo no CI com o tarball de `bun pm pack` (a partir da fase 3) |
