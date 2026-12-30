# Acessibilidade e usabilidade

Fonte única das regras, boas práticas e uso de acessibilidade e usabilidade do tc96-parttens. O [doc de arquitetura](architecture/tc96-ui.md) e os `AGENTS.md` apontam para cá; o `AGENTS.md` de um pattern guarda só os invariantes de ARIA e foco daquele pattern.

## Camadas e responsabilidades

| Camada | Onde | Responsabilidade |
| --- | --- | --- |
| 1. Tema | `packages/themes/src/presets/` e `apps/example/packages/ui/src/styles.css` | Tokens do consumidor. Contraste nunca muda valor de token; a correção global é uma regra por `data-slot`. |
| 2. UI e patterns | `packages/primitives/src/components`, `packages/patterns/src`, `packages/blocks/src` | Markup, ARIA, foco e o par cor/superfície certo. Uma violação real se corrige aqui, onde o elemento encontra a superfície. |
| 3. Story | `apps/storybook/src/**/*.stories.tsx` | Renderiza cada estado e testa o comportamento no `play`. Não contorna o axe: uma exceção na story precisa de motivo em [Exceções](#exceções). |
| 4. Config do Storybook | `apps/storybook/.storybook/preview.ts` | O `@storybook/addon-a11y` com `test: 'error'` roda o axe depois de cada story; as regras e exclusões que valem para todas as stories ficam aqui. |
| 5. Runner | `@storybook/addon-vitest` em `apps/storybook/vitest.config.ts` | Executa render, `play` e axe no Chromium, nos projetos `storybook` (claro) e `storybook-dark` (escuro). |
| 6. Desenvolvimento | Storybook (`bun run storybook`) | O painel a11y e o "Run tests" da sidebar mostram a violação enquanto se trabalha. |
| 7. CI | `.github/workflows/storybook.yml`, job `play` | Roda a suíte inteira em 16 shards nos PRs `chore/release-*` e no disparo manual. O label `skip-storybook` e o input `skip-play` pulam só os plays; `storybook:build` e `docs:build` rodam. |

A validação de acessibilidade é das camadas 4 a 7. Nenhum script local de gate a substitui.

## Regras

- Todo pattern funciona por teclado, mostra o foco e é lido por leitor de tela.
- Contraste mínimo da WCAG 2.2: texto 4,5:1 (1.4.3); ícone, anel de foco e componente de interface 3:1 (1.4.11). Borda decorativa, que não identifica componente nem é objeto gráfico, não tem limite.
- Todo par vale no claro e no escuro, no preset `Twincan`, o padrão do tema do exemplo.
- Contraste se corrige sem mudar valor de token: os valores de `:root` e `.dark` do tema ficam como estão, e `packages/ui` não é editado por contraste. Um par que falha é um elemento sobre uma superfície para a qual seus tokens não foram feitos, então a correção fica onde ele encontra a superfície. Um redesenho do tema padrão decidido pelo dono não é uma correção de contraste e pode mudar tokens ([ADR 0035](../.specs/adr/0035-twincan-tones.md)). A correção fica:
  - Num ponto: o elemento usa o foreground da superfície onde está, com opacidade quando precisa de tom (`bg-primary-foreground/16 text-primary-foreground` na dica do `RecordDialog`). Num componente do COSS isso é sobrescrita.
  - Global, quando um componente do COSS falha onde quer que apareça: uma regra no `styles.css` do exemplo restrita ao `data-slot` do componente (`[data-slot="switch"] { --input: var(--switch-track); }`), registrada como nota para o consumidor.
- Nada só no hover: toda affordance que aparece no hover também aparece no foco (`group-focus-within`, `focus-visible`) e em `pointer-coarse`, porque `hover:` não dispara em toque.
- Cor só de token semântico; cor crua (`bg-yellow-*`, `#c65c50`, `text-amber-500`) ignora o tema do consumidor.
- Cor nunca é o único portador de significado: um marcador de cor é `aria-hidden` e o texto ao lado carrega o sentido.
- Popups e listas têm nome acessível. Mensagem de erro usa `text-destructive-foreground`, como o `Field` do COSS.

## Boas práticas

Interação:

- **Arraste.** O dnd-kit transforma o ativador em botão, e um botão esconde o que contém da tecnologia assistiva. O ativador de teclado do card do kanban e do item do calendar é uma alça dedicada, um botão com ícone de grip que só aparece no foco por teclado; o card continua um contêiner comum, com as ações acessíveis. O ponteiro e o toque pegam o card ou o item inteiro, exceto botões, campos e itens de menu; o botão que abre o card só arrasta depois da distância mínima. Sem arraste, não há alça.
- **Redimensionar no time grid.** As bordas superior e inferior do bloco só atendem ao ponteiro e não entram na ordem de tabulação. O teclado redimensiona pela alça de mover (Alt+setas para o início, Shift+setas para o fim, uma linha da grade por vez), e o item mantém duas paradas de tabulação, como o card do kanban. O resultado sai pelo mesmo `onRecordReschedule` do arraste. Item sem fim, item de dia inteiro e chip do mês não redimensionam.
- **Troca de coluna no kanban.** O React é o único dono do nó do card entre colunas: entre colunas a troca passa pelo estado, porque um nó movido por fora do React quebra o `removeChild`. Na mesma coluna, o plugin de ordenação otimista do dnd-kit reordena o DOM.

Semântica:

- **Popover em vez de menu.** `ViewSwitcher` abre um popover (`role="dialog"`), porque reúne um campo de busca e, em cada view, um botão de opções, e um `role="menu"` não pode conter nenhum dos dois. Rótulo de grupo, separador e estado vazio são elementos comuns; entre as views o teclado usa Tab, e as opções de cada view ficam num menu próprio. Escolher, criar ou usar uma opção fecha o popover.
- **Par rótulo e valor.** Cada `RecordGroupRow` é um `dl` com um `dt` (rótulo) e um `dd` (valor), e o corpo do grupo é um `div`, porque o corpo também recebe links, itens, subgrupos e o `Checklist`, que um `dl` não aceita como filhos. O leitor de tela anuncia cada linha como uma lista de um item. O `dd` hospeda o editor de `properties`, que mantém o nome do seu `ariaLabel`. Não usar `role="group"` por linha (ARIA para refazer o que o HTML já tem) nem tabela (promete cabeçalhos de coluna que o par não tem).

Foco:

- O gatilho que remove o outline nativo deixa o anel no contêiner: o chip do calendar e o `KanbanCard` desenham `has-focus-visible:ring-2 ring-primary` no `article`.
- `outline-none` vem sempre com `focus-visible:` na mesma string ou no invólucro, como no COSS.
- Campo de texto editável (o campo do `EditableText`, o corpo do editor e o `EditorTitle`) usa o cursor como indicador de foco, sem fundo de foco.

Classes e tokens:

- Um condicional interno emite uma classe só por propriedade; nunca duas utilities da mesma propriedade para o merge do `cn` escolher.
- Estado que já está num atributo é estilizado pelo atributo (`data-highlighted:` na opção do menu `/`).
- Texto de ~10 px é `text-[0.625rem]` (rótulos de hora do calendar, iniciais do `Avatar` `sm` e do avatar de 16 px das properties de pessoa). Nota para o consumidor: um `--text-2xs: 0.625rem` no tema cobre todos.
- Destaque e realce usam token: a marca do editor é `bg-warning/30` (`/25` no escuro) e o ícone das abas de modo usa `bg-primary text-primary-foreground`.

## Uso

Desenvolver:

- `bun run storybook` e o painel a11y da story mostram as violações do axe. O "Run tests" da sidebar roda `play` e axe da story aberta.
- Conferir a story no claro e no escuro pelo global `theme` da toolbar. Presets alternativos (pincel) servem para leitura visual; verificação, axe e razões usam o `Twincan`.
- O invólucro de uma story não tem fundo: a página herda `bg-background` e o contraste do card continua visível.

Testar:

- `bun run storybook:test` roda cada story duas vezes: no projeto `storybook`, claro, e no `storybook-dark`, que inicia a story com o global `theme` em `dark`. Uma violação do axe reprova (`parameters.a11y.test: 'error'`).
- Para uma pasta: `cd apps/storybook && bunx vitest run src/patterns/<pattern>`.
- Um `play` termina num estado estável. Quando algo depende do fechamento de um popup, o `play` espera por ele com uma asserção de comportamento: o `listbox` do `Select` continua montado depois de fechar, então as stories de `SelectProperty` esperam `queryByRole('listbox')` ficar nulo.

Medir e registrar contraste:

- Cores computadas no navegador, convertidas para sRGB e com o alfa composto sobre a superfície efetiva, como faz o axe.
- Ao refinar um pattern visual, auditar contraste (com as razões numéricas), espaçamento e composição, e conferir um screenshot claro e um escuro da story.
- Toda correção registra a decisão e o motivo em [Registros de contraste](#registros-de-contraste). A razão de um par de tokens do `Twincan` fica só em [Tons atuais do `Twincan`](#tons-atuais-do-twincan), para uma troca de tom atualizar um lugar. Um preset novo registra o seu em [Temas do exemplo](#temas-do-exemplo).

## Exceções

- **Global: guardas de foco do Base UI.** `a11y.context.exclude` em `apps/storybook/.storybook/preview.ts` tira `[data-base-ui-focus-guard]` do axe em todas as stories. O `FloatingFocusManager` do Base UI cerca todo popup aberto ou fechando com dois `span` visualmente ocultos, `tabindex=0` sob `aria-hidden`, que seguram o Tab e devolvem o foco ao lugar certo; o axe os reprova em `aria-hidden-focus` sem saber que eles nunca ficam com o foco. Nenhuma story contorna isso por conta própria.
- **Contraste:** nenhuma story desliga a regra `color-contrast`.
- **Conteúdo recarregando:** com `pending` e registros já na tela, eles ficam em `opacity-60` e sem clique, decisão do dono de 2026-12-05, e o texto atenuado fica abaixo de 4,5:1 enquanto a nova leitura não chega. Nenhuma story desenha esse estado; o teste é `packages/patterns/src/collection/composition/collection-layout-reloading.test.tsx`. A região `role="status"` (`aria-live="polite"`, só para leitor de tela) fica sempre montada ao lado do conteúdo e diz o `labels.loading` do bloco só enquanto recarrega; na primeira carga quem fala é o esqueleto.
- Uma exceção nova entra aqui, com o motivo, antes de entrar na story.

## Registros de contraste

### Temas do exemplo

Contraste dos presets, medido em 2026-10-21 nas cores computadas de cada preset no Storybook (convertidas para sRGB num canvas, com o alfa composto sobre a superfície; texto 4,5:1, anel e trilho do `Switch` 3:1). Pares: `foreground` sobre `background`; `muted-foreground` sobre `background`, `card` e `muted`; `card-foreground`, `popover-foreground`, `primary-foreground` e `secondary-foreground` sobre a própria superfície; `accent-foreground` sobre o `accent` em `popover`; `destructive-foreground` sobre `background` e `card`; texto branco sobre `destructive`; `info-`, `success-` e `warning-foreground` sobre `background`; os três pares de texto do sidebar; `ring` sobre `background`; `sidebar-ring` sobre `sidebar`; `switch-track` sobre `card`. O `Twincan` mudou depois dessa medição; os valores dele estão em [Tons atuais do `Twincan`](#tons-atuais-do-twincan).

Os presets de origem tweakcn entraram como publicados, e o par abaixo do limite é do preset: nota para o consumidor que adotar um deles. Os mais comuns, contando presets com falha em pelo menos um modo: texto branco sobre `destructive` em 35 dos 42 (o `destructive` do tweakcn é quase sempre `oklch(0.6368 0.2078 25.33)`, 3,76:1), `muted-foreground` sobre `muted` em 27, `primary-foreground` sobre `primary` em 24 (25 no sidebar) e `sidebar-ring` em 21. Só T3 Chat passa em tudo, nos dois modos.

| Preset | Claro | Escuro |
| --- | --- | --- |
| Amber Minimal | white/destructive 3,76; sidebar-primary-foreground/sidebar-primary 2,15; ring/background 2,15; sidebar-ring/sidebar 2,06 | white/destructive 3,76; sidebar-primary-foreground/sidebar-primary 2,15 |
| Amethyst Haze | muted-foreground/muted 3,85; primary-foreground/primary 3,64; white/destructive 3,73; sidebar-primary-foreground/sidebar-primary 3,64 | white/destructive 2,99 |
| Bold Tech | primary-foreground/primary 4,23; white/destructive 3,76; sidebar-primary-foreground/sidebar-primary 4,23 | primary-foreground/primary 4,23; white/destructive 3,76; sidebar-primary-foreground/sidebar-primary 4,23 |
| Bubblegum | muted-foreground/background 3,57; muted-foreground/card 3,71; muted-foreground/muted 3,04; primary-foreground/primary 3,99; white/destructive 2,79; success-foreground/background 4,46; warning-foreground/background 4,19; sidebar-primary-foreground/sidebar-primary 3,53; ring/background 2,40; sidebar-ring/sidebar 2,69 | accent-foreground/accent 2,54; white/destructive 3,28; sidebar-primary-foreground/sidebar-primary 3,53 |
| Caffeine | white/destructive 3,87; sidebar-ring/sidebar 1,98 | white/destructive 3,87 |
| Candyland | muted-foreground/muted 3,59; white/destructive 3,76; ring/background 1,46; sidebar-ring/sidebar 1,46 | muted-foreground/muted 3,86; destructive-foreground/card 4,37; white/destructive 3,76 |
| Catppuccin | muted-foreground/background 4,37; muted-foreground/muted 3,73; accent-foreground/accent 2,79; warning-foreground/background 4,45; sidebar-accent-foreground/sidebar-accent 2,79 | white/destructive 2,32 |
| Claude | muted-foreground/background 3,65; muted-foreground/card 3,65; muted-foreground/muted 3,17; primary-foreground/primary 3,90; sidebar-primary-foreground/sidebar-primary 3,77; sidebar-ring/sidebar 1,86 | primary-foreground/primary 3,12; white/destructive 3,76 |
| Claymorphism | muted-foreground/background 3,85; muted-foreground/card 4,43; muted-foreground/muted 3,85; primary-foreground/primary 4,47; white/destructive 3,76; success-foreground/background 4,27; warning-foreground/background 4,01; sidebar-primary-foreground/sidebar-primary 4,47 | white/destructive 3,76 |
| Clean Slate | muted-foreground/muted 4,39; primary-foreground/primary 4,47; white/destructive 3,76; sidebar-primary-foreground/sidebar-primary 4,47 | white/destructive 3,76 |
| Cosmic Night | muted-foreground/muted 4,47; white/destructive 3,11 | white/destructive 3,11 |
| Cyberpunk | primary-foreground/primary 3,45; white/destructive 3,55; sidebar-primary-foreground/sidebar-primary 3,45 | muted-foreground/card 4,44; primary-foreground/primary 3,45; white/destructive 3,55; sidebar-primary-foreground/sidebar-primary 3,45 |
| Darkmatter | muted-foreground/muted 4,39; primary-foreground/primary 3,12; white/destructive 3,76; sidebar-primary-foreground/sidebar-primary 3,12; sidebar-ring/sidebar 2,83 | muted-foreground/muted 4,49; white/destructive 3,96 |
| Doom 64 | muted-foreground/card 4,09; muted-foreground/muted 4,47; accent-foreground/accent 4,11; destructive-foreground/background 4,00; destructive-foreground/card 2,96; white/destructive 2,79; info-foreground/background 4,25; success-foreground/background 3,34; warning-foreground/background 3,13; sidebar-accent-foreground/sidebar-accent 4,11; switch-track/card 2,90 | primary-foreground/primary 4,23; white/destructive 2,04; sidebar-primary-foreground/sidebar-primary 4,23 |
| Elegant Luxury | nenhum | white/destructive 3,76; ring/background 2,70; sidebar-ring/sidebar 2,70 |
| Finple, os seis tons (calculado dos hex em 2026-12-26) | nenhum | nenhum |
| Graphite | muted-foreground/muted 4,07; warning-foreground/background 4,41 | muted-foreground/background 4,41; muted-foreground/card 4,13; muted-foreground/muted 3,63; white/destructive 3,35 |
| Kodama Grove | muted-foreground/background 3,05; muted-foreground/card 3,19; muted-foreground/muted 2,80; primary-foreground/primary 2,87; destructive-foreground/background 4,48; white/destructive 2,64; success-foreground/background 3,74; warning-foreground/background 3,51; sidebar-primary-foreground/sidebar-primary 2,23; ring/background 1,61; sidebar-ring/sidebar 1,52 | muted-foreground/card 4,24; muted-foreground/muted 3,74; destructive-foreground/background 4,22; destructive-foreground/card 3,79; white/destructive 3,64 |
| Lemind (calculado dos valores em 2026-12-28) | nenhum | nenhum |
| Midnight Bloom | muted-foreground/muted 2,93; accent-foreground/accent 3,22; white/destructive 3,76; sidebar-accent-foreground/sidebar-accent 3,22 | muted-foreground/muted 3,86; accent-foreground/accent 2,36; destructive-foreground/card 4,37; white/destructive 3,76; sidebar-accent-foreground/sidebar-accent 2,36 |
| Mocha Mousse | muted-foreground/background 4,48; muted-foreground/card 4,48; muted-foreground/muted 3,22; primary-foreground/primary 3,90; secondary-foreground/secondary 2,25; warning-foreground/background 4,39; sidebar-accent-foreground/sidebar-accent 2,45; sidebar-primary-foreground/sidebar-primary 3,90; sidebar-ring/sidebar 2,79 | muted-foreground/muted 4,14; secondary-foreground/secondary 4,48; destructive-foreground/card 4,26; white/destructive 2,99 |
| Modern Minimal | primary-foreground/primary 3,68; white/destructive 3,76; sidebar-primary-foreground/sidebar-primary 3,68 | primary-foreground/primary 3,68; white/destructive 3,76; sidebar-primary-foreground/sidebar-primary 3,68 |
| Mono | muted-foreground/muted 4,48; ring/background 2,58; sidebar-ring/sidebar 2,48 | white/destructive 2,89; sidebar-ring/sidebar 2,29 |
| Nature | nenhum | accent-foreground/accent 3,47; destructive-foreground/card 4,14; sidebar-accent-foreground/sidebar-accent 3,47 |
| Neo Brutalism | primary-foreground/primary 3,64; sidebar-primary-foreground/sidebar-primary 3,64 | destructive-foreground/card 4,37; white/destructive 1,00 |
| Northern Lights | muted-foreground/muted 3,59; primary-foreground/primary 3,05; secondary-foreground/secondary 2,97; white/destructive 3,76; sidebar-primary-foreground/sidebar-primary 3,05; ring/background 2,89; sidebar-ring/sidebar 2,89 | muted-foreground/muted 3,86; primary-foreground/primary 3,05; secondary-foreground/secondary 3,26; accent-foreground/accent 2,36; destructive-foreground/card 4,37; white/destructive 3,76; sidebar-accent-foreground/sidebar-accent 2,36; sidebar-primary-foreground/sidebar-primary 3,05 |
| Notebook | white/destructive 3,22; ring/background 2,48; sidebar-ring/sidebar 2,29 | muted-foreground/muted 3,67; secondary-foreground/secondary 3,79; destructive-foreground/card 4,37; white/destructive 1,96 |
| Ocean Breeze | muted-foreground/muted 4,39; primary-foreground/primary 2,28; white/destructive 3,76; sidebar-primary-foreground/sidebar-primary 2,28; ring/background 2,12; sidebar-ring/sidebar 1,99 | muted-foreground/background 3,69; muted-foreground/card 3,03; muted-foreground/muted 3,35; accent-foreground/accent 4,02; white/destructive 3,76; sidebar-accent-foreground/sidebar-accent 4,02 |
| Pastel Dreams | muted-foreground/background 4,41; muted-foreground/muted 4,10; primary-foreground/primary 2,72; white/destructive 1,90; sidebar-primary-foreground/sidebar-primary 2,72; ring/background 2,48; sidebar-ring/sidebar 2,04 | white/destructive 1,90 |
| Perpetuity | muted-foreground/background 4,21; muted-foreground/muted 3,97; primary-foreground/primary 4,42; warning-foreground/background 4,35; sidebar-primary-foreground/sidebar-primary 4,42 | white/destructive 4,08 |
| Quantum Rose | muted-foreground/background 4,39; muted-foreground/muted 4,03 | white/destructive 3,61 |
| Retro Arcade | secondary-foreground/secondary 3,16; sidebar-accent-foreground/sidebar-accent 3,16 | muted-foreground/muted 2,01; secondary-foreground/secondary 3,16; sidebar-accent-foreground/sidebar-accent 3,16 |
| Sage Garden | muted-foreground/muted 3,88; primary-foreground/primary 3,40; sidebar-primary-foreground/sidebar-primary 3,40 | white/destructive 3,76; sidebar-primary-foreground/sidebar-primary 3,40 |
| Soft Pop | secondary-foreground/secondary 2,49; white/destructive 3,76; ring/background 1,88; sidebar-ring/sidebar 1,88 | white/destructive 2,77 |
| Solar Dusk | muted-foreground/card 4,38; muted-foreground/muted 3,98; secondary-foreground/secondary 4,45 | primary-foreground/primary 2,80; sidebar-primary-foreground/sidebar-primary 2,80 |
| Starry Night | accent-foreground/accent 2,63; ring/background 1,45; sidebar-ring/sidebar 1,29 | muted-foreground/card 4,23 |
| Sunset Horizon | muted-foreground/muted 4,32; primary-foreground/primary 2,50; secondary-foreground/secondary 4,39; white/destructive 4,17; sidebar-primary-foreground/sidebar-primary 2,50; ring/background 2,39; sidebar-ring/sidebar 2,25 | primary-foreground/primary 2,50; destructive-foreground/card 4,46; white/destructive 4,17; sidebar-primary-foreground/sidebar-primary 2,50 |
| Supabase | ring/background 1,54; sidebar-ring/sidebar 1,54 | nenhum |
| T3 Chat | nenhum | nenhum |
| Tangerine | muted-foreground/background 4,04; primary-foreground/primary 3,63; white/destructive 3,76; success-foreground/background 4,48; warning-foreground/background 4,20; sidebar-primary-foreground/sidebar-primary 3,63; sidebar-ring/sidebar 2,72 | primary-foreground/primary 3,63; white/destructive 3,76; sidebar-primary-foreground/sidebar-primary 3,63 |
| Twitter | primary-foreground/primary 2,94; accent-foreground/accent 2,46; white/destructive 4,11; sidebar-accent-foreground/sidebar-accent 2,46; sidebar-primary-foreground/sidebar-primary 2,94; ring/background 2,83; sidebar-ring/sidebar 2,66 | muted-foreground/card 3,88; muted-foreground/muted 3,88; primary-foreground/primary 2,97; white/destructive 4,11; sidebar-primary-foreground/sidebar-primary 2,83 |
| Vercel | white/destructive 3,85 | white/destructive 3,04 |
| Vintage Paper | muted-foreground/muted 4,08; primary-foreground/primary 3,73; warning-foreground/background 4,46; sidebar-primary-foreground/sidebar-primary 3,73; sidebar-ring/sidebar 2,98 | destructive-foreground/card 4,35 |
| Violet Bloom | accent-foreground/accent 4,27; white/destructive 3,85 | primary-foreground/primary 4,13; white/destructive 2,77; sidebar-accent-foreground/sidebar-accent 3,38; sidebar-primary-foreground/sidebar-primary 4,13 |

### Tons atuais do `Twincan`

Fonte única das razões do `Twincan`, com os tons de 2026-12-28 ([ADR 0035](../.specs/adr/0035-twincan-tones.md)). Uma razão do `Twincan` citada em outro doc com data anterior foi medida com os tons antigos e não vale mais.

Medido no navegador, com o alfa composto sobre a superfície ([PR #1141](https://github.com/gblsmlo/tc96-ui/pull/1141)). O axe `color-contrast` passou, nessa data, em 210 stories, no claro e no escuro.

| Par | Claro | Escuro |
| --- | --- | --- |
| `foreground` / `background` | 12,51 | 13,20 |
| `card-foreground` / `card` | 13,07 | 11,82 |
| `primary-foreground` / `primary` | 9,85 | 13,93 |
| `muted-foreground` sobre `background` | 5,48 | 6,41 |
| `muted-foreground` sobre `card` | 5,73 | 5,74 |
| `muted-foreground` sobre `muted` em `card` | 5,16 | 4,87 |
| `sidebar-foreground` / `sidebar` | 6,64 | 7,15 |
| Item ativo do sidebar | 11,49 | 14,36 |
| `ring` sobre `card` | 4,79 | 5,74 |
| `sidebar-ring` / `sidebar` | 4,16 | 7,15 |
| `switch-track` / `card` | 3,49 | 3,17 |
| `sidebar` × `background` | 1,10 | 1,12 |
| `card` × `background` | 1,04 | 1,12 |
| Conteúdo do `RecordGroup` (80% de `foreground` com `muted-foreground`) sobre `background` | 10,74 | 11,57 |
| Conteúdo do `RecordGroup` sobre `card` | 11,22 | 10,36 |

Calculado em 2026-12-28 a partir de `packages/themes/src/presets/twincan.ts` e das cores do Tailwind 4.3.3, resolvidos e compostos no Chromium, sem abrir a story de cada componente. `popover` tem o mesmo valor de `card`. Cada célula traz a razão sobre `background` e, depois da barra, sobre `card`.

| Par | Claro | Escuro | Limite |
| --- | --- | --- | --- |
| `foreground` sobre `accent`, `secondary` ou `muted` | 11,26 / 11,78 | 11,35 / 10,14 | 4,5 |
| `muted-foreground` sobre `accent`, `secondary` ou `muted` | 4,93 / 5,16 | 5,51 / 4,92 | 4,5 |
| `muted-foreground/96` sobre `muted` | 4,51 / 4,72 | 5,17 / 4,68 | 4,5 |
| `accent-foreground/72` ou `foreground/72` sobre `accent` | 4,99 / 5,06 | 6,62 / 6,09 | 4,5 |
| `foreground` sobre `border` (iniciais do `Avatar`) | 10,39 / 10,89 | 10,74 / 9,54 | 4,5 |
| `muted-foreground` sobre `border` (`AvatarGroupCount`) | 4,55 / 4,77 | 5,21 / 4,63 | 4,5 |
| `destructive-foreground` | 6,15 / 6,42 | 5,74 / 5,14 | 4,5 |
| `destructive-foreground` sobre `destructive/8` (`/16` no escuro) | 5,34 / 5,59 | 5,28 / 4,80 | 4,5 |
| `success-foreground` | 5,14 / 5,36 | 8,55 / 7,65 | 4,5 |
| `success-foreground` sobre `success/8` (`/16` no escuro) | 4,77 / 4,99 | 6,64 / 5,92 | 4,5 |
| `warning-foreground` | 4,82 / 5,03 | 9,62 / 8,61 | 4,5 |
| `warning-foreground` sobre `warning/8` (`/16` no escuro) | 4,53 / 4,73 | 7,08 / 6,31 | 4,5 |
| `info-foreground` | 6,54 / 6,83 | 6,28 / 5,62 | 4,5 |
| `info-foreground` sobre `info/8` (`/16` no escuro) | 5,96 / 6,23 | 5,17 / 4,67 | 4,5 |
| `purple-foreground` (ícone) | 6,99 / 7,30 | 5,81 / 5,20 | 3 |
| `teal-foreground` (ícone) | 3,51 / 3,67 | 6,84 / 6,12 | 3 |
| `destructive` (ícone) | 4,57 / 4,77 | 3,47 / 3,11 | 3 |
| `destructive` (ícone) sobre `destructive/6` | 4,11 / 4,30 | 3,40 / 3,04 | 3 |
| `primary` (gráfico) | 9,85 / 10,28 | 13,20 / 11,82 | 3 |
| `ring` | 4,58 / 4,79 | 6,41 / 5,74 | 3 |
| `border` (decorativa) | 1,20 / 1,20 | 1,23 / 1,24 | nenhum |

Sobre superfícies próprias: texto branco sobre `destructive` 4,77 nos dois modos e, no hover (`destructive/90` sobre `background`), 4,54 no claro e 5,54 no escuro.

Na linha e na célula selecionadas do `DataGrid` e na linha selecionada do `DataTable`, o fundo é `--background` com 4% de preto (4% de branco no escuro): `muted-foreground` fica em 5,02 no claro e 5,74 no escuro, e `destructive-foreground` em 5,63 e 5,14. A célula selecionada dentro de uma linha selecionada usa 8%: 4,58 e 5,07, e 5,14 e 4,54. Um status ali é um `StatusBadge`, porque o `warning-foreground` solto fica em 4,41 no claro.

Par calculado abaixo do limite, que o axe das stories não vê porque depende de hover:

- **`Wizard`, hover da etapa, claro:** a descrição (`muted-foreground`) sobre `accent` sobre o `muted` do plano de trás fica em 4,42 com o wizard sobre `background`; sobre `card`, 4,63.

### `Button` `destructive`

O variant pinta `text-white` sobre `bg-destructive` (`hover:bg-destructive/90`). O `--destructive` do `Twincan` é `red-600` nos dois modos, porque com `red-500` o rótulo ficava abaixo de 4,5:1. Texto destrutivo sobre superfície usa `text-destructive-foreground`, nunca `text-destructive`: nenhum valor de `--destructive` serve ao rótulo branco e ao texto sobre o fundo escuro ao mesmo tempo, porque o rótulo exige luminância relativa abaixo de 0,18 e o texto acima dela. O texto de erro e de alerta e o asterisco obrigatório do `Editable` usam `destructive-foreground`. O asterisco é medido em `getComputedStyle(label, '::after').color`.

### `RecordDialog`

Com `submitOnModEnter`, o botão de enviar mostra um `Kbd` (`⌘ ↵` ou `Ctrl ↵`) sobre `bg-primary`. O `Kbd` do COSS pinta `bg-muted text-muted-foreground`, par feito para `background` e `muted`, que reprova sobre `primary`; ali a dica usa `bg-primary-foreground/16 text-primary-foreground` (`record-dialog-submit-hint`). Calculado com os tons atuais do `Twincan`: 6,25:1 no claro e 10,09:1 no escuro em repouso, 4,93:1 e 8,46:1 no hover (`bg-primary/90` sobre `background`). O axe confere a dica em `Patterns/RecordDialog`, `ModEnter`, nos dois temas.

A tecla é `aria-hidden` e decorativa, então fica fora do 3:1 de gráfico, e a dica não usa opacidade no texto. Nota para o consumidor: num tema com `primary`/`primary-foreground` perto de 4,5:1, a tecla de 16% leva a dica abaixo do mínimo; o ajuste é uma regra no `styles.css` restrita a `[data-slot="record-dialog-submit-hint"]`, sem mudar tokens.

### `RichTextEditor`

O Slate aplica `opacity: 0.333` inline no `span[data-slate-placeholder]`, e com ela o placeholder reprova nos dois temas; o `renderPlaceholder` sobrescreve só a opacidade (`opacity: 1`), e o placeholder fica no `muted-foreground`. A story `Default` de `Patterns/Rich Text Editor` deixa o editor vazio para o axe checar o par.

### `DataTable`

O gatilho da agregação no rodapé é um `Button` `ghost`, com `bg-accent` no hover e no pressionado. O rótulo (`Contagem`, `Soma`) é `text-muted-foreground` em repouso e `text-accent-foreground/72` sobre o `accent` (`group-hover/aggregation`, `group-data-pressed/aggregation`), para ter mais folga que o `muted-foreground` sobre o `accent`.

### `Inbox`

Vencimento em tom de atenção no bloco `Blocks/Data/Inbox`: na linha selecionada, `--warning-foreground` puro reprovou no axe no claro; ali o texto passa a ser `--warning-foreground` misturado a 90% com `--foreground`, sem mudar token. O tom de erro (`--destructive-foreground`) não muda.

### `Documents1`

O tipo do documento é um ícone num `IconFrame` antes do título, com o nome do tipo em texto só para leitores de tela. O tom do tipo pinta só o ícone: `teal-foreground` no claro passa do 3:1 de ícone e não chega aos 4,5:1 de texto.

### `state-surface`

O título usa `foreground`, a descrição `muted-foreground`, e o ícone `text-foreground` sobre `bg-muted/60` (calculado sobre `background`: 11,77:1 no claro e 12,12:1 no escuro) ou `var(--destructive)` sobre o fundo de 6%. O par de menor margem é o ícone `destructive` no escuro, 3,40:1 sobre `background` e 3,04:1 sobre `card`, para um limite de 3:1.

### `record-preview`

O `RecordPreview` pinta `bg-background` desde 2026-12-28 (ADR 0035), então valem os pares sobre `background`. O rodapé pinta `muted/72`: `muted-foreground` sobre ele fica em 5,11:1 no claro e 5,74:1 no escuro (calculado).

### `record-group`

- **Linha:** o rótulo usa `muted-foreground`, e o valor, o título do item e o do subgrupo usam 80% de `foreground` misturado com `muted-foreground`, numa classe de `record-group/lib/variants.ts`. No hover (`accent`) o rótulo é o par de menor margem: 4,93:1 no claro sobre `background` e 4,92:1 no escuro sobre `card`.
- **`card` e `inset`:** o invólucro é o `Card` do tema, e valem os pares sobre `card`.
- **Métricas (`RecordGroupMetrics`):** o bloco pinta `muted` sobre `card`; o rótulo e o `target` usam `muted-foreground`, e o valor usa `card-foreground`.
- **`StatusBadge`:** o fundo é a cor do status a 4% (8% no escuro) e o texto é a cor misturada a 60% com `--foreground`. Medido em 2026-12-27 nos 53 presets, sobre a página e o card, 8 de 530 combinações ficaram abaixo de 4,5:1, em `kodama-grove`, `doom-64`, `bubblegum` e `retro-arcade`. Com os tons atuais do `Twincan` (calculado), o pior par fica em 6,76:1 na página ou no card, 6,53:1 na linha selecionada do `DataTable` e do `DataGrid` e 5,96:1 na célula selecionada dentro dela.
- **`actionsAlign`:** o botão `ghost` usa `foreground`, também sobre o `accent` do hover.

### `settings`

As vitrines de `Patterns/Surfaces/Settings` em que este contraste foi medido (Project Statuses, Tags, Preferences e Automation) saíram do Storybook ([PR #711](https://github.com/gblsmlo/tc96-ui/pull/711)), e as medidas saíram com elas. O que continua valendo:

- **Trilho do `Switch` desligado:** o `bg-input` do COSS não chega a 3:1. O tema do exemplo redefine `--input` como `--switch-track` só em `[data-slot="switch"]` (45% de preto no claro, 38% de branco no escuro), e as bordas de `Input` e `SelectTrigger` seguem em `--input`.
- **Bolinha ou ícone de cor crua do Tailwind:** tons 700 no claro e 500 no escuro (`bg-red-700 dark:bg-red-500`), porque vários tons 500 ficam abaixo de 3:1 sobre o card branco. A bolinha é `aria-hidden`, e o nome ao lado carrega o significado.

### `checklist`

O texto usa `foreground` e `muted-foreground` sobre `bg-card`. O prazo de cada item usa os tokens de texto do tema, `text-destructive-foreground` quando vencido e `text-warning-foreground` quando vence hoje, no lugar de `text-destructive` e da cor crua `text-amber-500`, que reprovavam no claro.

### `ScheduleProperty`

As stories de `Patterns/Properties/ScheduleProperty` passam no axe nos dois temas sem exceção.

### `PeopleProperty` e `TagsProperty`

O `supportingLabel` de uma pessoa dentro do chip de `PeopleProperty` é `in-data-[slot=combobox-chip]:text-foreground/72` em `person-option-content.tsx`, escolha do dono: em `muted-foreground` sobre o `accent` do chip ele reprovou no escuro, e `text-foreground/64` reprovou no claro. Fora do chip o rótulo segue em `muted-foreground`. O placeholder de um `TagsProperty` somente leitura e vazio usa `muted-foreground` sobre o badge `secondary`.

### Placeholder de `PropertySurface`

O placeholder de uma propriedade vazia (`data-empty="true"`, como "Não informado") usa `text-foreground`, no badge e na superfície `plain`, decisão do dono de 2026-12-06: em `text-muted-foreground` ele reprovou no escuro dentro de um `RecordGroup` em card. O que marca a ausência é o badge `outline` e o texto do placeholder, não a cor.

### Abas do `RecordPreviewView`

As abas do `RecordPreviewView` são um `SegmentedControl` (dono, 2026-12-06), e as inativas usam `text-foreground`: em `text-muted-foreground/96` sobre o `bg-muted` do controle elas reprovaram no escuro. A aba ativa continua marcada pelo indicador `background`/`input`.

### `PropertySurface` `plain` interativa

O gatilho `plain` (um `button` ou `a`) pinta a caixa `secondary` no hover, no foco por teclado e com o popup aberto, com o texto em `secondary-foreground` (issue #424). A caixa quase não se separa do fundo, como o `Badge` `secondary`; o indicador de foco é o anel `ring` de 2px.

### `widgets`

Nota de token para o consumidor: sem borda, o widget se separa da página só pelo degrau de `card` sobre `background` (1,04:1 no claro e 1,12:1 no escuro). A borda do card não é objeto gráfico nem identifica componente (WCAG 1.4.11 não se aplica), então não há limiar, e uma separação mais forte é escolha do consumidor, por `--card` ou por sombra.

Os avatares sobrepostos usam o `AvatarGroup`, que os separa pelo recorte da máscara, sem anel.

Preenchimentos gráficos são do tema do consumidor, e alguns ficam abaixo de 3:1 sobre o card (calculado com os tons atuais do `Twincan`): no claro `--chart-4` (1,72:1), `--chart-5` (2,13:1), `bg-success` (2,47:1) e `bg-warning` (2,13:1); no escuro `--chart-1` (2,17:1). Os demais `--chart-*`, `bg-destructive` e `bg-info` passam nos dois modos.

O `TrendIndicator` pinta seta e texto com `destructive-foreground` ou `success-foreground` misturado a 90% com `--foreground`: sobre `muted` dentro de um card (`finance-widget-7`), o `destructive-foreground` puro reprovou no escuro; com a mistura fica em 4,74:1 (calculado).

As cores de papel são `--warning-foreground` para sequência e medalhas e `--success-foreground` para missão concluída, ambas em `IconFrame` `color` com o fundo a 6%. O anel e o `Meter` usam `primary`; a trilha do anel e as bordas tracejadas são decorativas, e o valor segue em texto ou `sr-only`.

### `Alert`

As decisões do alert ficam em `packages/primitives/src/components/alert/ACCESSIBILITY.md`. As razões de lá são de antes dos tons atuais do `Twincan`.

### `Badge`

As decisões do badge ficam em `packages/primitives/src/components/badge/ACCESSIBILITY.md`. O `Badge` não tem cor de status; um status é um `StatusBadge`. As razões de lá são de antes dos tons atuais do `Twincan`.

### `Menu`

As decisões do menu ficam em `packages/primitives/src/components/menu/ACCESSIBILITY.md`. As razões de lá são de antes dos tons atuais do `Twincan`.

### `property-meta`

Os ícones, tons e pesos vivem em `@tc96/primitives/lib/vocabulary` (`statusAppearance`, `priorityAppearance`), e `PropertyMetaIcon` os desenha. Os status de domínio dos blocks herdam o ícone e o tom da categoria para a qual apontam. As colunas de kanban e os pontos de status usam o mesmo tom pelo `foreground` (`propertyToneColor`, `statusColor`).

- **Texto na cor do status:** vale `statusTextColor`. O `teal-foreground` de concluído não chega a 4,5:1 no claro, então o texto usa `success-foreground`; o ícone segue em `teal`.
- **Em andamento:** tom `purple`, `violet-700` no claro e `violet-400` no escuro.
- **Concluído:** `CheckCircle` no tom `teal`, `teal-600` no claro e `teal-500` no escuro; o `teal-500` no claro ficaria abaixo do 3:1 de ícone.
- **Em revisão:** `warning-foreground`.
- **Prioridades:** `CellSignal*` no peso `fill`, alta em `warning-foreground`, média em `info-foreground` e baixa em `muted-foreground`. O peso regular desenha só as barras ativas, e em baixa isso são dois traços pequenos que não se viam; o `fill` desenha o triângulo inteiro com contorno e a parte ativa sólida.

### `ContextMenu`

`packages/ui/src/components/context-menu.tsx` repete as decisões do `Menu` (check à direita, atalho `aria-hidden`, itens de 44px com ponteiro grosso, popup de 160px no mínimo com 8px de respiro), e as duas regras do tema (`apps/example/packages/ui/src/styles.css`) também alcançam os slots `context-menu-*`. Os pares são os mesmos do menu, sobre o mesmo `--popover`. Em `Primitives/ContextMenu/Behaviors`, `ShowsFocusOutlineFromKeyboard` confere o contorno no foco por teclado; o axe passa nos dois temas. A nota para o consumidor copiar as regras está em `apps/docs/content/docs/installation.mdx` (`Regras de tema do menu`).

### `Toast`

O viewport do `AnchoredToastProvider` se chama `Anchored notifications`, porque no COSS os dois viewports são `role="region"` com o `aria-label="Notifications"` do Base UI. Com os dois providers montados, como a instalação do COSS pede, a página fica com duas landmarks iguais, e o axe reprova (`landmark-unique`). O consumidor troca os dois nomes com `viewportProps={{ 'aria-label': … }}` e deve manter um diferente do outro.

### `chats-panel`

A hora e a prévia lida usam `muted-foreground`; na linha selecionada ou com hover elas passam a `accent-foreground/72`, porque o `muted-foreground` sobre o `accent` reprovou no escuro.

### `wizard`

O plano de trás pinta `muted` no claro e `sidebar` no escuro. O título usa `foreground` e a descrição `muted-foreground`. No claro, a descrição na linha com hover fica abaixo do limite ([Tons atuais do `Twincan`](#tons-atuais-do-twincan)).

### `Avatar`

O `AvatarFallback` é `bg-border text-foreground`, porque as iniciais herdavam a cor do texto em volta e reprovavam dentro de um texto `muted`. O `+N` do `AvatarGroupCount` é `text-muted-foreground` sobre o mesmo `border` e passa de 4,5:1 por pouco no claro: sobre outra superfície, medir de novo.

### Gallery

Na story de documentos, o texto usa `foreground` e `muted-foreground` sobre `bg-card`, e o ícone significativo herda `foreground`.

### App Shells

- **Itens do sidebar:** o item comum, o rótulo de grupo, o contador e "Voltar ao app" usam `sidebar-foreground` sobre `sidebar`; o item ativo usa `sidebar-accent-foreground` sobre `sidebar-accent`.
- **Avatar do menu da conta:** o `AvatarFallback` recebe `text-foreground`, porque o `sidebar-foreground` herdado reprovou no claro.
- **Quadro do logo do workspace:** `bg-sidebar-primary text-sidebar-primary-foreground`, o par do sidebar, porque o `bg-muted` do `IconFrame` sumia sobre o `bg-sidebar` no escuro.
- **Badge no subitem:** usa `text-current` para herdar a cor do botão, como o de primeiro nível. O badge do COSS troca de cor pelo `peer-*/menu-button`, que não alcança um filho do botão.

### Flow Inspector, `Alert` e `Toast` do COSS

O ícone `success` e o ícone `warning` do COSS usam `--success` e `--warning`, que no claro não chegam a 3:1 (calculado sobre `background` com os tons atuais do `Twincan`: 2,37:1 e 2,04:1). A correção, sem mudar token:

- **Tema do exemplo:** uma regra do `styles.css` redefine `--success` como `--success-foreground` e `--warning` como `--warning-foreground` em `[data-slot="alert"]` e em `[data-slot="toast-icon"]`, o que cobre os toasts empilhados e os ancorados.
- **Inspector:** aplica `[&>svg]:text-warning-foreground` no próprio `Alert`, para não depender dessa regra.

Nota para o consumidor: sem essa regra no tema dele, os ícones de `success` e `warning` do `Alert` e do `Toast` voltam a reprovar no claro.

### Flow Canvas

- **Badges do nó:** `Falhou` é texto branco sobre `destructive`; os demais usam `foreground`. O rodapé de `Falhou` usa `destructive-foreground`.
- **Iniciais do responsável:** `text-foreground` sobre `border`, porque em `muted-foreground` o texto de 10 px reprovou no escuro.
- **Arestas e handles (gráfico, 3:1):** `muted-foreground`; a aresta percorrida e o anel do nó selecionado usam `primary`, e o foco usa `ring`.
- **Link de atribuição:** `muted-foreground`, no lugar da cor da biblioteca, que reprovava no claro.
- **Borda do cartão do nó e pontos do fundo:** decoração. A leitura do nó está no texto e no badge.

### Flow Step Library

O texto usa `foreground` e `muted-foreground` sobre `card`, e o badge `Falhou` é texto branco sobre `destructive`. O indicador do progresso (`bg-primary`) contra a trilha (`bg-input`) fica em 8,01:1 no claro e 8,58:1 no escuro (calculado com os tons atuais do `Twincan`).

A trilha fica abaixo de 3:1 contra o cartão (1,28:1 e 1,38:1) porque o token `input` é a superfície do campo, não a borda de um controle; o progresso é lido pelo indicador contra a trilha. O consumidor que quiser a trilha mais marcada usa uma regra restrita a `[data-slot="progress-track"]`. Ao medir, esperar a transição de cor do indicador (500 ms).

### Chat Assistant

O placeholder do compositor usa `placeholder:text-muted-foreground`, porque o `muted-foreground/72` do COSS reprovava nos dois temas; o ajuste é uma sobrescrita onde o elemento encontra a superfície, sem tocar `packages/ui`. O balão do assistente é `foreground` sobre `foreground/4`, o do usuário é `foreground` sobre `foreground/12`, e o ícone de erro usa `destructive-foreground`. A posição flutuante sobre um canvas real só se prova no viewport.

### Texto em `muted-foreground/72` (SegmentedControl, Tabs, Calendar, SelectButton, CommandShortcut)

O `muted-foreground/72` do COSS não chega a 4,5:1 (calculado sobre `background` com os tons atuais do `Twincan`: 3,06:1 no claro e 3,97:1 no escuro). O ajuste entrou nos próprios componentes de `packages/ui`:

- **96%:** dias da semana e números de semana do `Calendar`, placeholder do `SelectButton` e `CommandShortcut`. Sobre `muted` na página, no claro, a razão é 4,51:1: não há folga para baixar a opacidade.
- **100%:** o texto inativo do `SegmentedControl` e do `TabsList`, os dias fora do mês do `Calendar` e o `CommandShortcut` na linha destacada (`in-data-highlighted:text-muted-foreground`), porque com 96% sobre `muted` ou `accent` dentro de um card o par reprovou no escuro.
- **Hover:** no `SegmentedControl` e no `Tabs` passa a `text-foreground`, para continuar visível.
- **72%:** só o dia desabilitado do calendar, porque controle desabilitado é isento.

### Editores de fluxo

O texto de `flow-page` usa os pares de `foreground` e `muted-foreground`, o erro de nome (`FieldError`) usa `destructive-foreground`, e o badge `Falhou` é texto branco sobre `destructive`. A borda do campo inválido é do `Input` do COSS (`border-destructive/36` em repouso e `/64` com foco) e fica abaixo de 3:1 no escuro mesmo com foco; o erro não depende dela, porque o campo leva `aria-invalid` e o texto do `FieldError` descreve o problema. Canvas, biblioteca, inspector e assistente estão nas seções de cada pattern.
