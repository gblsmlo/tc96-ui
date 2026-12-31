# Revisão dos blocks: checklist

- **Status:** 18 dos 19 grupos revistos com o block como referência. Faltam o 5 (Dashboards) e, dentro dos revistos, `finance-widget-18` e `-19`, `timesheet-widget-1` a `-4`, `record-dialog-legal-1` e `content-editor-3` a `-5`
- **Date:** 2026-12-31
- **Origin:** pedido do dono em 2026-12-31: revisar os blocks grupo a grupo para remover código escrito à mão e ajustes de `className`, acertar layouts, conferir vocabulário, alinhar decisões e tirar regra de negócio
- **Rules:** [`docs/foundations/blocks.md`](../../docs/foundations/blocks.md) (`BLOCK-*`), [ADR 0046](../adr/0046-blocks-as-reference.md) e [ADR 0038](../adr/0038-blocks-receive-ready-values.md)
- **Scope:** 268 blocks em 19 grupos, medidos no commit `ecc629e70`. Os 6 blocks novos de agentes (`agent-model`, `agent-tools`, `agent-memory`) entraram depois, no grupo 18

## Como ler os números

A medição é uma leitura do código por script. Ela aponta onde olhar; cada caso é confirmado no código quando o grupo abrir.

| Palavra | O que conta |
| --- | --- |
| marcação | elemento HTML escrito no block com classe de aparência (cor, texto, borda, espaço interno, distância) |
| controle | `button`, `a`, `input`, `textarea` ou `label` escrito no block |
| ajuste | `className` de aparência em uma peça de pattern ou de primitive |
| `style` | estilo direto no elemento |
| quebra | layout que muda pela largura da tela, e não pelo espaço que o block recebe |

Os esqueletos de loading e o tamanho do `Skeleton` ficaram fora da contagem.

## Roteiro de cada grupo

**A revisão não muda layout** (dono, 2026-12-31). Troca-se a peça por baixo, e a tela fica igual: mesma ordem, mesmos espaços, tamanhos, cores e divisórias. Um defeito ou uma melhoria visual é anotado em "Ficou em aberto" e só muda com o sim do dono.

O resultado de um grupo é a story: ela mostra os patterns montados, com textos e dados, e é o que o agent lê.

1. **Tela de antes.** Print de cada block em 480px e 380px, a menor largura de um widget (dono, 2026-12-31).
2. **Composição.** Escrever o `render` da story com os patterns, sem importar `@tc96/blocks` (`BLOCK-31`, `docs/STORYBOOK.md`). Modelos: Delivery, Campaign e CRM. Abrir o painel de código: não pode sobrar import de arquivo local. Sobra quando duas fixtures usam o mesmo nome, ou quando um `render` com estado usa `fn()`.
3. **Peça da biblioteca primeiro.** Todo HTML escrito à mão que tem peça vira a peça, até um texto solto. Usar a tabela "Trocas prontas". O que não tem peça vai para "Peças que faltam nos patterns".
4. **`className` só posiciona** (`BLOCK-15`).
   - O layout é do `Stack` (ou `Grid`) principal, pelas props dele (dono, 2026-12-31). Um `Stack` não é uma `div`: nunca em volta de um elemento só.
   - Nunca uma largura, como `min-w-18` ou `w-12`, para alinhar valores (dono, 2026-12-31). A tela muda onde essa largura existia, e o dono já aceitou.
   - `flex` e `grid` são do `Stack` e do `Grid`, não de um `Text`; `text-center` é `align` do `Text`. Com espaço fora da escala, `gap="0"` e a classe.
5. **Textos de locales.** Os textos da tela vêm de `@tc96/locales/pt-BR/blocks/...`; nome de propriedade, situação e ação comum vêm do vocabulário; data vem de `formatDate`. Só dado de exemplo (nome, valor, título do registro) fica na fixture.
6. **Regra de negócio.** A fixture entrega o valor pronto, e o block sai da lista de `docs/BLOCKS.md` (`BLOCK-28`).
7. **Layout igual ao de antes.** Comparar por pixel os prints de antes e de depois, em 480px e 380px, da story e do componente que fica no pacote. Sem peça que dê o mesmo resultado, fica o HTML de antes, e a falta vai para "Peças que faltam nos patterns". O que parece errado na tela é anotado, não corrigido.
8. **Texto da story.** Uma frase sobre o grupo no `meta` e uma sobre quando usar em cada story: é o que o MCP do Storybook lista para o agent.
9. **Entrega** (ADR 0046). Block não publicado: apagar componente, entrada do catálogo e linhas nos documentos; os textos ficam em `packages/locales`, na lista `storyOnly` do teste. Block publicado: o componente fica.
10. **Testes.** Apagar os que renderizam blocks (`BLOCK-20`). Teste de uma conta sai junto com a conta.
11. **Fechar.** Stories do grupo com acessibilidade, testes de catálogo e de locales, typecheck, `blocks:check`, print do antes e do depois para o dono, e um PR por grupo.

## Trocas prontas

Peças que já existem, achadas no grupo 1.

| Escrito à mão | Peça |
| --- | --- |
| `<span>`, `<p>` ou `<h3>` com cor e tamanho | `Text`, com `render` para o elemento |
| `<div className="flex …">` ou `grid gap-…` | `Stack`, que não tem espaço de 6px nem de 20px |
| linha com ícone em moldura, nome e valor | `List` com `variant="plain"` e `iconColor` |
| linha com moldura, título e descrição | `List` |
| faixa de números com divisória | `StatList` |
| um cartão por número | `RecordGroupMetrics` com `RecordGroupMetric` |
| nome curto ao lado do valor, em um registro | `RecordGroupRow` (corta o nome em 144px) |
| barra de proporção com cor | `Gauge` |
| barra de progresso contínua | `Progress` ou `Meter` |
| situação com cor | `StatusBadge` |
| dinheiro, porcentagem, número grande | `Amount`, com `density` para o número principal |
| lista de atividades | `WidgetActivityEntries` |
| título, menu, loading, erro e vazio do cartão | props do `Widget` |

## Andamento

| Grupo | Blocks | Publicados | Pontos no código | Regras de negócio | Testes | Story e peças | `className` | Textos | Regra de negócio | Layout | Entrega | Testes fora |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1. Widgets: CRM, Campaign e Delivery | 13 | 9 | 59 | 1 | 4 | ☑ | ☑ | ☑ | ☑ | ☑ | ☑ | ☑ |
| 2. Widgets: Finance | 18 | 18 | 145 | 9 | 1 | ☐ | ☑ | ☑ | ☑ | ☑ | ☑ | ☑ |
| 3. Widgets: Gamification, Productivity, Project, Timesheet, Team, KPI e Revenue | 22 | 0 | 167 | 3 | 8 | ☐ | ☑ | ☑ | ☐ | ☑ | ☐ | ☐ |
| 4. Summary | 6 | 0 | 29 | 1 | 3 | ☑ | ☑ | ☑ | ☑ | ☑ | ☑ | ☑ |
| 5. Dashboards | 8 | 2 | 124 | 2 | 6 | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ |
| 6. Data: Finance | 13 | 13 | 103 | 5 | 7 | ☑ | ☑ | ☑ | ☑ | ☑ | ☑ | ☑ |
| 7. Data: CRM, Campaigns e Revenue | 8 | 3 | 57 | 5 | 3 | ☑ | ☑ | ☑ | ☑ | ☑ | ☑ | ☑ |
| 8. Data: Legal, Documents, Tasks, Projects e Modules | 13 | 11 | 40 | 3 | 5 | ☑ | ☑ | ☑ | ☑ | ☑ | ☑ | ☑ |
| 9. Data: Agents, Runtimes, Support, Team, Inbox, Inventory e Calendar | 10 | 1 | 88 | 5 | 7 | ☑ | ☑ | ☑ | ☑ | ☑ | ☑ | ☑ |
| 10. Records: Record Dialog | 21 | 21 | 34 | 5 | 11 | ☐ | ☑ | ☑ | ☑ | ☑ | ☐ | ☑ |
| 11. Records: Record Group, Record Preview e Record Properties | 20 | 20 | 9 | 1 | 0 | ☑ | ☑ | ☑ | ☑ | ☑ | ☑ | ☑ |
| 12. Records: Record Single | 17 | 17 | 5 | 1 | 3 | ☑ | ☑ | ☑ | ☑ | ☑ | ☑ | ☑ |
| 13. Settings: Account, Agent, Workspace, Preference e Security | 25 | 0 | 57 | 1 | 3 | ☑ | ☑ | ☑ | ☑ | ☑ | ☑ | ☑ |
| 14. Settings: Catalog, Integration, Module, Notification e Role | 23 | 0 | 37 | - | 0 | ☑ | ☑ | ☑ | ☑ | ☑ | ☑ | ☑ |
| 15. Application: Content Editor e Flow | 7 | 2 | 134 | - | 1 | ☐ | ☑ | ☑ | ☑ | ☑ | ☐ | ☑ |
| 16. Application: demais grupos | 9 | 0 | 71 | - | 0 | ☑ | ☑ | ☑ | ☑ | ☑ | ☑ | ☑ |
| 17. Auth | 22 | 22 | 115 | - | 2 | ☑ | ☑ | ☑ | ☑ | ☑ | ☑ | ☑ |
| 18. AI & Agents | 9 | 6 | 37 | 1 | 0 | ☑ | ☑ | ☑ | ☑ | ☑ | ☑ | ☑ |
| 19. Marketing | 4 | 0 | 54 | - | 0 | ☑ | ☑ | ☑ | ☑ | ☑ | ☑ | ☑ |

"Pontos no código" soma marcação, controle, ajuste e `style`. "Regras de negócio" conta as linhas listadas no grupo; uma linha pode ter mais de um block. "Testes" conta os arquivos de teste do grupo em `packages/blocks`.

## Decisões antes de começar

Aprovadas pelo dono em 2026-12-31. D1 virou `BLOCK-31`; D2, D3 e D4 estão em `BLOCK-15` e `BLOCK-28`; D5 já é `BLOCK-29`.

- [x] **D1. Texto e alinhamento escritos à mão.** Nenhuma regra diz se um block pode escrever `<p className="text-muted-foreground text-sm">`. `Text` aparece em 23 arquivos de blocks, `Stack` em 14 e `Grid` em nenhum. Proposta: texto sempre com `Text`, linha e coluna simples com `Stack`; HTML próprio só para a estrutura da página, sem aparência.
- [x] **D2. `className` em primitive.** `BLOCK-15` proíbe mudar a aparência de um pattern, e a seção Styling de `packages/blocks/src/AGENTS.md` permite tamanho e tipografia em um primitive. Proposta: a mesma regra para os dois; `className` só posiciona (margem, coluna, largura).
- [x] **D3. Onde começa a regra de negócio.** Proposta: soma, saldo, limite, estado, divisão, permissão e "hoje" vêm do app. Ficam na biblioteca só o tamanho de uma barra e a cor de um número negativo.
- [x] **D4. Validação entre dois campos de um formulário.** Está aberta no ADR 0038. Proposta: vem do app pelo `validate` que os diálogos já aceitam.
- [x] **D5. Props que mudam em block publicado.** Tirar a conta de um block publicado quebra quem usa. Proposta: um PR por grupo, com a nota de versão e a linha no guia de migração (`BLOCK-29`).
- [x] **D6. Block não tem teste** (dono, 2026-12-31). O block é vitrine de patterns: não se escreve nem se atualiza teste que renderiza um block, e os que existem saem na revisão do grupo. O que só o block provava vira peça do pattern, com o teste lá, ou sai para o app. Regra em `BLOCK-20`.
- [x] **D7. Block é vitrine e consulta** (dono, 2026-12-31). O agent lê a story como referência e monta com os patterns do pacote, sem instalar o block. A story de um block segue as regras de story de um pattern: o `render` mostra a composição, e as fixtures guardam só dados. Regra em `docs/STORYBOOK.md`; modelo: Delivery.
- [x] **D8. O que acontece com os blocks publicados** (dono, 2026-12-31: "Sim, em etapas"). A entrega acaba em etapas, com os publicados por último: [ADR 0046](../adr/0046-blocks-as-reference.md).
- [x] **D9. Peça da biblioteca e textos de locales** (dono, 2026-12-31). A story troca HTML próprio por peça sempre que existe uma, e não escreve texto de tela: os textos ficam em `packages/locales` mesmo depois que o componente sai. Regra em `BLOCK-31`.
- [ ] **D10. Limpar o componente de um block publicado?** O ADR 0046 diz que ele fica até o app trocar, sem prop nova. Proposta: nos grupos publicados, rever só a story e não mexer no componente que vai sair. O grupo 2 foi feito assim. Se o dono aprovar, vale para os próximos e troca D5 para esses blocks.

## Peças que faltam nos patterns

Cada uma é resolvida no primeiro grupo que precisar dela.

- [ ] `Amount` já tem tamanho (`density`, grupo 1) e segue sem cor de negativo: os dois são refeitos por `className` em `finance-widget-1`, `-2`, `-18` e no mês compartilhado; `kpi-widget-1` e `revenue-widget-1` refazem o texto.
- [ ] `ProgressRing` sem tamanho: refeito em `agents-1`, `modules-1`, `runtimes-1`, `team-1` e `gamification-widget-2` a `-4`.
- [ ] Barra de progresso desenhada à mão, com `Meter` já pronto nos primitives: `campaigns`, `revenue-1`, `finance-widget-14` e `-15`.
- [ ] Ponto colorido de categoria: `finance-widget-3`, `finance-widget-19`, `productivity-widget-1` e `timesheet-widget`.
- [ ] Do grupo 1, ainda com HTML ou classe própria na story: divisória entre linhas (CRM 3, 5 a 8 e Campaign 1), barra com uma parte por etapa (CRM 9), moldura da foto (CRM 2), linha de ícone e texto sem nome visível (Delivery) e espaço de 6px e 20px no `Stack`.
- [ ] Do grupo 2, ainda com HTML próprio na story: mês em grade (18 e 19), barra dividida em partes (3 e 4, e `record-single-finance`), pilha de partes por altura (12), barra com marca da cota (14), coluna que enche (15), escala listrada (5) e ponto de categoria (3).
- [ ] Do grupo 3, ainda com HTML próprio na story: etiqueta com ícone e número (gamification 3 e 4), linha do tempo de um evento (productivity 4), marcos ligados por uma linha (project 2), caixa de destaque com borda (project 1 e 2), ponto de cor (productivity 1) e medidor em anel de 28px, 40px e 112px, tamanhos que `GaugeRing` não tem.
- [ ] `List`: `actions` recebe também um valor, que não é ação (dono, 2026-12-31). Proposta: um slot `trailing`, o nome que `Activity`, `RecordGroup` e `SettingSurface` já usam, com o texto alinhado ao fim por padrão, e `actions` só para botões e menus. Muda API pública: PR próprio, com o sim do dono no nome.
- [ ] `Text` não tem cor de aviso nem de sucesso, e `List` não tem peso do título: as stories usam classe.
- [ ] Mudariam a tela, a decidir: espaço de 20px no lugar dos 16px do `density="medium"` (crm 5 a 7, delivery), moldura de 40px que `IconFrame` não tem (productivity 4), colunas que seguem a janela e não o cartão (gamification 1 e 2).
- [ ] Do grupo 4, ainda com HTML próprio na story: barras de sete dias, barra dividida em partes e a legenda dela.
- [ ] Dos grupos 13 e 14, repetidos na story: botão de trocar a foto (3 vezes), menu "…" de uma linha, `Select` com nome e opções em uma linha, logo de um app em `IconFrame` (7 vezes), bolinha das cores de um tema, valor que não se edita alinhado aos `Select` das outras linhas, e uma lista de `SettingsCollapsed` sem divisória. `Grid` só tem colunas iguais e não tem `align`; `TableHead` e `TableCell` não têm `align`.
- [ ] Dos grupos 10 e 11: campo de comentário e de resposta do `ActivityFeed`, linha de aviso com ícone dentro de um diálogo, prévia de um link e a proporção da capa do `RecordPreview`. Os ícones `task`, `document`, `team`, `campaign`, `objective`, `company`, `moneyIn`, `moneyOut`, `transfer` e outros não estão em `propertyIcons`.
- [ ] Dos grupos 6 a 9: campo de valor com sinal (`NumberProperty` tira o `+` e o `-`), nome da conta com o ícone do tipo, seletor de faturas, barra com marca da meta, barra de 6px com tom, `TrendIndicator` menor, `DateProperty` sem ícone, área de mídia de um cartão de galeria. Uma célula com `leading-none` corta o pé de letras como g e p. `Amount` não tem peso nem tom.
- [ ] Do grupo 17: divisória com texto no meio ("ou continue com", 13 vezes), campo de senha com mostrar e ocultar, lista de requisitos da senha, carrossel de depoimentos, nota em estrelas e `IconFrame` com fundo cheio.
- [ ] Do grupo 19: `Text` não herda tamanho, não muda de tamanho pela largura e não tem `text-balance`; `Grid` não muda as colunas pela largura; cartão de capa com imagem, sombra e texto por cima (`blog-section-2`).
- [ ] Do grupo 15: o estado do editor de fluxo, o formulário de um passo, o painel do passo com abas e a confirmação de apagar, que cada app copia da story; `FlowCanvas.onStepAction` não diz qual elemento foi clicado. No editor de texto: o índice de títulos e a barra de tabela.
- [ ] Do grupo 18: compositor de chat pronto (anexos, conectores, modelo e enviar, 150 linhas repetidas), resposta de um agente com os passos que ele rodou, código e fontes, lista com "ver mais" e um jeito de escrever no `Composer` por código.
- [ ] Dos blocks novos de agentes: lista de escolha com colunas alinhadas (`agent-model-1`), link dentro da descrição de uma linha (`agent-memory-1`) e controle segmentado que é um grupo de opções (`agent-tools-1`).
- [ ] Do grupo 16: etapas em linha com conector (`approval-1`), linha do tempo de versões (`changelog-1`), cartão que é um link ou botão inteiro (`shortcuts-1`), botão de ícone com dica, avatar do contato com a marca do canal, `SidePanel` recolhido e `Text` com a cor primária.
- [ ] Título de cartão que abre o registro, com quatro versões: `agents-2`, `finance-8`, `finance-11` e `agent-teams-1`.

## Documentos fora de dia

- [ ] `docs/BLOCKS.md` lista 9 blocks com regra de negócio; os grupos abaixo mostram mais.
- [ ] `packages/blocks/src/AGENTS.md` descreve duas vezes, com diferenças, os blocks de Settings (linhas 41 e 42) e os de Record Single (linhas 57 e 59).

## 1. Widgets: CRM, Campaign e Delivery

13 blocks. Publicados: CRM. Textos iguais aos do vocabulário: 5.

Regra de negócio:

- [x] `crm-widget-4` somava as etapas do funil; agora recebe `total`: [crm-widget-4.tsx](../../packages/blocks/src/widgets/crm-widget/crm-widget-4/crm-widget-4.tsx)

Blocks:

- [x] `campaign-widget-1`: 3 marcações
- [x] `crm-widget-2`: 9 marcações, 1 controle
- [x] `crm-widget-3`: 6 marcações
- [x] `crm-widget-4`: 7 marcações
- [x] `crm-widget-8`: 2 marcações, 1 controle
- [x] `crm-widget-9`: 4 marcações
- [x] pasta `widgets/crm-widget/shared`: 9 marcações
- [x] pasta `widgets/delivery-widget/shared`: 11 marcações
- [x] pasta `widgets/shared`: 2 marcações, 2 ajustes, 2 `style`
- [x] Sem achado na medição: `campaign-widget-2`, `crm-widget-1`, `crm-widget-5`, `crm-widget-6`, `crm-widget-7`, `delivery-widget-1`, `delivery-widget-2`

Testes:

- [x] Apagados `crm-widget.test.tsx`, `campaign-widget.test.tsx` e `delivery-widget.test.tsx` (D6)
- [ ] `widgets/shared/shared.test.tsx` prova o abrir e fechar de `ExpandableList`, que nenhum pattern prova. Sai no grupo 3, com a peça.

Story e entrega:

- [x] As 13 stories mostram a composição, com textos de `@tc96/locales`
- [x] `campaign-widget-1`, `-2`, `delivery-widget-1` e `-2` saíram do pacote de blocks e do catálogo
- [x] `crm-widget-1` a `-9` ficam no pacote até o app trocar

Ficou em aberto:

- [ ] Em 380px, `StatList` quebra o valor em duas linhas em `crm-widget-5` a `-8`. A regra do dono é uma linha só, em colunas iguais (2026-12-25, no guia do pattern).
- [ ] Em 380px, o aviso encosta na foto em `crm-widget-7`. Já era assim. Decidir se corrige.
- [ ] `ExpandableList` está em `widgets/shared`, e as stories não precisam dela. Vira pattern ou sai: decidir no grupo 3.

## 2. Widgets: Finance

18 blocks. Publicados: todos. Textos iguais aos do vocabulário: 2.

Story e entrega:

- [x] Reescritas 16 stories como composição, com textos de `@tc96/locales`, iguais por pixel às de antes em 480px e 380px
- [ ] `finance-widget-18` e `-19` ainda montam o componente: são um mês em grade, com cerca de 200 linhas à mão e nenhuma peça igual. Decidir se o mês vira peça do pattern `widgets`, que é nome público novo
- [x] Fixtures só com dados, em um arquivo
- [x] Todos publicados: os componentes ficam até o app trocar, sem mudança (D10)
- [x] Teste apagado: `widgets/finance-widget/finance-widget.test.tsx`

As contas e as marcações abaixo são dos componentes publicados, que não mudaram. As stories recebem o valor pronto e não têm nenhuma dessas contas.

Regra de negócio:

- [ ] `finance-widget-1` soma os limites, calcula o que sobra e decide o que passou: [finance-widget-1.tsx:33](../../packages/blocks/src/widgets/finance-widget/finance-widget-1/finance-widget-1.tsx#L33)
- [ ] `finance-widget-2` soma receitas e despesas e calcula o saldo: [finance-widget-2.tsx:41](../../packages/blocks/src/widgets/finance-widget/finance-widget-2/finance-widget-2.tsx#L41)
- [ ] `finance-widget-3` soma as situações: [finance-widget-3.tsx:37](../../packages/blocks/src/widgets/finance-widget/finance-widget-3/finance-widget-3.tsx#L37)
- [ ] `finance-widget-11` calcula quanto dá para gastar por dia: [finance-widget-11.tsx:64](../../packages/blocks/src/widgets/finance-widget/finance-widget-11/finance-widget-11.tsx#L64)
- [ ] `finance-widget-12` soma o mês: [finance-widget-12.tsx:27](../../packages/blocks/src/widgets/finance-widget/finance-widget-12/finance-widget-12.tsx#L27)
- [ ] `finance-widget-13` calcula a parcela da meta e o que falta: [finance-widget-13.tsx:55](../../packages/blocks/src/widgets/finance-widget/finance-widget-13/finance-widget-13.tsx#L55)
- [ ] `finance-widget-14` decide quem paga a quem: [settle-up.ts:14](../../packages/blocks/src/widgets/finance-widget/finance-widget-14/settle-up.ts#L14)
- [ ] `finance-widget-17` compara o preço com o dinheiro livre: [finance-widget-17.tsx:68](../../packages/blocks/src/widgets/finance-widget/finance-widget-17/finance-widget-17.tsx#L68)
- [ ] `finance-widget-18` e `finance-widget-19` somam o mês e o dia: [finance-widget-18.tsx:85](../../packages/blocks/src/widgets/finance-widget/finance-widget-18/finance-widget-18.tsx#L85), [finance-widget-19.tsx:58](../../packages/blocks/src/widgets/finance-widget/finance-widget-19/finance-widget-19.tsx#L58), [finance-widget-19-day.tsx:47](../../packages/blocks/src/widgets/finance-widget/finance-widget-19/finance-widget-19-day.tsx#L47)

Blocks:

- [ ] `finance-widget-1`: 6 marcações, 2 ajustes
- [ ] `finance-widget-2`: 1 marcação, 1 ajuste
- [ ] `finance-widget-3`: 6 marcações, 1 `style`
- [ ] `finance-widget-4`: 2 marcações
- [ ] `finance-widget-5`: 3 ajustes
- [ ] `finance-widget-6`: 6 marcações
- [ ] `finance-widget-7`: 3 marcações, 1 `style`
- [ ] `finance-widget-9`: 2 marcações
- [ ] `finance-widget-10`: 5 marcações
- [ ] `finance-widget-11`: 7 marcações
- [ ] `finance-widget-12`: 3 marcações, 1 `style`
- [ ] `finance-widget-13`: 6 marcações
- [ ] `finance-widget-14`: 13 marcações, 2 `style`
- [ ] `finance-widget-15`: 12 marcações, 1 `style`
- [ ] `finance-widget-16`: 4 marcações, 2 ajustes
- [ ] `finance-widget-17`: 10 marcações
- [ ] `finance-widget-18`: 8 marcações, 3 ajustes, 2 `style`, 2 quebras
- [ ] `finance-widget-19`: 16 marcações, 2 ajustes, 3 `style`
- [ ] pasta `widgets/finance-widget/shared`: 7 marcações, 2 ajustes, 2 `style`

## 3. Widgets: Gamification, Productivity, Project, Timesheet, Team, KPI e Revenue

22 blocks. Nenhum publicado. Textos iguais aos do vocabulário: 4.

Story e entrega:

- [x] Reescritas 18 stories como composição, com textos de `@tc96/locales`, iguais por pixel às de antes em 480px, 380px e 608px
- [x] Fixtures só com dados, uma por grupo
- [x] 18 blocks saíram do pacote e do catálogo
- [ ] Os 4 de `timesheet-widget` ficaram como estavam: o rascunho [gblsmlo/tc96-ui#1157](https://github.com/gblsmlo/tc96-ui/pull/1157) refaz o layout deles, e refazer a story agora daria conflito com ele
- [x] Testes apagados, menos o de `timesheet-widget`

Regra de negócio:

- [x] `gamification-widget-2` calculava o próximo nível e o que falta: a story recebe pronto
- [ ] `timesheet-widget-2` soma dia, semana e atividade: [timesheet-widget-2.tsx:84](../../packages/blocks/src/widgets/timesheet-widget/timesheet-widget-2/timesheet-widget-2.tsx#L84), [timesheet-widget-2.tsx:172](../../packages/blocks/src/widgets/timesheet-widget/timesheet-widget-2/timesheet-widget-2.tsx#L172)
- [x] O relógio era lido em `productivity-widget-1` e `-5`: as stories recebem o dia e a hora

A decidir ou saber antes:

- [ ] "XP" em `gamification-widget-4` e alguns textos das stories (títulos dos cartões) seguem escritos à mão, sem chave em locales
- [x] `kpi-widget-1` e `revenue-widget-1` perderam as larguras que alinhavam os valores: a tela mudou, e a lista de `revenue-widget-1` deixou de passar da borda do cartão em 380px
- [ ] `timesheet-widget-4` desenha os próprios estados, sem `Widget`. O PR [gblsmlo/tc96-ui#1157](https://github.com/gblsmlo/tc96-ui/issues/1157), em rascunho, mexe nos widgets de timesheet: decidir o destino dele antes.

Blocks:

- [x] `gamification-widget-1`: 5 marcações, 1 ajuste, 1 quebra
- [x] `gamification-widget-2`: 7 marcações, 1 ajuste, 2 quebras
- [x] `gamification-widget-3`: 3 marcações, 1 ajuste
- [x] `gamification-widget-4`: 6 marcações, 1 ajuste
- [x] `gamification-widget-5`: 8 marcações
- [x] `gamification-widget-6`: 8 marcações, 2 ajustes
- [x] `kpi-widget-1`: 3 marcações, 1 ajuste
- [x] `productivity-widget-1`: 5 marcações, 1 `style`
- [x] `productivity-widget-2`: 10 marcações, 1 controle, 2 ajustes
- [x] `productivity-widget-3`: 1 marcação
- [x] `productivity-widget-4`: 12 marcações, 1 controle, 3 `style`
- [x] `productivity-widget-5`: 5 marcações
- [x] `project-widget-1`: 7 marcações
- [x] `project-widget-2`: 7 marcações, 1 ajuste, 1 quebra
- [x] `revenue-widget-1`: 6 marcações, 1 ajuste
- [x] `team-widget-1`: 5 marcações
- [ ] `timesheet-widget-1`: 15 marcações, 3 ajustes, 1 `style`, 2 quebras
- [ ] `timesheet-widget-2`: 3 marcações, 4 ajustes
- [ ] `timesheet-widget-3`: 6 marcações
- [ ] `timesheet-widget-4`: 4 marcações, 2 quebras
- [x] pasta `widgets/productivity-widget/shared`: 8 marcações, 1 ajuste
- [ ] pasta `widgets/timesheet-widget/shared`: 5 marcações, 1 ajuste, 1 `style`
- [x] Sem achado na medição: `productivity-widget-6`, `productivity-widget-7`

## 4. Summary

6 blocks. Nenhum publicado. Textos iguais aos do vocabulário: 12.

Story e entrega:

- [x] Reescritas as 6 stories como composição, com textos de `@tc96/locales`, iguais por pixel às de antes em 1368px, 768px e 380px
- [x] Os 6 blocks saíram do pacote e do catálogo, com o `defineSummary`
- [x] Testes apagados: `summary/shared/stat-card.test.tsx`, `summary/shared/summary.test.tsx`
- [x] Teste de formato apagado com o código: `summary/shared/summary-schema.test.ts`

Regra de negócio:

- [x] Lia o relógio para saber que dia é hoje: a story recebe os dias prontos

A decidir ou saber antes:

- [ ] O cartão com o detalhe que abre no celular (`Collapsible` com título, número, ícone e desenho) se repete nas 6 stories: decidir se vira peça do pattern `widgets`, que é nome público novo

Blocks:

- [x] pasta `summary/shared`: 24 marcações, 3 ajustes, 2 `style`
- [x] Sem achado na medição: `agents-summary-1`, `crm-summary-1`, `finance-summary-1`, `legal-summary-1`, `projects-summary-1`, `tasks-summary-1`

## 5. Dashboards

8 blocks. Publicados: Finance. Textos iguais aos do vocabulário: 34.

Story e entrega:

- [ ] Reescrever as stories como composição, com textos de `@tc96/locales`
- [ ] 2 publicados ficam até o app trocar (`finance-dashboard`); os outros 6 saem nesta revisão
- [ ] Testes que renderizam, a apagar: `dashboards/crm-dashboard/crm-dashboard.test.tsx`, `dashboards/finance-dashboard/finance-dashboard.test.tsx`, `dashboards/fulfillment-dashboard/fulfillment-dashboard.test.tsx`, `dashboards/legal-dashboard/legal-dashboard.test.tsx`, `dashboards/revenue-dashboard/revenue-dashboard.test.tsx`, `dashboards/team-dashboard/team-dashboard.test.tsx`

Regra de negócio:

- [ ] `revenue-dashboard-1` soma as vendas por canal: [revenue-dashboard-1.tsx:114](../../packages/blocks/src/dashboards/revenue-dashboard/revenue-dashboard-1/revenue-dashboard-1.tsx#L114)
- [ ] `agent-dashboard-1` soma as execuções para o resumo do gráfico: [agent-dashboard-1.tsx:249](../../packages/blocks/src/dashboards/agent-dashboard/agent-dashboard-1/agent-dashboard-1.tsx#L249)

A decidir ou saber antes:

- [ ] A grade de indicadores e a de gráficos são escritas à mão em quase todos: candidatas a uma peça só em `dashboards/shared` ou no pattern.

Blocks:

- [ ] `agent-dashboard-1`: 12 marcações, 3 quebras
- [ ] `crm-dashboard-1`: 8 marcações, 3 quebras
- [ ] `finance-dashboard-1`: 29 marcações, 2 ajustes, 6 quebras
- [ ] `finance-dashboard-2`: 18 marcações, 4 quebras
- [ ] `fulfillment-dashboard-1`: 4 marcações, 1 ajuste, 3 quebras
- [ ] `legal-dashboard-1`: 7 marcações, 3 quebras
- [ ] `revenue-dashboard-1`: 5 marcações, 1 ajuste, 3 quebras
- [ ] `team-dashboard-1`: 17 marcações, 3 quebras
- [ ] pasta `dashboards/shared`: 20 marcações, 1 quebra

## 6. Data: Finance

13 blocks. Publicados: todos. Textos iguais aos do vocabulário: 7.

Story e entrega:

- [x] Reescritas as stories como composição de `Collection`, com textos de `@tc96/locales`, iguais às de antes em 1400px e 412px (sobra só a suavização da borda de alguns números)
- [x] As fixtures têm só dados e contas simples do que o app faz, e o servidor simulado saiu
- [ ] Todos publicados: os componentes ficam até o app trocar (D10)
- [x] Testes que renderizam, apagados: `data/finance/household.test.tsx`
- [ ] Testes de conta ou formato, ficam só os dos blocks publicados: `data/finance/finance-10/budget-values.test.ts`, `data/finance/finance-11/goal-values.test.ts`, `data/finance/finance-12/finance-12-definition.test.ts`, `data/finance/finance-13/finance-13-definition.test.ts`, `data/finance/finance-7/finance-7-definition.test.ts`, `data/finance/finance-8/finance-8-usage.test.ts`

Regra de negócio, fora da story (nos blocks publicados, ainda no componente):

- [x] `finance-6` simula a parcela da compra: [finance-6-months.tsx:43](../../packages/blocks/src/data/finance/finance-6/finance-6-months.tsx#L43)
- [x] `finance-8` decide se o cartão está perto ou acima do limite: [finance-8-usage.ts:20](../../packages/blocks/src/data/finance/finance-8/finance-8-usage.ts#L20)
- [x] `finance-10` calcula o que sobra, a parte usada e o estado da linha: [budget-values.ts:14](../../packages/blocks/src/data/finance/finance-10/budget-values.ts#L14), [finance-10-month.tsx:33](../../packages/blocks/src/data/finance/finance-10/finance-10-month.tsx#L33)
- [x] `finance-11` calcula o que falta e a parte da meta: [goal-values.ts:17](../../packages/blocks/src/data/finance/finance-11/goal-values.ts#L17)
- [x] `finance-13` soma cada coluna do quadro: [finance-13-cells.tsx:324](../../packages/blocks/src/data/finance/finance-13/finance-13-cells.tsx#L324)

Blocks:

- [x] `finance-1`: 1 marcação
- [x] `finance-2`: 3 marcações
- [x] `finance-4`: 1 marcação
- [x] `finance-6`: 16 marcações, 2 `style`, 1 quebra
- [x] `finance-7`: 3 marcações
- [x] `finance-8`: 17 marcações, 1 controle, 3 ajustes
- [x] `finance-9`: 10 marcações, 2 ajustes, 1 quebra
- [x] `finance-10`: 12 marcações
- [x] `finance-11`: 9 marcações, 1 controle, 2 ajustes
- [x] `finance-12`: 9 marcações
- [x] `finance-13`: 6 marcações, 1 controle
- [x] pasta `data/finance/shared`: 4 marcações
- [x] Sem achado na medição: `finance-3`, `finance-5`

Ficou em aberto:

- [ ] `Salvar preferência` de `finance-3` aparece ligado em repouso: o servidor simulado guardava uma preferência, e a story não guarda
- [ ] `finance-2`: "Falha ao gerar cobrança em…" é cortado sem reticências em 1400px
- [ ] Uma linha do orçamento em 100% exato diz "Perto do limite" em `finance-10`

## 7. Data: CRM, Campaigns e Revenue

8 blocks. Publicados: CRM. Textos iguais aos do vocabulário: 32.

Story e entrega:

- [x] Reescritas as stories como composição de `Collection`, com textos de `@tc96/locales`, iguais às de antes em 1400px e 412px (sobra só a suavização da borda de alguns números)
- [x] As fixtures têm só dados e contas simples do que o app faz, e o servidor simulado saiu
- [x] 3 publicados ficam até o app trocar (`crm`); `content-editor-1` e `-2` saíram do pacote e do catálogo; `-3` a `-5` ficam
- [ ] Testes de conta ou formato, ficam só os dos blocks publicados: `data/campaigns/campaigns-1/sparkline.test.ts`, `data/crm/crm-definitions.test.ts`, `data/revenue/revenue-2/region-summary.test.ts`

Regra de negócio, fora da story (nos blocks publicados, ainda no componente):

- [x] `crm-2` soma o valor de cada coluna: [crm-2-cells.tsx:358](../../packages/blocks/src/data/crm/crm-2/crm-2-cells.tsx#L358)
- [x] `campaigns-1` divide o gasto pelo orçamento: [campaigns-cells.tsx:183](../../packages/blocks/src/data/campaigns/campaigns-1/campaigns-cells.tsx#L183)
- [x] `campaigns-1` e `campaigns-2` comparam o retorno com a meta: [campaigns-metrics.tsx:145](../../packages/blocks/src/data/campaigns/shared/campaigns-metrics.tsx#L145)
- [x] `revenue-1` classifica a saúde da conta com limites fixos, 0,55 e 0,75: [revenue-1-cells.tsx:76](../../packages/blocks/src/data/revenue/revenue-1/revenue-1-cells.tsx#L76)
- [x] `revenue-2` calcula ARR, NRR e próxima renovação da região: [region-summary.ts:9](../../packages/blocks/src/data/revenue/revenue-2/region-summary.ts#L9)

Blocks:

- [x] `campaigns-1`: 1 marcação
- [x] `campaigns-2`: 2 marcações
- [x] `campaigns-3`: 2 marcações
- [x] `crm-2`: 1 marcação
- [x] `revenue-1`: 19 marcações, 1 `style`
- [x] `revenue-2`: 8 marcações, 1 ajuste
- [x] pasta `data/campaigns/shared`: 16 marcações, 3 `style`
- [x] pasta `data/crm/shared`: 3 marcações
- [x] Sem achado na medição: `crm-1`, `crm-4`

Ficou em aberto:

- [ ] Com `pageSize` da coleção, uma visão salva pode ser escolhida, mas não criada nem renomeada na story: esses diálogos eram do servidor simulado
- [ ] `campaigns-3`: em kanban o período é cortado na borda do cartão, e "Números" fica vazio sem dizer que está
- [ ] Todas as colunas de um kanban têm a mesma cor de ponto

## 8. Data: Legal, Documents, Tasks, Projects e Modules

13 blocks. Publicados: Legal, Documents e Tasks. Textos iguais aos do vocabulário: 38.

Story e entrega:

- [x] Reescritas as stories como composição de `Collection`, com textos de `@tc96/locales`, iguais às de antes em 1400px e 412px (sobra só a suavização da borda de alguns números)
- [x] As fixtures têm só dados e contas simples do que o app faz, e o servidor simulado saiu
- [x] 11 publicados ficam até o app trocar (`legal`, `documents`, `tasks`); os outros 2 saíram do pacote e do catálogo
- [x] Testes que renderizam, apagados: `data/modules/modules.test.tsx`
- [ ] Testes de conta ou formato, ficam só os dos blocks publicados: `data/documents/shared/documents-options.test.ts`, `data/legal/legal-definitions.test.ts`, `data/projects/projects-definition.test.ts`, `data/tasks/shared/tasks-definition.test.ts`

Regra de negócio, fora da story (nos blocks publicados, ainda no componente):

- [x] `legal-1` decide quais fases cada processo aceita: [legal-1.tsx:56](../../packages/blocks/src/data/legal/legal-1/legal-1.tsx#L56)
- [x] `legal-4` decide quais situações cada monitoramento aceita: [legal-4-parts.tsx:51](../../packages/blocks/src/data/legal/legal-4/legal-4-parts.tsx#L51)
- [x] `tasks` lê o relógio na célula: [tasks-cells.tsx:265](../../packages/blocks/src/data/tasks/shared/tasks-cells.tsx#L265)

A decidir ou saber antes:

- [x] `projects` saiu do catálogo, e com ele a última exceção do `blocks:check` ([gblsmlo/tc96-ui#845](https://github.com/gblsmlo/tc96-ui/issues/845))

Blocks:

- [x] `legal-1`: 2 marcações
- [x] `legal-7`: 1 marcação
- [x] `modules-1`: 9 marcações, 2 ajustes
- [x] `projects`: 8 marcações, 1 ajuste
- [x] pasta `data/documents/shared`: 11 marcações, 1 controle, 1 `style`
- [x] pasta `data/legal/shared`: 1 marcação
- [x] pasta `data/tasks/shared`: 3 ajustes
- [x] Sem achado na medição: `documents-1`, `documents-2`, `legal-2`, `legal-3`, `legal-4`, `legal-5`, `legal-6`, `tasks-1`, `tasks-2`

Ficou em aberto:

- [ ] As contagens das visões são fixas nas stories de Legal e Documents: não mudam ao arquivar ou apagar

## 9. Data: Agents, Runtimes, Support, Team, Inbox, Inventory e Calendar

10 blocks. Publicados: Calendar. Textos iguais aos do vocabulário: 31.

Story e entrega:

- [x] Reescritas as stories como composição de `Collection`, com textos de `@tc96/locales`, iguais às de antes em 1400px e 412px (sobra só a suavização da borda de alguns números)
- [x] As fixtures têm só dados e contas simples do que o app faz, e o servidor simulado saiu
- [x] 1 publicado fica até o app trocar (`calendar`); os outros 9 saíram do pacote e do catálogo
- [x] Testes que renderizam, apagados: `data/team/team-2/team-2.test.tsx`
- [ ] Testes de conta ou formato, ficam só os dos blocks publicados: `data/collection-keys.test.ts`, `data/inventory/inventory-1/edit-values.test.ts`, `data/shared/collection/order-by-group.test.ts`, `data/shared/collection/page-sizes.test.ts`, `data/support/support-definitions.test.ts`, `data/team/team-1/team-1-definition.test.ts`

Regra de negócio, fora da story (nos blocks publicados, ainda no componente):

- [x] `agents-1` decide quem pode ser pausado: [agents-catalogs.ts:24](../../packages/blocks/src/data/agents/agents-1/agents-catalogs.ts#L24)
- [x] `runtimes-1` decide quem pode reiniciar e o que está no limite: [runtimes-1.tsx:33](../../packages/blocks/src/data/runtimes/runtimes-1/runtimes-1.tsx#L33), [runtimes-cells.tsx:115](../../packages/blocks/src/data/runtimes/runtimes-1/runtimes-cells.tsx#L115)
- [x] `team-2` compara as horas com a capacidade: [team-2-parts.tsx:10](../../packages/blocks/src/data/team/team-2/team-2-parts.tsx#L10)
- [x] `inventory-1` compara o estoque com o mínimo: [inventory-cells.tsx:137](../../packages/blocks/src/data/inventory/inventory-1/inventory-cells.tsx#L137)
- [x] `calendar-1` lê o relógio ao carregar o arquivo e ao montar: [calendar-1-parts.tsx:24](../../packages/blocks/src/data/calendar/calendar-1/calendar-1-parts.tsx#L24), [calendar-1.tsx:120](../../packages/blocks/src/data/calendar/calendar-1/calendar-1.tsx#L120)

Blocks:

- [x] `agents-1`: 7 marcações, 1 ajuste
- [x] `agents-2`: 6 marcações, 1 controle, 4 ajustes
- [x] `calendar-1`: 1 marcação, 1 ajuste
- [x] `inbox-1`: 6 marcações, 1 controle, 1 ajuste
- [x] `inventory-1`: 7 marcações
- [x] `runtimes-1`: 5 marcações, 1 ajuste
- [x] `support-1`: 10 marcações
- [x] `support-2`: 8 marcações
- [x] `team-1`: 17 marcações, 1 ajuste
- [x] `team-2`: 9 marcações, 1 ajuste

## 10. Records: Record Dialog

21 blocks. Publicados: todos. Textos iguais aos do vocabulário: 25.

Story e entrega:

- [x] Reescritas 20 das 21 stories como composição, com textos de `@tc96/locales`, iguais por pixel às de antes em 1280px e 412px
- [ ] `record-dialog-legal-1` ficou de fora: o PR 1132 redesenha esse diálogo
- [ ] Todos publicados: os componentes ficam até o app trocar (D10)
- [x] Testes que renderizam, apagados: `records/record-dialog-finance/record-dialog-finance-8.test.tsx`, `records/record-dialog-finance/record-dialog-finance-9.test.tsx`
- [ ] Testes de conta ou formato, ficam enquanto o componente estiver no pacote: `records/record-dialog-finance/record-dialog-finance-3/alvara-preview.test.ts`, `records/shared/record-dialog/calendar-schedule.test.ts`, `records/shared/record-dialog/campaign-rules.test.ts`, `records/shared/record-dialog/finance-accounts.test.ts`, `records/shared/record-dialog/finance-schema-ui.test.ts`, `records/shared/record-dialog/finance-split.test.ts`, `records/shared/record-dialog/finance-values.test.ts`, `records/shared/record-dialog/note-values.test.ts`, `records/shared/record-dialog/weblink-url.test.ts`

Regra de negócio, fora da story e ainda no componente publicado:

- [x] `record-dialog-finance-1` exige contrato ou caso na receita, e `-7` exige contas diferentes: [finance-rules.ts:26](../../packages/blocks/src/records/shared/record-dialog/finance-rules.ts#L26)
- [x] `record-dialog-finance-1`, `-3`, `-4`, `-6` e `-7` escondem o cartão de crédito da lista de contas: [finance-accounts.ts](../../packages/blocks/src/records/shared/record-dialog/finance-accounts.ts)
- [x] `record-dialog-finance-2` trava o reembolso: [record-dialog-finance-2.tsx:60](../../packages/blocks/src/records/record-dialog-finance/record-dialog-finance-2/record-dialog-finance-2.tsx#L60)
- [x] `record-dialog-finance-6` separa o sinal do valor: [finance-values.ts:61](../../packages/blocks/src/records/shared/record-dialog/finance-values.ts#L61)
- [x] `record-dialog-finance-8` e `-9` dividem a despesa entre as pessoas: [finance-split.ts:6](../../packages/blocks/src/records/shared/record-dialog/finance-split.ts#L6), [record-dialog-finance-9.tsx:42](../../packages/blocks/src/records/record-dialog-finance/record-dialog-finance-9/record-dialog-finance-9.tsx#L42)

A decidir ou saber antes:

- [ ] `record-dialog-legal-1` é o último diálogo montado à mão; os outros saem de um schema. O PR [gblsmlo/tc96-ui#1132](https://github.com/gblsmlo/tc96-ui/issues/1132), em rascunho, mexe nesse grupo: decidir o destino dele antes.

Blocks:

- [x] `record-dialog-documents-3`: 10 marcações
- [x] `record-dialog-finance-8`: 2 marcações
- [x] `record-dialog-finance-9`: 3 marcações, 1 `style`
- [ ] `record-dialog-legal-1`: 7 marcações, 4 controles, 7 ajustes, 3 quebras
- [x] Sem achado na medição: `record-dialog-calendar-1`, `record-dialog-campaigns-1`, `record-dialog-campaigns-2`, `record-dialog-campaigns-3`, `record-dialog-campaigns-4`, `record-dialog-contacts-1`, `record-dialog-documents-1`, `record-dialog-documents-2`, `record-dialog-finance-1`, `record-dialog-finance-2`, `record-dialog-finance-3`, `record-dialog-finance-4`, `record-dialog-finance-5`, `record-dialog-finance-6`, `record-dialog-finance-7`, `record-dialog-leads-1`, `record-dialog-tasks-1`

Ficou em aberto:

- [ ] A divisão de `record-dialog-finance-3`, `-8` e `-9` é a do exemplo: com outro valor, a story não recalcula. No app, a conta é dele
- [ ] Nome cortado na linha: `record-dialog-finance-3` ("Honorário de ê…") e `-9` ("Parte de Camil…")
- [ ] `record-dialog-documents-1` fecha sem perguntar quando só o texto foi escrito; `-2` pergunta. O erro do endereço em `-3` só some no próximo envio

## 11. Records: Record Group, Record Preview e Record Properties

20 blocks. Publicados: todos. Textos iguais aos do vocabulário: 39.

Story e entrega:

- [x] Reescritas as 20 stories como composição, com textos de `@tc96/locales`, iguais por pixel às de antes em 1280px e 412px
- [x] As fixtures têm só dados
- [ ] Todos publicados: os componentes ficam até o app trocar (D10)

Regra de negócio:

- [x] Fora da story e ainda no componente publicado: `record-properties-finance-1` decide quais estados oferece: [fitted-properties.ts:6](../../packages/blocks/src/records/shared/record-properties/fitted-properties.ts#L6)

A decidir ou saber antes:

- [ ] `records/shared` serve também aos grupos 10 e 12: mudança aqui pede olhar os três.

Blocks:

- [x] `record-preview-3`: 1 ajuste
- [x] pasta `records/shared`: 6 marcações, 2 controles
- [x] Sem achado na medição: `record-group-activity-1`, `record-group-associations-1`, `record-group-contact-1`, `record-group-files-1`, `record-group-info-1`, `record-group-properties-1`, `record-group-schedule-1`, `record-preview-1`, `record-preview-2`, `record-properties-agents-1`, `record-properties-calendar-1`, `record-properties-campaigns-1`, `record-properties-contacts-1`, `record-properties-documents-1`, `record-properties-finance-1`, `record-properties-leads-1`, `record-properties-legal-1`, `record-properties-projects-1`, `record-properties-tasks-1`

Ficou em aberto:

- [ ] A mesma propriedade tem dois textos em `@tc96/locales`, um do grupo e um da página do registro: agente "Pausada" e "Pausado", "Sem time" e "Sem equipe"; contato "CPF ou CNPJ" e "CPF"; e-mail "Resposta" e "Respondido"

## 12. Records: Record Single

17 blocks. Publicados: todos. Textos iguais aos do vocabulário: 5.

Story e entrega:

- [x] Reescritas as 17 stories como composição (`SingleShell`, `RecordProperties`, `RecordGroupView`, `ActivityFeed`), iguais por pixel às de antes em 1280px e 412px
- [x] As fixtures têm só dados, e o servidor simulado da atividade saiu
- [ ] Todos publicados: os componentes ficam até o app trocar (D10)
- [x] Testes que renderizam, apagados: `records/record-single-crm/record-single-crm.test.tsx`, `records/record-single-finance/record-single-finance.test.tsx`, `records/shared/record-single/record-single-parts.test.tsx`

Regra de negócio:

- [x] Fora da story e ainda no componente publicado: `record-single-finance-1` e `-2` decidem quais estados oferecem: [record-single-finance-1.tsx:77](../../packages/blocks/src/records/record-single-finance/record-single-finance-1/record-single-finance-1.tsx#L77), [record-single-finance-2.tsx:54](../../packages/blocks/src/records/record-single-finance/record-single-finance-2/record-single-finance-2.tsx#L54)

Blocks:

- [x] `record-single-agent-1`: 3 marcações
- [x] `record-single-finance-1`: 1 controle
- [x] `record-single-legal-1`: 1 marcação
- [x] Sem achado na medição: `record-single-calendar-1`, `record-single-campaign-1`, `record-single-contact-1`, `record-single-contact-2`, `record-single-contract-1`, `record-single-crm-1`, `record-single-crm-2`, `record-single-crm-3`, `record-single-crm-4`, `record-single-document-1`, `record-single-finance-2`, `record-single-finance-3`, `record-single-legal-2`, `record-single-task-1`

Ficou em aberto:

- [ ] Títulos ainda escritos na story, sem chave em `@tc96/locales`: "Honorários", "Registrar pagamento", "Referente a", "Saldo em custódia", "Andamento", "Situação da conta", "Subtarefas" e outros de contact, crm, finance e task
- [ ] `record-single-finance-1`: a data das parcelas em aberto aparece cortada ("10/12…") em 1280px
- [ ] Peças de página de registro que faltam: a coluna que vira parte do corpo na tela estreita, o título que se edita e a barra de etapas

## 13. Settings: Account, Agent, Workspace, Preference e Security

25 blocks. Nenhum publicado. Textos iguais aos do vocabulário: 19.

Story e entrega:

- [x] Reescritas as stories como composição, com textos de `@tc96/locales`, iguais por pixel às de antes em 1100px e 412px
- [x] Os 25 blocks saíram do pacote e do catálogo
- [x] Testes de conta apagados com o código: `settings/settings-preference/settings-preference-4/amount-format.test.ts`, `settings/settings-preference/settings-preference-4/financial-month.test.ts`, `settings/shared/month-start-day.test.ts`

Regra de negócio:

- [x] `settings-preference-4` calculava o mês financeiro da amostra: a fixture traz os 28 meses prontos

A decidir ou saber antes:

- [ ] Peça a criar: o botão de trocar a foto é escrito igual em `settings-account-1`, `settings-agent-1` e `settings-workspace-1`.

Blocks:

- [x] `settings-account-1`: 2 marcações, 1 controle, 1 ajuste
- [x] `settings-account-2`: 1 quebra
- [x] `settings-account-3`: 1 marcação
- [x] `settings-account-4`: 1 marcação
- [x] `settings-account-5`: 4 marcações
- [x] `settings-account-6`: 4 marcações, 1 ajuste
- [x] `settings-agent-1`: 2 marcações, 1 controle, 1 ajuste, 1 quebra
- [x] `settings-agent-3`: 2 marcações, 1 ajuste, 1 quebra
- [x] `settings-agent-4`: 3 marcações, 1 quebra
- [x] `settings-agent-5`: 3 marcações
- [x] `settings-agent-8`: 2 marcações, 3 quebras
- [x] `settings-preference-1`: 1 marcação
- [x] `settings-preference-3`: 5 marcações
- [x] `settings-preference-4`: 1 marcação
- [x] `settings-security-1`: 1 marcação
- [x] `settings-security-2`: 2 marcações
- [x] `settings-workspace-1`: 2 marcações, 1 controle, 1 ajuste
- [x] `settings-workspace-2`: 5 marcações, 1 ajuste, 1 quebra
- [x] `settings-workspace-3`: 2 marcações
- [x] pasta `settings/settings-agent/shared`: 2 marcações, 1 ajuste, 8 quebras
- [x] pasta `settings/shared`: 2 marcações
- [x] Sem achado na medição: `settings-agent-2`, `settings-agent-6`, `settings-agent-7`, `settings-agent-9`, `settings-preference-2`, `settings-security-3`

Ficou em aberto:

- [ ] Largura forçada mantida para a tela não mudar, contra a regra 4: o nome do dono em `settings-agent-3` e `settings-workspace-2` (`w-44` e `w-36`, com um vazio no lugar do menu)
- [ ] `settings-account-2` escreve "3480 de 5000", sem o ponto do milhar; `settings-account-3` lista a fatura de dezembro depois da de setembro
- [ ] `settings-agent-3` diz "Privado", e o vocabulário diz "Restrita"

## 14. Settings: Catalog, Integration, Module, Notification e Role

23 blocks. Nenhum publicado. Textos iguais aos do vocabulário: 18.

Story e entrega:

- [x] Reescritas as stories como composição, com textos de `@tc96/locales`, iguais por pixel às de antes em 1100px e 412px
- [x] Os 23 blocks saíram do pacote e do catálogo

Blocks:

- [x] `settings-catalog-1`: 2 marcações
- [x] `settings-catalog-3`: 3 marcações
- [x] `settings-catalog-4`: 1 marcação
- [x] `settings-catalog-6`: 2 marcações
- [x] `settings-catalog-7`: 1 marcação
- [x] `settings-catalog-8`: 1 marcação
- [x] `settings-catalog-9`: 1 marcação
- [x] `settings-catalog-10`: 1 marcação
- [x] `settings-integration-1`: 1 marcação
- [x] `settings-integration-2`: 1 marcação
- [x] `settings-integration-3`: 2 marcações, 1 ajuste
- [x] `settings-integration-4`: 2 marcações
- [x] `settings-integration-5`: 1 marcação
- [x] `settings-integration-6`: 6 marcações, 1 ajuste, 2 quebras
- [x] `settings-integration-7`: 1 marcação
- [x] `settings-integration-8`: 4 marcações, 1 ajuste
- [x] `settings-integration-9`: 3 marcações, 3 quebras
- [x] `settings-notification-channel-2`: 1 marcação
- [x] Sem achado na medição: `settings-catalog-2`, `settings-catalog-5`, `settings-module-1`, `settings-notification-channel-1`, `settings-role-permission-1`

Ficou em aberto:

- [ ] `settings-catalog-8` diz "Dinheiro" com o ícone de carteira, e o vocabulário diz "Caixa" com `MoneyIcon`
- [ ] `settings-catalog-9` mostra 1 lançamento na categoria e 6 na subcategoria dela; as colunas têm largura fixa de `6rem`
- [ ] O diálogo de `settings-catalog-4` não tem texto para o botão de fechar
- [ ] Datas prontas na fixture ("12 mar 2026"): `formatDate` escreve "12 de mar. de 2026", o que mudaria a tela

## 15. Application: Content Editor e Flow

7 blocks. Publicados: Flow. Textos iguais aos do vocabulário: 8.

Story e entrega:

- [x] Reescritas 4 das 7 stories como composição, iguais por pixel às de antes em 1280px e 412px: `content-editor-1`, `-2`, `flow-1` e `flow-2`
- [x] As fixtures têm só dados
- [x] 2 publicados ficam até o app trocar (`flow`); `content-editor-1` e `-2` saíram do pacote e do catálogo; `-3` a `-5` ficam
- [ ] Testes de conta ou formato, ficam enquanto o componente estiver no pacote: `application/flow/shared/create-flow-editor-handlers.test.ts`

A decidir ou saber antes:

- [ ] Content Editor é a maior concentração de marcação própria fora de Finance. Parte dela desenha o próprio editor (cursores, seleção, comentários) e pode ter de descer para `rich-text-editor`.

Blocks:

- [x] `content-editor-1`: 15 marcações
- [x] `content-editor-2`: 11 marcações, 2 controles, 4 quebras
- [ ] `content-editor-3`: 10 marcações, 1 ajuste, 1 quebra
- [ ] `content-editor-4`: 39 marcações, 2 controles, 3 ajustes, 3 `style`, 6 quebras
- [ ] `content-editor-5`: 28 marcações, 1 ajuste, 2 `style`, 1 quebra
- [ ] pasta `application/content-editor/shared`: 12 marcações, 1 controle
- [x] pasta `application/flow/shared`: 3 marcações, 1 ajuste
- [x] Sem achado na medição: `flow-1`, `flow-2`

Ficou em aberto:

- [ ] `content-editor-3`, `-4` e `-5` ainda montam o block e seguem no catálogo. O motor deles (sugestões, comentários e colaboração) é código do editor, e copiar levaria de 1.300 a 2.900 linhas para cada story. Decidir: levar esse motor para o pattern `rich-text-editor`, em um caminho de import próprio, contra o que foi decidido em 2026-11-24 (`docs/architecture/tc96-ui.md`), ou deixar os três no pacote
- [ ] O assistente saiu das stories de `flow-1` e `flow-2`: estava sempre fechado, e nada na tela o abria. O componente publicado ainda o tem
- [ ] `flow-1`: "Duplicar" não muda o desenho, desfazer e refazer ficam sempre desligados, e reorganizar usa um espaço diferente de adicionar

## 16. Application: demais grupos

9 blocks. Nenhum publicado. Textos iguais aos do vocabulário: 6.

Story e entrega:

- [x] Reescritas as stories como composição, com textos de `@tc96/locales`, iguais por pixel às de antes em 1280px e 412px
- [x] Os 9 blocks saíram do pacote e do catálogo

Blocks:

- [x] `approval-1`: 13 marcações
- [x] `changelog-1`: 13 marcações, 1 quebra
- [x] `customer-conversation-1`: 2 marcações
- [x] `customer-conversation-2`: 3 marcações, 1 ajuste, 1 `style`
- [x] `jobs-1`: 10 marcações, 2 quebras
- [x] `onboarding-1`: 10 marcações
- [x] `project-start-1`: 4 marcações, 1 controle
- [x] `shortcuts-1`: 4 marcações, 1 controle, 2 quebras
- [x] pasta `application/customer-conversation/shared`: 4 marcações, 1 controle, 3 ajustes
- [x] Sem achado na medição: `team-invite-1`

Ficou em aberto:

- [ ] `customer-conversation`: o painel de detalhes estava em inglês e passou a ler os textos de `@tc96/locales`; ainda não têm chave as frases da linha do tempo, os filtros e as ações do menu
- [ ] `customer-conversation`: a aba "Contato" abre em um grupo também chamado "Contato"
- [ ] `onboarding-1` diz duas vezes o título e a descrição do passo atual, na lista e no painel; "Pular" passou a ir para o passo seguinte, porque o block só avisava o app
- [ ] `approval-1` marca a etapa atual duas vezes, pela borda e por "Etapa atual"
- [ ] `changelog-1` não mostra o ano das datas

## 17. Auth

22 blocks. Publicados: todos. Textos iguais aos do vocabulário: 1.

Story e entrega:

- [x] Reescritas as stories como composição, com textos de `@tc96/locales`, iguais por pixel às de antes em 1280px e 412px
- [ ] Todos publicados: os componentes ficam até o app trocar (D10)
- [ ] Testes de conta ou formato, ficam enquanto o componente estiver no pacote: `auth/reset-password/reset-password-2/format-countdown.test.ts`, `auth/shared/password-suggestions.test.ts`

A decidir ou saber antes:

- [ ] `login-1`, `-3`, `-6` e `-7` só mudam de layout e ficam, por decisão do dono (2026-12-22).
- [ ] `login-8` e `login-9` têm a mesma cópia do formulário e dos provedores: vai para `login/shared` (`BLOCK-19`).

Blocks:

- [x] `forgot-password-1`: 1 marcação
- [x] `forgot-password-6`: 1 marcação
- [x] `login-3`: 1 marcação, 5 quebras
- [x] `login-4`: 1 marcação
- [x] `login-5`: 1 marcação
- [x] `login-7`: 7 marcações, 2 ajustes, 4 quebras
- [x] `login-8`: 9 marcações, 4 quebras
- [x] `login-9`: 19 marcações, 3 quebras
- [x] `login-10`: 28 marcações, 1 controle, 1 `style`, 5 quebras
- [x] `magic-link-6`: 1 marcação
- [x] `reset-password-2`: 1 marcação
- [x] `signup-1`: 1 marcação
- [x] `signup-3`: 14 marcações, 2 ajustes, 7 quebras
- [x] pasta `auth/shared`: 22 marcações, 2 ajustes, 5 quebras
- [x] Sem achado na medição: `forgot-password-2`, `login-1`, `login-2`, `login-6`, `otp-1`, `reset-password-1`, `reset-password-6`, `signup-2`, `signup-6`

Ficou em aberto:

- [ ] `login-5`: "E-mail e senha" não abre o formulário, como antes; o passo do e-mail não aparece em nenhuma story
- [ ] Os estados de enviado, erro e link vencido existem só no componente publicado: nenhuma story mostra

## 18. AI & Agents

9 blocks. Publicados: Chat Init. Textos iguais aos do vocabulário: 19.

Story e entrega:

- [x] Reescritas as stories como composição, com textos de `@tc96/locales`, iguais por pixel às de antes em 1280px e 412px
- [x] As fixtures têm só dados
- [x] 6 publicados ficam até o app trocar (`chat-init`); os outros 3 saíram do pacote e do catálogo

Regra de negócio, fora da story (em `chat-init`, ainda no componente):

- [x] `chat-init-5` e `-6` leem o relógio: [chat-activities.tsx:42](../../packages/blocks/src/ai-agents/chat-init/shared/chat-activities.tsx#L42), [chat-init-6-deadlines.tsx:33](../../packages/blocks/src/ai-agents/chat-init/chat-init-6/chat-init-6-deadlines.tsx#L33). `chat-conversation-2` também: [group-chats.ts:48](../../packages/blocks/src/ai-agents/chat-conversation/chat-conversation-2/group-chats.ts#L48)

A decidir ou saber antes:

- [x] `agent-model-1`, `agent-tools-1` e `-2` e `agent-memory-1` a `-3` entraram só como story, como pede o ADR 0046 para um block novo: sem componente e sem catálogo

Blocks:

- [x] `agent-teams-1`: 2 marcações, 1 controle, 2 ajustes
- [x] `chat-conversation-1`: 1 marcação
- [x] `chat-conversation-2`: 2 marcações, 1 ajuste
- [x] `chat-init-1`: 5 marcações, 1 controle
- [x] `chat-init-6`: 4 marcações, 2 quebras
- [x] pasta `ai-agents/chat-conversation/shared`: 1 marcação, 2 controles, 4 ajustes
- [x] pasta `ai-agents/chat-init/shared`: 5 marcações, 1 ajuste, 1 quebra
- [x] pasta `ai-agents/shared`: 2 marcações, 2 controles, 1 ajuste
- [x] Sem achado na medição: `chat-init-2`, `chat-init-3`, `chat-init-4`, `chat-init-5`

Ficou em aberto:

- [ ] Copiar e gerar de novo a resposta, "Renomear" e "Fixar" não fazem nada na tela, como antes
- [ ] Os estados de conversa vazia, digitando, raciocínio, microfone e parar saíram das stories: nenhuma os mostrava
- [ ] Os textos dos 6 blocks novos estão em `packages/locales`, mas o pacote `@tc96/ui` ainda não os publica: são três entradas públicas novas, que pedem o sim do dono
- [ ] `agent-memory-2`: o bloco "Políticas" é só leitura, mas o menu ainda o apaga; a barra não muda de cor quando o texto passa do limite, e o aviso do limite não tem chave em `@tc96/locales`
- [ ] `agent-tools-1`: "Financeiro" continua "Variadas" depois de escolher uma permissão para todas, porque uma ferramenta está travada
- [ ] Fato dito duas vezes na tela: a permissão travada em `agent-tools-1`, a ação destrutiva em `agent-tools-2` e o limite em `agent-memory-2`

## 19. Marketing

4 blocks. Nenhum publicado. Textos iguais aos do vocabulário: 2.

Story e entrega:

- [x] Reescritas as stories como composição, com textos de `@tc96/locales`, iguais por pixel às de antes em 1280px e 412px
- [x] As fixtures têm só dados
- [x] Os 4 blocks saíram do pacote e do catálogo

Blocks:

- [x] `blog-section-1`: 14 marcações, 2 ajustes, 3 quebras
- [x] `blog-section-2`: 13 marcações, 1 ajuste, 6 quebras
- [x] `hero-1`: 10 marcações, 1 ajuste, 6 quebras
- [x] `hero-2`: 11 marcações, 1 ajuste, 7 quebras
- [x] pasta `marketing/hero/shared`: 1 marcação

Ficou em aberto:

- [ ] O desenho do produto em `hero-1` e a grade de ferramentas em `hero-2` são HTML da story: são a arte da página, não uma peça
- [ ] `hero-4`: os horários da semana são HTML da story. A seção escura é o escopo `dark` do tema, como o `tone="inverted"` do `Widget`; não há uma peça para uma seção invertida
- [ ] `hero-3`, `hero-4` e `hero-5`: o `Navbar` não tem largura máxima, e acima de 1280px a barra passa do conteúdo

