# Refatoração dos primitivos para a v0.4.0: plano

- **Status:** em andamento, iniciado pelo dono em 2026-12-21. Fases 0 e 1 feitas; fase 2 a seguir.
- **Date:** 2026-12-21
- **Origin:** pedido do dono em 2026-12-21: auditar e refatorar os primitivos para fechar a v0.4.0, seguir as foundations, evitar sobrescrever CSS e tirar o tamanho `xs` do design system.
- **Base:** `main` em `c5a34b20`.

## Papéis

| Papel | Quem | Faz |
|---|---|---|
| Auditor e orquestrador | sessão principal | escreve o briefing de cada tarefa, lê o diff inteiro, roda os testes, aprova ou devolve, abre o PR |
| Executor | agente `sonnet`, effort `medium` | edita só os arquivos da tarefa; não commita, não roda suíte, não decide API |

- O executor que encontra algo fora do briefing para e relata.
- Tarefas com arquivos separados podem ser editadas em paralelo, no máximo duas por vez. Testes: um por vez, só pelo orquestrador.
- Tarefa devolvida duas vezes com o contexto certo sobe para `opus`, com o motivo registrado aqui.

## Auditoria

Lido no código e medido por busca e por análise da árvore de sintaxe, sem contar testes.

| # | Achado | Onde | Fase |
|---|---|---|---|
| A1 | `xs` e `icon-xs` no contrato e no Button | `core/src/contracts/button.ts:18,22`, `button.tsx:24,30` | 1 |
| A2 | `xs` no IconFrame | `icon-frame.tsx:23,39` | 1 |
| A3 | `xs` no Text: é escala de texto e fica, por decisão do dono | `core/src/contracts/text.ts:33`, `text.tsx:56,84` | — |
| A4 | `xs` em dois patterns: avatar de pessoa e largura do esqueleto do chat | `person-option-content.tsx:8`, `chats-panel/core.ts:9` | 1 |
| A5 | `xs` disfarçado: avatar de 16px feito por classe | `flow-step-node.tsx:117`, `flow-inspector-details.tsx:69`, `rich-text-editor/plugins.tsx:132`, `dashboard-4.tsx:350`, `revenue-renewals-cells.tsx:110` | 1 |
| A6 | O teste que compara `TOKENS.md` com o código falha 18 de 18: procura em `packages/ui`, e os arquivos estão em `packages/primitives`. Não roda no CI | `scripts/ui-tokens.test.ts:6` | 0 |
| A7 | Cor fora dos tokens: `bg-black/32` em 4 fundos de overlay, `text-white` no Button e no Badge `destructive`, `bg-white` no Slider | `dialog.tsx:45`, `alert-dialog.tsx:38`, `sheet.tsx:40`, `drawer.tsx:116`, `button.tsx:36`, `badge.tsx:27`, `slider.tsx:64` | 2 |
| A8 | Sombra de borda interna escrita à mão em 26 primitivos (`black/4%` no claro, `white/6%` no escuro), com variações de 2%, 6% e 8% | `input.tsx:48`, `select.tsx:22`, `menu.tsx:75` e outros | 2 |
| A9 | `!important` em 5 linhas | `otp-field.tsx:26`, `drawer.tsx:399`, `segmented-control.tsx:94`, `sidebar.tsx:32,41` | 3 |
| A10 | `transition-all` em 7 primitivos | accordion, alert-dialog, dialog, sheet, meter, progress, sidebar | 3 |
| A11 | Desabilitado com `opacity-50` só na Sidebar; os demais usam `opacity-64` | `sidebar.tsx` | 3 |
| A12 | Primitivo que sobrescreve primitivo: a Sidebar troca altura, fundo e sombra do Input e as cores do SheetPopup | `sidebar.tsx:223,374` | 3 |
| A13 | 504 usos de primitivo com classe visual: 11 em primitives, 174 em patterns, 319 em blocks. 220 são Skeleton, que recebe o tamanho por classe de propósito | tabela abaixo | 4 |

Já em ordem: `motion:check` passa.

### Onde o CSS é mais sobrescrito

| Primitivo | Usos em patterns e blocks | O que trocam | Causa |
|---|---|---|---|
| CardPanel | 47 | quase sempre `p-5` ou `px-5 pb-5`; alguns só `gap` | o Card não tem opção de espaço |
| Avatar | 23 | `size-7`, `size-8`, `--avatar-size` | o Avatar não tem `size`; resolvido na fase 1 |
| Button | 18 | `rounded-full` no chat e no inbox (7), `px-0` nos links de auth (3) | falta forma redonda; o `link` guarda o espaço lateral |

Regra usada na revisão: `gap`, grid, largura, margem e posição são layout e ficam. Cor, borda, raio, sombra, fonte, altura e padding são sobrescrita e viram prop ou saem.

## Fases

Um PR por fase; a fase 1 tem dois (Avatar, depois `xs`) e a fase 4 tem um por primitivo.

| Fase | Entrega | Depende de |
|---|---|---|
| 0. Rede de proteção | corrigir o caminho em `ui-tokens.test.ts` e o que ele acusar | — |
| 1. Avatar com `size` e fim do `xs` | prop `size` no Avatar e no AvatarGroup, consumidores migrados; depois `xs` vira `sm` nos componentes | 0 |
| 2. Tokens que faltam | fundo de overlay, texto sobre `destructive`, sombra de borda interna; troca nos primitivos | 1 |
| 3. Limpeza por família | A9 a A12 | 2 |
| 4. Fim das sobrescritas | espaço no Card, forma redonda no Button; consumidores migrados | 3 |
| 5. Fechamento da v0.4.0 | changeset, guia de migração, API pública, gate completo no CI | 4 |

### Fase 1a: Avatar com `size`

O tamanho do avatar vem só da prop. `className` continua existindo para o que não é tamanho.

```tsx
<Avatar size="sm" />
<AvatarGroup size="sm">…</AvatarGroup>
```

| `size` | Lado | Letra das iniciais | Substitui |
|---|---|---|---|
| `sm` | 24px | 10px | 16px e 24px |
| `default` | 32px | 12px | 28px e 32px |
| `lg` | 40px | 15px | 40px |
| `xl` | 48px | 18px | 48px e 64px |

- O `size` do `AvatarGroup` vale para todos os avatares dele. `--avatar-size` vira detalhe interno: ninguém fora do primitivo a define.
- `PersonAvatar`, `AvatarStack` e o `ChatsPanel` passam a usar a prop; os mapas de classe de tamanho deles saem.
- O avatar de 64px existe só em `card-3` e `card-7`; vai para 48px, para não criar um quinto tamanho.

| Tarefa | Arquivos | Pronto quando |
|---|---|---|
| 1a.1 Primitivo | `avatar.tsx`, as stories de Avatar e AvatarGroup | há uma story por tamanho e uma do grupo, com o lado medido em teste |
| 1a.2 Consumidores | patterns, blocks e Storybook que dão tamanho ao avatar por classe, variável ou `style` | a busca por `avatar-size` fora do primitivo e por `<Avatar` com `size-*` ou `text-*` volta vazia |

Na implementação (2026-12-21):

- O `ChatsPanel` não define mais o tamanho do avatar: o consumidor passa `<Avatar size="lg">`.
- Espaços que tinham 28px foram para 32px: a coluna do avatar no chat e o botão da conta nos navbars 10 e 11.
- Medido no navegador: no selo de pessoa, o avatar de 24px ocupa a altura inteira (24px), sem passar dela; a menção no editor aumenta a linha dela em 4px.

### Fase 1b: `xs` vira `sm`

| Peça | Antes | Depois | Muda na tela (desktop) |
|---|---|---|---|
| Button | `xs` | `sm` | altura de 24 para 28px |
| Button | `icon-xs` | `icon-sm` | lado de 24 para 28px |
| IconFrame | `xs` | `sm` | lado de 24 para 32px |
| PersonAvatar e os casos de A5 | `xs`, 16px | `sm`, 24px (feito na 1a) | cresce 8px; passa a mostrar as iniciais completas |
| Esqueleto do chat | `xs` | `sm` | largura de 32 para 64px |

Tarefas para os executores:

| Tarefa | Arquivos | Pronto quando |
|---|---|---|
| 1b.1 Base | `core/src/contracts/button.ts`, Button, IconFrame e o `TOKENS.md` do IconFrame | os tipos de Button e IconFrame recusam `xs`; `test:primitives` e `ui-tokens.test.ts` passam |
| 1b.2 Patterns | os arquivos de `packages/patterns/src` que a busca lista, com A4 e o `AGENTS.md` do kanban-card | nenhum `xs` na pasta, fora o do Text; testes das pastas tocadas passam |
| 1b.3 Blocks | os arquivos de `packages/blocks/src` que a busca lista | nenhum `xs` na pasta, fora o do Text; testes das pastas tocadas passam |
| 1b.4 Storybook | os arquivos de `apps/storybook/src` que a busca lista; saem as stories `Xs` e `IconXs`; os testes de People e Person passam a esperar `sm` | `storybook:typecheck` e as stories tocadas passam, claro e escuro |

- 1b.1 vem primeiro; 1b.2 e 1b.3 podem ser paralelas; 1b.4 fecha.
- Revisão visual do orquestrador onde a altura é apertada: linhas de tabela e grid, rodapé do kanban, células de pessoa, nós do flow e ações do chat. Se a linha crescer, o ajuste é no layout, nunca um tamanho escondido por classe.
- Fecha a issue #459.
- Fora, por decisão do dono em 2026-12-21: texto. `text-xs` não vira `text-sm`, nem como classe (203 usos nas três camadas) nem como `size="xs"` do Text. O `shadow-xs` também fica. Os estilos de texto são a fase 4 do [plano de tokens](../tokens-foundations/plan.md).

Na implementação (2026-12-21):

- A linha compacta da lista e do DataGrid segue em 36px, medido no navegador: o padding da célula passou de 6 para 4px.
- O recuo do cabeçalho com linhas que expandem acompanha o botão de 28px no DataGrid e no DataTable, agora com teste nos dois.
- O cabeçalho do RecordGroup reserva 28px; o rodapé do card do kanban cresce 4px.

### Fase 2: tokens que faltam

Antecipa parte da fase 3 do plano de tokens, só para os primitivos.

| Token proposto | Substitui | Valor inicial |
|---|---|---|
| `backdrop` | `bg-black/32` | o atual |
| `destructive-contrast` | `text-white` sobre `destructive` | branco |
| `edge-shadow` | a sombra de borda interna | `black/4%` no claro, `white/6%` no escuro |

- `destructive-foreground` não serve: em `docs/TOKENS.md` é o texto destrutivo sobre fundo comum.
- O botão deslizante do Slider lê um token existente, escolhido na revisão pelo contraste nos dois modos.
- Segue os passos de "Adding a token" e atualiza `docs/TOKENS.md` e `docs/THEMES.md` no mesmo PR.
- Pronto quando: nenhum primitivo tem `black` ou `white` em cor ou sombra, fora o brilho do Skeleton e o relevo do Button, que ficam registrados; `test:themes`, `themes:check` e `test:primitives` passam.

### Fase 3: limpeza por família

| Tarefa | Primitivos |
|---|---|
| 3.1 Controles | otp-field, segmented-control, meter, progress |
| 3.2 Overlays | dialog, alert-dialog, sheet, drawer |
| 3.3 Estrutura | accordion, sidebar |

- `transition-all` vira a lista das propriedades que mudam; `!important` sai com seletor ou prop correta.
- Pronto quando: zero `!important` e zero `transition-all` em primitives; as stories tocadas passam nos dois temas; sem mudança visual, salvo o desabilitado da Sidebar.

### Fase 4: fim das sobrescritas

| Tarefa | Primitivo ganha | Consumidores |
|---|---|---|
| 4.1 Card | uma opção de espaço que dá os 20px do `p-5` a todas as partes | os `CardPanel`, `CardHeader` e `CardFooter` com padding próprio |
| 4.2 Button | forma redonda; `link` sem espaço lateral | 7 usos redondos e 3 `px-0` |

- São props novas na API pública: o orquestrador traz a assinatura de cada uma para o dono antes de o executor começar.
- As demais sobrescritas são classificadas uma a uma na revisão: sai, vira prop ou fica com o motivo registrado aqui.
- Não será criado um check de sobrescrita: ele foi removido em `5313740a`. A contagem é refeita pelo auditor.
- Cada prop nova ganha story, pela skill de stories.

### Fase 5: fechamento

- Changeset com as quebras (`xs` e `icon-xs` do Button, `xs` do IconFrame e do PersonAvatar, tamanho do Avatar por classe) e uma tabela de troca em `docs/migrate-to-package.md`.
- `public-api:check`; gravar a baseline só com o aprovo do dono.
- `ui:build`, `ui:pack:check` e `test:consumer:package`; gate completo no CI.
- Versão: `packages/ui` está em `0.0.0`, e o changeset atual levaria a `0.1.0`, não a `0.4.0`. A tag `v0.4.0` já existe. O plano assume `@tc96/ui` em `0.4.0`, fixada à mão nesta fase, com a tag `@tc96/ui@0.4.0`.
- Publicar é passo manual do dono.

## Critério de aprovação de cada tarefa

1. O diff só toca os arquivos do briefing.
2. Testes da camada tocada, `bun run typecheck`, `bun run lint` e `bun run motion:check` passam.
3. Stories tocadas passam no claro e no escuro, reaproveitando o Storybook que já estiver aberto.
4. Nenhuma classe nova de cor, raio, sombra ou altura fora dos tokens.
5. A busca do achado volta vazia, ou só com exceções registradas aqui.

## Fora deste plano

- Contraste dos temas, paleta e altura de controle como token: fases 2, 3 e 4 do plano de tokens.
- Alvos de toque pequenos: #905, #906 e #907.
- Espaço entre ícone e texto do Button: #739.
