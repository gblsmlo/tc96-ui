# 0035. O piloto `native` usa Expo 58 e Uniwind e declara as bibliotecas nativas como peers opcionais

- **Status:** Accepted (dono, na conversa de 2026-12-27)
- **Date:** 2026-12-27
- **Origin:** retomada da fase 5 do [ADR 0016](0016-multiplatform-package.md), parada desde 2026-12-21
- **Amends:** [ADR 0016](0016-multiplatform-package.md), em D5 (versões e momento da escolha do Uniwind) e D7 (peers opcionais)

## Context

| Força | Fonte |
| --- | --- |
| Os três apps mobile do dono usam Expo 58.1.5, React Native 0.88.2 e React 19.3.0; o ADR 0016 fala em Expo SDK 54 | `apps/mobile/package.json` de `tc96-mono`, `finple` e `tagarella`, 2026-12-26 |
| O ADR 0016 escolhe entre Uniwind e `StyleSheet` só depois dos cinco componentes | fase 5 do [plano](../multiplatform-package/tasks/0001-phased-plan.md) |
| O build põe todo pacote importado e que não é peer em `dependencies`, então um app web instalaria as bibliotecas nativas | `scripts/build-ui.ts` |
| O rn-primitives tem Checkbox, mas não tem Button, Input, Text nem Card | [rn-primitives](https://rnprimitives.com) |
| Os temas usam `var()`, `--alpha()`, `color-mix` e `oklch` | `presetTokens` de `packages/themes` |

## Decision

**Axis that decided it:** compatibilidade com os apps que vão usar a entrada.

- O piloto é desenvolvido e testado em Expo 58 e React Native 0.88. O peer `react-native` continua `>=0.81`, sem teste nas versões anteriores à 0.88.
- Os componentes usam o Uniwind. O dono escolheu entre ele e `StyleSheet` depois de abrir Button e Text no Expo Go, antes de Input, Checkbox e Card (dono, 2026-12-27).
- `uniwind` e `@rn-primitives/checkbox` são peers opcionais de `@tc96/ui`, como o `react-native`.
- Só o Checkbox usa o rn-primitives; os outros quatro usam os componentes do React Native. O estado parcial (`indeterminate`) é nosso: o rn-primitives só conhece marcado e desmarcado.
- Input e Checkbox recebem `invalid`, e não `aria-invalid` como na web: o React Native 0.88 não tem esse atributo.
- `bun run themes:build` gera as cores e os raios dos temas com valores finais (`packages/native/src/theme.css` e `themes.ts`), num formato que serve ao Uniwind e ao `StyleSheet`. As fontes dos presets ficam de fora: no celular, uma fonte precisa ser carregada pelo app.
- O app do piloto é um Storybook para React Native, `apps/storybook-native`, em Expo 58 e na interface leve (`@storybook/react-native-ui-lite`), que dispensa `reanimated` e `gesture-handler`. Ele vem da fase 6 para o piloto (dono, 2026-12-27). As stories ficam ao lado de cada componente, em `packages/native`.
- `bun run test:consumer:native` prova o pacote publicado num app Expo fora do repositório.
- A conferência visual é no aparelho do dono, com o Expo Go.
- `@tc96/ui/native` também leva os patterns que se encaixam no celular, em `packages/native/src/patterns/`; a lista está na fase 7 do [plano](../multiplatform-package/tasks/0001-phased-plan.md) (dono, 2026-12-27).
- As fases do `native` são feitas na branch `feat/native`, que entra em `main` só quando a última termina (dono, 2026-12-27).

A versão do React está na [decisão 0006](../../docs/decisions/0006-react-19-3-and-a-peer-range.md).

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| Manter o Expo SDK 54 | Nenhum app do dono o usa |
| `StyleSheet` com os tokens | O Uniwind leu as classes do pacote compilado no Android e no iOS, e o `StyleSheet` pediria outra forma de escrever cada variante |
| Escolher o Uniwind depois dos cinco componentes | Se ele reprovar, os cinco são refeitos |
| `uniwind` e `@rn-primitives/*` em `dependencies` | Todo app web os instalaria |
| Um app de teste com telas próprias | Seria descartado quando o Storybook chegasse |
| `@storybook/react-native-web-vite`, no navegador | Usa o React Native Web e não prova como o componente fica no celular |

## Consequences

- **Gains:** o piloto roda nas versões dos apps que vão usá-lo; as classes seguem os nomes da web.
- **Costs:** os testes automáticos rodam sem o Uniwind e não veem o visual final; a instalação do repositório passa a trazer o Expo e o React Native; o app nativo instala os peers à mão; `feat/native` precisa receber a `main` enquanto as fases durarem.
