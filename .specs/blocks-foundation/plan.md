# Foundation de blocks: plano

- **Status:** aprovado pelo dono em 2026-12-22; fase 1 no PR #956, fase 2 no #957, fase 3 nos #958 e #959; fase 4 no #960 (`tasks`), #963 (Auth), #964 (Record Dialog e Record Properties), #965 (Record Group e Record Preview), #966 (entidades de um block só), #967 (`finance`), #969 (`crm`), #970 (`support`), #971 (`revenue`) e #972 (`legal`); fase 5 no #973; fase 6 no #974. Resta só a exceção de `projects`, da issue #845
- **Date:** 2026-12-22
- **Origin:** pedido do dono em 2026-12-22: criar uma base sólida e documentada para blocks, seguida com rigidez, com o nome no modelo `Tasks1` e `Tasks2`; as decisões e skills anteriores não contam
- **Regras:** [`docs/foundations/blocks.md`](../../docs/foundations/blocks.md) (`BLOCK-*`), decididas no [ADR 0019](../adr/0019-blocks-foundation.md)
- **Fora do plano:** templates, tratados na issue #955; skills novas, que vêm depois do que esta migração ensinar

## Decisões gerais

- **Nome.** Prefixo do grupo, quando ele repete entidades de outro grupo, mais entidade e número. Tudo sai desse nome: componente, item, pasta e story.
- **Palavra da entidade.** A mesma da barra lateral. Por isso `Document1` vira `Documents1` e `RecordDialogTask1` vira `RecordDialogTasks1`.
- **Número.** Um caso de uso. Layout, estado e densidade não criam número.
- **`Tasks2` passa a ser instalável.** Hoje ele é só uma story: o consumidor instala `tasks` e monta a extensão à mão (`apps/storybook/src/blocks/data/tasks/tasks.stories.tsx`).
- **Moldura sai do catálogo.** Os quatro App Shells, `layout-1` a `layout-5`, `single-shell-1` e `navbar-1` a `navbar-12` deixam o registry (`BLOCK-02`). O código dos dez primeiros vai para `apps/storybook/src/templates/`, só para os templates atuais continuarem funcionando; o destino final é da issue #955. As doze composições de Navbar viram exemplos de construção do pattern, em `Patterns/Navbar/Layouts`.
- **Página de AI & Agents.** A página `AI Chat` passa a ser `Chat`, com `Chat1`. Um block para acompanhar agentes entra na página `AI Agents`, como `AiAgents1`. O nome da categoria não entra no nome do block.
- **Block sem moldura.** Nenhum block tem NavBar nem outra parte do App Shell (`BLOCK-23`).
- **Texto.** O idioma é do consumidor (`BLOCK-14`). Os textos em pt-BR dos blocks atuais mudam pela issue #953, não por este plano.
- **Sem apelido para nome antigo.** O CLI recusa o nome antigo e diz o novo. Cópias já instaladas não mudam.

## Prefixo por grupo

| Grupo na barra lateral | Prefixo | Exemplo |
| --- | --- | --- |
| Data | nenhum | `Tasks1` |
| Auth | nenhum: as entidades não se repetem em outro grupo | `Login1` |
| Settings, Record Dialog, Record Properties | o nome do grupo | `SettingsAccount1`, `RecordDialogTasks1`, `RecordPropertiesLeads1` |
| Card, Dashboard, Empty State, Flow, List, Onboarding, Record Group, Record Preview, Rich Text Editor, Stats, Timeline, View Settings, Chat | nenhum: o grupo é a própria entidade | `Card1`, `Chat1` |

## O que muda

O registry tinha 175 itens: 124 ficam com o nome que têm, 28 mudam, 22 saem e 1 (`projects`) fica como exceção. Ao fim, são 168.

### Separar por caso de uso: 6 itens viram 21

| Hoje | Vira |
| --- | --- |
| `tasks` | `tasks-1` (tabela e kanban) e `tasks-2` (lista e kanban), ambos com subtarefas; decisão do dono, 2026-12-26 |
| `finance` | `finance-1` a `finance-5`; os componentes já existem |
| `crm` | `crm-1` (pessoas), `crm-2` (leads), `crm-4` (empresas); decisão do dono, 2026-12-27: contatos se divide em pessoas e empresas, e `crm-3` não volta porque é nome substituído |
| `legal` | `legal-1` (processos), `legal-2` (prazos), `legal-3` (publicações), `legal-4` (monitoramento), `legal-5` (contratos), `legal-6` (honorários), `legal-7` (clientes) |
| `revenue` | `revenue-1` (renovações), `revenue-2` (regiões) |
| `support` | `support-1` (chamados), `support-2` (regras) |

### Trocar só o nome: 22 itens

| Hoje | Vira |
| --- | --- |
| `inventory`, `marketing`, `team` | `inventory-1`, `marketing-1`, `team-1` |
| `document-1`, `document-2` | `documents-1`, `documents-2` |
| `ai-chat-1` | `chat-1`, na página `Chat` |
| `stats-finance` | `stats-8` |
| `record-dialog-3` (Leads) | `record-dialog-leads-1` |
| `record-dialog-4` (Contacts) | `record-dialog-contacts-1` |
| `record-dialog-7` (Projects) | `record-dialog-projects-1` |
| `record-dialog-legal` | `record-dialog-legal-1` |
| `record-dialog-task-1`, `-2` | `record-dialog-tasks-1`, `-2` |
| `record-dialog-document-1` a `-3` | `record-dialog-documents-1` a `-3` |
| `record-properties-calendar`, `-contacts`, `-leads`, `-legal`, `-notes`, `-projects` | o mesmo nome com `-1`; o componente passa de `CalendarRecordProperties` a `RecordPropertiesCalendar1`, e assim nos outros cinco |

### Trocar nomes internos: o item não muda

| Block | Muda |
| --- | --- |
| `login-1`, `otp-1`, `signup-1`, `reset-password-1`, `forgot-password-1` | o tipo de props ganha o número: `LoginProps` vira `Login1Props` |
| `inbox-1`, `calendar-1` | a definição ganha o número: `inboxDefinition` vira `inbox1Definition` |
| `inbox-1`, `calendar-1`, os 22 de Auth, `record-dialog-calendar-1` e `record-dialog-finance-1` a `-7` | o block entra na pasta da entidade: `auth/login-1` vira `auth/login/login-1`. O caminho instalado no consumidor muda junto |
| `flow-2`, `calendar-1` | o arquivo principal passa a ficar na pasta do block, com o nome dele |

### Sair do catálogo: 22 itens

`app-shell-collapsible-sidebar`, `app-shell-floating-sidebar`, `app-shell-inset-sidebar`, `app-shell-section-rail`, `layout-1` a `layout-5`, `single-shell-1` e `navbar-1` a `navbar-12`. Os patterns `app-shell` e `navbar` continuam em `@tc96/ui`.

### Tirar a moldura de dentro do block: 15 blocks

`BLOCK-23`, na fase 3. O item e o nome não mudam; mudam as props.

| Blocks | Hoje | Depois |
| --- | --- | --- |
| `ai-chat-1` | cabeçalho com a troca de conversa, o medidor de contexto, Exportar e Nova conversa | sai o cabeçalho, com as props que só ele usa. O app já é dono desses dados e os mostra na sua NavBar |
| `dashboard-1` a `dashboard-3`, `dashboard-5` a `dashboard-7` | trilha de navegação no cabeçalho | sai a trilha; título, período e Exportar agem no conteúdo e ficam |
| `dashboard-4` | barra fixa com trilha, equipe e Convidar | sai a barra |
| `flow-1`, `flow-2` | trilha no cabeçalho; `flow-2` também leva as ações ao cabeçalho do app por `actionsContainer` | sai a trilha; o nome e as ações do fluxo ficam em uma barra do block |
| `rich-text-editor-1` a `-5` | encaixe `navbar`, que recebe o estado e os itens de menu do block | sai o encaixe; o estado e as ações ficam no block: menu do documento (1), faixa acima da página (2), painel de revisão (3), barra de presença (4) e assistente (5) |

`signup-3` fica como está: o topo tem só a marca e o link para entrar, conteúdo da própria página de cadastro, e nenhuma parte do App Shell.

### Ficam como estão, com motivo

| Item | Motivo |
| --- | --- |
| `projects` | O conteúdo já está em `Tasks2`; a saída é da issue #845. Entra como exceção de `BLOCK-07` e `BLOCK-11` |
| `signup-6`, `reset-password-6`, `forgot-password-6`, `magic-link-6` | `BLOCK-08`: um número publicado não muda, e a falha na sequência fica |

## Fases

Um pull request por fase; na fase 4, um por entidade.

| Fase | Entrega | Depende de | Passa quando |
| --- | --- | --- | --- |
| 1. Base | Foundation em vigor, com linha em `docs/foundations/README.md`, `docs/README.md` e `docs/index.md`; ADR novo que substitui o 0009 e o que o 0013 diz sobre nomes; `docs/BLOCKS.md` com o prefixo de cada grupo e as exceções; `packages/blocks/src/AGENTS.md` aponta para as regras em vez de repeti-las | aprovação | toda regra `BLOCK-*` tem um texto só no repositório |
| 2. Checagem | `bun run blocks:check`, dentro de `ci:static`: componente, item, pasta, story e grafo com o mesmo nome; número presente; nenhum block importando outro; nenhuma prop `context`; `shared` de um grupo só. O que hoje reprova entra em `scripts/block-exceptions.json`, com a fase que o remove | 1 | um block novo fora da regra reprova; uma exceção que não é mais necessária também reprova |
| 3. Molduras | Em dois pull requests. No segundo, os 15 blocks com partes da moldura ficam sem elas (`BLOCK-23`). No primeiro, os 22 itens saem do registry, da API pública, dos guias e dos testes que os usam como exemplo; o código vai para os templates do Storybook, e os Navbars viram stories de `Patterns/Navbar/Layouts` | 2 | `test:registry` e `storybook:typecheck` passam; `tc96 add app-shell-inset-sidebar` é recusado |
| 4. Nomes | Primeiro as 22 trocas de nome, com a recusa que diz o nome novo, e os nomes internos; depois as separações, na ordem `tasks`, `finance`, `crm`, `revenue`, `support`, `legal` | 3 | `test:blocks`, `test:registry` e `test:consumer:registry` passam; a exceção de cada item some |
| 5. Stories | Uma página por entidade, com uma story visível por block, como em `Blocks/Data/Tasks`; hoje Card, Dashboard, List e outros têm uma página por block | 4 | restam só as exceções com issue aberta |
| 6. Guias | `docs/consumers.md`, `docs/cli.md`, `docs/install-with-ai-agent.md`, `docs/architecture/layer-decision-map.md` e `docs/migrate-to-package.md`, com a tabela de nomes antigos | 4 | os nomes e a contagem batem com o registry |

`Tasks` abre a fase 4 porque é a referência: o que ela ensinar corrige a foundation antes das outras cinco.

## Riscos

- **Quebra.** `tc96 add` com nome antigo passa a falhar. A recusa mostra o nome novo.
- **API pública.** 28 itens mudam em `public-api-exports.json`; os exports de `@tc96/ui` não mudam.
- **Skills atuais.** `block-write` cita `blocks/data/tasks` e diz que o block nunca é editado, contra `BLOCK-16`. Até as skills novas, `docs/BLOCKS.md` registra que a foundation vale sobre elas.
- **Diálogo jurídico.** Resolvido: é um block só, `record-dialog-legal-1`. `kind` diz qual registro o diálogo cria ou edita, e a primeira etapa já oferece os dois no mesmo fluxo; separar deixaria um diálogo contido no outro. A prop `context` tinha um valor só, que nada lia, e saiu.
- **Outras sessões.** Há três worktrees abertos neste repositório. A fase 4 move muitas pastas e precisa começar com eles integrados.

- **Schemas de dois grupos.** Record Group e Record Preview usam os schemas de `application/shared/record-group/`, contra `BLOCK-19`. Decidido em 2026-12-22: cada grupo tem a sua cópia e `BLOCK-19` fica como está. Os schemas de Record Group ficam ao lado de cada block, os que o Record Preview monta ficam em `record-preview/shared/record-group/`, e os exportados levam o nome do block (`recordGroup1DetailsSchema`).

## Perguntas

| # | Pergunta | Resposta do dono |
| --- | --- | --- |
| 1 | `Layout1` a `Layout5` e `SingleShell1` são só regiões vazias, como o App Shell. Saem do catálogo junto com ele? | sim, em 2026-12-22: saem na fase 3 (`BLOCK-02`) |
| 2 | Alguns números já publicados diferem só no layout, contra `BLOCK-10`: `RecordDialogTask1` e `RecordDialogTask2`, `ViewSettings2` e `ViewSettings3`, e parte dos blocks de Auth (`Login1`, `Login3`, `Login6`, `Login7`). Ficam? | sim, em 2026-12-22: ficam, porque o número é permanente (`BLOCK-08`), e `BLOCK-10` vale para os novos |
| 3 | `Navbar1` a `Navbar12` são só a NavBar, uma parte da moldura. Saem do catálogo junto com os App Shells? O pattern `navbar` continua em `@tc96/ui` | sim, em 2026-12-22: saem na fase 3 e viram exemplos de construção em `Patterns/Navbar/Layouts` (`BLOCK-02`, `BLOCK-23`); o catálogo termina com 168 itens |
| 4 | Os 22 blocks de Auth entram na pasta da entidade, como `auth/login/login-1`? O caminho instalado no consumidor muda junto | sim, em 2026-12-22: entram na fase 4 (`BLOCK-09`) |

## Trabalho futuro

- Skills novas para criar, separar e revisar blocks, escritas depois da fase 4.
- `tc96.lock.json` e `tc96 update` (#780).
