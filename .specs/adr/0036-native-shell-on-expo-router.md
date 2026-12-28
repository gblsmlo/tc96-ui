# 0036. O shell do `native` usa a navegação do Expo Router, em uma entrada própria

- **Status:** Accepted (dono, na conversa de 2026-12-27)
- **Date:** 2026-12-27
- **Origin:** pedido do dono em 2026-12-27: "os primeiros patterns e Shell layout com navegações nativas"
- **Supersedes:** a exclusão de `app-shell` na fase 7 do [plano](../multiplatform-package/tasks/0001-phased-plan.md)
- **Amends:** [ADR 0035](0035-native-pilot-baseline.md), nos peers opcionais

## Context

| Força | Fonte |
| --- | --- |
| Os três apps mobile do dono já usam `expo-router` 58.1.2 e `react-native-screens` 4.31.0 | `apps/mobile/package.json` de `tc96-mono`, `finple` e `tagarella`, 2026-12-27 |
| O Expo Router traz abas e pilha de telas do próprio iOS e Android, e as abas estão no Expo Go | [Native tabs](https://docs.expo.dev/versions/latest/sdk/router-native-tabs/) |
| `expo-router/native-tabs` existe a partir do SDK 58; antes o caminho era `unstable-native-tabs` | [guia das abas nativas](https://docs.expo.dev/router/advanced/native-tabs/) |
| As rotas são arquivos do app, que a biblioteca não conhece | `src/app/` dos três apps |

## Decision

**Axis that decided it:** a navegação é a da plataforma, e a biblioteca só lhe dá a aparência.

- `ShellTheme`, `ShellTabs`, `ShellStack` e `ShellScreen` ficam em `packages/native/src/patterns/shell/` e saem em `@tc96/ui/native/router`.
- A entrada é separada: quem importa `@tc96/ui/native` não carrega o Expo Router. `bun run ui:pack:check` falha se carregar.
- `expo-router` (58 ou mais novo) e `react-native-screens` são peers opcionais.
- As rotas ficam no app. `ShellStack` recebe os `Stack.Screen` e `Stack.Protected` do Expo Router, sem uma versão nossa.
- `ShellTabs` recebe a lista de abas, e cada ícone é o do Expo Router (`sf`, `md`, `drawable` ou `src`). O `md` pede `expo-symbols`, que é escolha do app e não peer da biblioteca.
- `ShellFloatingTabs` é a exceção à navegação da plataforma, pedida pelo dono em 2026-12-27: uma barra de abas desenhada pela biblioteca, que flutua sobre o conteúdo e é igual nos dois sistemas. Usa as abas em JavaScript do Expo Router (`expo-router/js-tabs`), sem dependência nova. A barra de abas do Android fica presa à borda, e a do iOS só flutua a partir do 26.
- O ícone da barra flutuante é uma função que recebe a cor e o tamanho, porque `sf` e `md` só existem nas abas do sistema.
- As peças não têm contrato em `@tc96/core`: o `app-shell` da web é uma barra lateral, com outras partes.

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| Desenhar as abas e o cabeçalho com Views, como único caminho | perde o gesto de voltar, o comportamento e a acessibilidade da plataforma |
| Exportar tudo por `@tc96/ui/native` | um app sem Expo Router deixaria de compilar |
| Usar `react-native-screens` sem o Expo Router | os três apps teriam dois navegadores |
| Só documentar as opções de cor | cada app repetiria o mesmo mapa de cores |

## Consequences

- **Gains:** um app novo tem a moldura do sistema nas cores do tema, sem escrever estilo.
- **Costs:** o shell segue as versões do Expo Router; o cálculo da área segura usa `react-native-screens/experimental`, que pode mudar.
- **Limits:** o Android mostra no máximo cinco abas, e mudar a lista de abas com o app aberto reinicia a navegação. No iOS 26 ou mais novo, a cor de fundo da barra de abas não tem efeito.
- **Limits da barra flutuante:** não recolhe com a rolagem. No Android ela cobre uma folha aberta dentro de uma aba, porque a folha é desenhada dentro da pilha (`ScreenStack.kt` do `react-native-screens` 4.31.0); por isso a folha fica em um `ShellStack` em volta das abas.
