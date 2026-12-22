# Foundations de tokens: plano

- **Status:** em andamento. Fases 0, 1 e 1b feitas; fase 2 a seguir.
- **Date:** 2026-12-21
- **Origin:** conversa com o dono em 2026-12-21: auditar as foundations (papel, limites, organização, uso com Tailwind, declaração, nomes) contra referências, separar tokens de temas e usar o Storybook como interface de teste e apresentação.

## Decisões gerais

- **Fronteira.** `@tc96/tokens` é o contrato: nomes, grupos, valores fixos, gerador da paleta e ligação com o Tailwind. `@tc96/themes` são os valores de cada tema. `themes` importa `tokens`, nunca o contrário (`bunfig.toml`).
- **Três camadas.** Paleta (interna, nunca vira classe) → significado (nomes shadcn/COSS, que não mudam) → componente (só onde um componente precisa de ajuste por tema).
- **Referência.** [shadcn theming](https://ui.shadcn.com/docs/theming), como guia e não como regra fixa: pares `x` / `x-foreground`, `:root` e `.dark`, `@theme inline`, o passo para adicionar uma cor. O que vai além é extensão nossa, no mesmo formato.
- **SSOT para agentes.** `docs/TOKENS.md` (o contrato) e `docs/THEMES.md` (os valores) são a fonte única. O `AGENTS.md` de cada pacote e as páginas de Foundations no Storybook apontam para eles. Toda fase que muda token ou tema atualiza esses docs no mesmo PR. `FOUNDATIONS.md` não é criado: `docs/foundations/` já são as regras de engenharia do harness.
- **API pública.** Nenhuma fase muda os exports de `@tc96/ui` sem confirmação do dono.

## Fases

| Fase | Entrega | Depende de |
|---|---|---|
| 0. Separação (feita) | `packages/tokens` separado de `packages/themes`, com regras de camada | — |
| 1. Alinhar ao shadcn e SSOT (feita) | `docs/TOKENS.md` e `docs/THEMES.md`; teste que reprova o `@theme inline` do `styles.css` do exemplo quando diverge de `tailwindThemeCss()`; `switch-track` e `code` saem de `status` para o grupo `component`; stories de Foundations uma pasta por foundation; token `radius` como referência de toda borda, `twincan` em 0.625rem; `destructive-foreground` no sentido COSS | 0 |
| 2. Kit de contraste | `Foundations/Contrast`: um kit de componentes por tema, claro e escuro, numa execução só; axe para texto (4,5:1) e teste de pares para ícone, borda e foco (3:1); exceções por tema; registro de decisão que substitui `docs/accessibility.md:24,63` | 1 |
| 3. Paleta | 12 tons por cor com função fixa, em `:root` e fora do `@theme`; tema a partir de poucas cores de partida; os usos de `bg-black`/`text-white` trocados por tokens de significado | 2 |
| 1b. Camadas e movimento (feita) | tokens de z, duração e curva; redução de movimento global; migração dos componentes. Proposta em [Camadas e movimento](#camadas-e-movimento) | 1 |
| 4. Valores fixos | altura de controle, estilos de texto com três pesos, sombras em 4 níveis (após spike) | 1 |
| 5. Camada de componente | variáveis por componente só onde um tema precisa | 3 e 4 |
| 6. Entrada pública | o que `@tc96/ui/tokens` exporta | dono |

## Critérios de validação

| Fase | Passa quando |
|---|---|
| 0 | `test:themes` e `test:registry` passam; `themes:check` igual byte a byte; `lint`, `typecheck` e `core:check` sem erro |
| 1 | `docs/TOKENS.md` e `docs/THEMES.md` existem, estão em `docs/index.md` e cada `AGENTS.md` de `tokens` e `themes` aponta para eles; o teste de `@theme inline` reprova uma divergência; `tokens.ts` não tem token de componente em `status`; `themes:check` passa; títulos das stories inalterados |
| 2 | a story roda uma vez (fora de `storybook-dark`); cobre todos os temas × 2 modos; zero violação de contraste fora das exceções; o teste de pares reprova um par abaixo de 3:1; cada exceção tem tema, par, motivo e dono |
| 3 | o CSS compilado não tem classe de paleta; lint barra classe de paleta em primitives, patterns e blocks; cada tema declara só cores de partida; o kit da fase 2 passa |
| 1b | lint barra `z-*` de 20 para cima, `duration-<número>` e `ease-[…]` soltos fora da lista de exceções; empilhamento interno só com 0, 1 e 10; toda animação tem um dos quatro propósitos; uma story por token em Foundations/Layers e Foundations/Motion com `play` conferindo o valor calculado; com redução de movimento ligada, dialog e sheet abrem e fecham e nada se desloca; o teste do `@theme` cobre o bloco fixo; stories dos componentes migrados passam |
| 4 | todo controle lê a altura do token; só três pesos; uma story por valor fixo com `play` conferindo o valor calculado |
| 5 | cada variável de componente é usada por algum tema e documentada |
| Toda fase | teste da camada mexida, `bun run typecheck`, `bun run lint`, `public-api:check` sem gravar baseline (só a fase 6 grava), `docs/TOKENS.md` e `docs/THEMES.md` atualizados |

## Pastas

```text
packages/tokens/src/
  index.ts
  tokens.ts          nomes e grupos de significado e de componente
  tailwind.ts        @theme inline e escala de raio
  layers.ts motion.ts                                                 (F1b)
  radius.ts typography.ts shadows.ts sizes.ts                         (F4)
  contrast.ts        pares fundo/texto e o mínimo de cada            (F2)
  palette/roles.ts palette/generate.ts                                (F3)

packages/themes/src/
  presets/  schema/  registry/  fonts/  apply/
  contrast-exceptions.ts                                              (F2)

apps/storybook/src/foundations/
  overview.mdx
  shared/theme-shapes.tsx
  colors/ typography/ radius/ shadows/
  motion/ layers/ (F1b)  contrast/ (F2)  palette/ (F3)  sizes/ (F4)

docs/TOKENS.md  docs/THEMES.md
```

## Sidebar do Storybook

```text
Foundations
  Overview
  Colors        Palette (doc), Groups
  Palette       Scale, Roles                                  (F3)
  Contrast      Doc, Kit, Pairs                               (F2)
  Typography    Families, Styles, Weights                     (F4: Styles, Weights)
  Radius        Scale
  Shadows       Levels, Surfaces, CustomCardShadow, ComponentOverride   (F4: Levels)
  Sizes         Control height                                (F4)
  Motion        Principles (doc), Durations, Easings, Reduced motion   (F1b)
  Layers        Scale                                         (F1b)
```

## Camadas e movimento

Adianta da fase 4 o que é z, duração e curva. `@tc96/tokens` passa a guardar valores fixos, que nenhum tema muda, num bloco `@theme` sem `inline`.

### Hoje

- z: 92 usos em 12 valores. `z-50` em 16 overlays; `z-60` e `z-[calc(9999-var(--toast-index))]` no toast; `z-20`, `z-30` e `z-40` em patterns (sidebar, chat, calendar, lista) com números diferentes para o mesmo papel; `z-0`, `z-1`, `z-2`, `z-10`, `z-[1]` e `z-[9]` dentro de componentes.
- Duração: 100, 150, 200 (21 usos), 250, 450, 500, 700 ms e a fórmula de arrasto do drawer. Popover e select usam o padrão do Tailwind, 150 ms.
- Curva: `ease-in-out` (9), `ease-linear` (4, sidebar), `ease-out` (1, gauge) e `cubic-bezier(0.32,0.72,0,1)` no drawer.
- Redução de movimento: 11 dos 13 arquivos que animam o abrir e fechar do Base UI não têm `motion-reduce`; `styles.css` não tem regra `prefers-reduced-motion`.

### Camadas

| Token | Valor | Quem usa |
|---|---|---|
| `--z-overlay` | 50 | tudo que abre num portal: dialog, alert-dialog, sheet, drawer, popover, menu, select, combobox, tooltip, preview-card |
| `--z-toast` | 60 | toast, acima de um dialog aberto |

- Um único token para overlays: o Base UI empilha pela ordem no DOM, então o popover aberto dentro de um dialog fica por cima.
- Empilhamento interno continua numérico, de 0 a 40. Na revisão, os usos de 20 a 40 ordenam elementos do mesmo componente entre si (cabeçalho da lista acima do grupo, alça de redimensionar acima do item do calendário); achatá-los em 0, 1 e 10 ou num `--z-sticky` único quebraria essa ordem. Por isso `--z-sticky` saiu e o check só barra de 50 para cima.
- O toast mantém a fórmula por índice, somada a `--z-toast`.

### Movimento

Princípio: movimento comunica, não decora. Toda animação serve a um destes propósitos; a que não serve é removida.

| Propósito | Exemplo |
|---|---|
| Feedback | confirma que a ação aconteceu: hover, clique, reação no chat |
| Orientação | mostra de onde o elemento vem e para onde vai: sheet, drawer, popover saindo do gatilho |
| Foco | leva o olhar a uma mudança importante: toast, erro de campo |
| Continuidade | mantém o contexto durante a troca: accordion, sidebar abrindo, valor de progress |

Durações, pelas faixas de uso:

| Token | Valor | Faixa | Uso | Muda em |
|---|---|---|---|---|
| `--duration-fast` | 150ms | 100–150ms, microfeedback | hover, clique, foco, scroll-area, reaction chip | scroll-area sobe de 100 |
| `--duration-normal` | 250ms | 200–300ms, transições pequenas | toggle, dropdown, popover, menu, select, tooltip, accordion, toast | os 21 usos de 200 sobem para 250 |
| `--duration-medium` | 400ms | 300–500ms, transições médias | dialog, alert-dialog, sheet, drawer, sidebar | dialog e sheet sobem de 200; drawer desce de 450 |
| `--duration-slow` | 600ms | 500ms+, coreografia | valor de progress, meter, gauge; depoimentos do login-10 | 500 sobe; gauge desce de 700 |

Curvas: substituem as do Tailwind com o mesmo nome, então `ease-out`, `ease-in` e `ease-in-out` já existentes passam a usá-las.

| Token | Valor | Quando |
|---|---|---|
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | desacelera: tudo que entra |
| `--ease-in` | `cubic-bezier(0.55, 0, 1, 0.45)` | acelera: tudo que sai |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | move entre dois estados: accordion, sidebar |
| `--ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | passa do ponto e volta: só feedback lúdico, como reaction chip e confirmação de toast; nunca em overlay |

- Overlays usam `ease-out` ao abrir e `ease-in` ao fechar, com os data-attributes de abertura e fechamento do Base UI.
- A curva do drawer passa para `ease-out`; a fórmula de duração por força de arrasto fica como exceção registrada.
- `ease-linear` fica só para movimento contínuo, como o spinner; a sidebar passa para `ease-in-out`.

Redução de movimento: uma regra global em `@media (prefers-reduced-motion: reduce)` zera as durações e o deslocamento; opacidade e cor continuam, porque são feedback e não movimento. Os 11 arquivos sem `motion-reduce` passam a respeitar a preferência sem edição própria. Inferência a provar em teste: o Base UI conclui abrir e fechar com duração quase zero (0.01ms), porque espera o fim da animação.

### Tailwind

- Curvas: o namespace `--ease-*` do Tailwind v4 já gera classes; `ease-spring` sai direto do `@theme`.
- Camadas e durações não têm namespace de tema no Tailwind v4; a leitura é `z-(--z-overlay)` e `duration-(--duration-normal)`. Um `@utility` para `z-overlay` e `duration-normal` é testado antes; sem ele, fica a forma longa.
- O bloco fixo entra no tema instalado e no `styles.css` do exemplo; o teste de divergência passa a cobri-lo.

### Tamanho

Cerca de 60 trocas de z e 45 de duração ou curva, em uns 35 arquivos de primitives e patterns. As mudanças de duração são visíveis (overlays mais lentos, de 200 para 250 ou 400ms); a revisão de `z-30`/`z-40` pode mudar comportamento. Se mudar, vira um segundo PR.

## Decisões tomadas

- F1 (dono, 2026-12-21): o `twincan` mantém `--radius: 0.625rem`, e o token `radius` é a referência de toda borda arredondada: o tema define só ele, e cada classe `rounded-*` deriva dele. Os tokens padrão podem seguir o COSS ou o shadcn; fica a escala de raio atual (somar e subtrair px até `xl`, multiplicar a partir de `2xl`) e o sentido COSS de `destructive-foreground`. A base de 8px (0.5rem) foi testada e revertida pelo dono.
- F1b (dono, 2026-12-21): camadas e movimento entram antes da fase 2. `@tc96/tokens` guarda valores fixos (z, duração, curva). Movimento segue quatro propósitos (feedback, orientação, foco, continuidade), quatro faixas de duração e as curvas `ease-out`, `ease-in`, `ease-in-out` e `ease-spring` dadas pelo dono.

- F1b (2026-12-21, na implementação): sem `--z-sticky`, pelo motivo em Camadas. Overlays sem duração própria (popover, select, tooltip, combobox, autocomplete, preview-card) seguem com `duration-fast`, o padrão; só ganham `duration-normal` se o dono pedir. Classes usam os namespaces do Tailwind (`--z-index-*`, `--transition-duration-*`, `--ease-*`), então são `z-overlay`, `duration-normal`, `ease-spring`. O check é `bun run motion:check`, com exceções em `scripts/motion-exceptions.json`. No Storybook, cada foundation tem Doc e Example; Shadows mostra a escala xs a lg e Surfaces mostra Background, Muted, Card, Popover e Sidebar com fundo, texto e sombra.

## Decisões pendentes

- F2: temas que reprovam no contraste são corrigidos, removidos ou exceção.
- F3: os 42 temas do tweakcn viram cores de partida, saem ou ficam como exceção.
- F4: spike de `--shadow-xs: var(--elevation-xs)` em `@theme inline`.
- F6: nome e conteúdo de `@tc96/ui/tokens`.
