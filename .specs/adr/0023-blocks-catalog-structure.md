# 0023. Um block tem um endereço só: categoria, grupo e número

- **Status:** Accepted (dono, na conversa de 2026-12-25: "documente a decisão, crie uma skill do projeto para escrita e auditoria e inicie a migracao")
- **Date:** 2026-12-25
- **Origin:** pedido do dono em 2026-12-25: definir como organizar os blocks (sidebar do Storybook, path, registro e nome), tendo ReUI e shadcn como referência, com um padrão que ajude no catálogo e na instalação
- **Amends:** [ADR 0019](0019-blocks-foundation.md), em D2 (prefixo por grupo) e D6 (as categorias, a pasta `<categoria>/<grupo>/` com entidade opcional e a cópia instalada sem a categoria); [ADR 0013](0013-data-domain-as-collection-view-definition.md), só nos caminhos de instalação e de import
- **Amended by:** [ADR 0024](0024-block-groups-name-a-subject.md): `card` e `list` deixam de ser grupos; [ADR 0025](0025-document-editors-in-records.md): `rich-text-editor` vira `document-editor`, em Records; [ADR 0042](0042-content-editors-in-application.md): `document-editor` vira `content-editor`, em Application, e [ADR 0048](0048-editor-group.md): `editor`; [ADR 0028](0028-short-record-dialog-pages.md): a página de um `record-dialog` mostra só o assunto; [ADR 0029](0029-dashboards-category.md): nasce a categoria Dashboards; [ADR 0030](0030-one-records-page-per-subject.md): grupos do mesmo assunto dividem a página, em Records; [ADR 0031](0031-short-widget-and-settings-pages.md): a página de um widget e a de uma tela de Settings mostram só o assunto

## Context

| Força | Fonte |
| --- | --- |
| `application` tem 149 dos 183 blocks, em 19 grupos, e mistura três critérios: formato (`card`), domínio (`crm`) e função (`auth`) | `packages/registry/src/manifest.ts` em `7afc1f06` |
| `crm` e `finance` são grupos de `application` (widgets) e de `data` (registros) | idem |
| A profundidade varia: `card/card-1`, `auth/login/login-1`, `crm/widget/crm-widget-1` | idem |
| Oito grupos têm prefixo no nome, em uma tabela mantida à mão em dois lugares | `docs/BLOCKS.md`, `prefixedGroups` em `scripts/check-blocks.ts` |
| Nome e pasta de cada block ficam em duas listas à mão, e o item do registro não tem título nem descrição. `card-4` e `card-8` são cards de reunião, e só abrindo o código se vê a diferença | `packages/registry/src/manifest.ts` |
| O ReUI usa sempre três níveis, `/blocks/application/app-shell/app-shell-1`, e instala pelo nome sem a categoria, `@reui/hero-9` | https://reui.io/blocks/application/app-shell, https://reui.io/blocks/marketing/hero (lidos em 2026-12-25) |
| O shadcn nomeia por grupo e número (`sidebar-07`), mostra um título ao lado e aceita `title`, `description` e `categories` no item | https://ui.shadcn.com/blocks/sidebar, https://ui.shadcn.com/docs/registry/registry-item-json (lidos em 2026-12-25) |

## Decision

**Axis that decided it:** uma regra que se deriva do nome, sem tabela de exceções

| Aspecto | Desenho |
| --- | --- |
| D1. Três níveis | Categoria, grupo e block. O grupo é o nome do block sem o número: `record-dialog-tasks-1` é do grupo `record-dialog-tasks` (`BLOCK-05`, `BLOCK-24`) |
| D2. Path | `<categoria>/<grupo>/<block>/`, igual no pacote, nas stories e na cópia instalada. O CLI deixa de tirar a categoria do caminho |
| D3. Sidebar | `Blocks/<Categoria>/<Grupo>`, uma página por grupo e uma story por block. O rótulo é o grupo por extenso: `Settings Account`, não `Account`, para ser a mesma palavra que se instala |
| D4. Nome | Os nomes atuais ficam, sem zero à esquerda. A tabela de prefixos acaba: o que era prefixo já faz parte do grupo |
| D5. Categorias | Oito: Application, Auth, Settings, Records, Widgets, Data, AI & Agents e Marketing. Charts, Solutions e eCommerce entram com o primeiro block (`BLOCK-25`) |
| D6. Domínio | É uma etiqueta do catálogo, não uma pasta: `finance` reúne `finance-1`, `finance-widget-1` e `record-dialog-finance-1` |
| D7. Catálogo | `packages/registry/src/catalog.ts` guarda categoria, título, descrição e domínio de cada block. Nomes e pastas são derivados dele, e o item do registro publica `title`, `description` e `categories` (`BLOCK-26`) |
| D8. Único nome que muda | `marketing-1` passa a ser `campaigns-1`: lista campanhas, e o nome se confundia com a categoria Marketing |

### Onde cada grupo fica

| Categoria | Pasta | Grupos |
| --- | --- | --- |
| Application | `application` | `card`, `dashboard`, `empty-state`, `flow`, `list`, `onboarding`, `rich-text-editor`, `timeline`, `view-settings` |
| Auth | `auth` | `forgot-password`, `login`, `magic-link`, `otp`, `reset-password`, `signup` |
| Settings | `settings` | `settings-account`, `settings-catalog`, `settings-integration`, `settings-notification-channel`, `settings-preference`, `settings-role-permission`, `settings-security`, `settings-workspace` |
| Records | `records` | `record-dialog-<entidade>`, `record-group`, `record-preview`, `record-properties-<entidade>` |
| Widgets | `widgets` | `crm-widget`, `finance-widget`, `gamification-widget`, `productivity-widget` |
| Data | `data` | `calendar`, `campaigns`, `crm`, `documents`, `finance`, `inbox`, `inventory`, `legal`, `revenue`, `support`, `tasks`, `team`, e `projects` até a #845 |
| AI & Agents | `ai-agents` | `chat` |
| Marketing | `marketing` | `blog-section`, `hero` |

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| Manter as categorias e só dividir `application` por subgrupos | A profundidade continua variando, e a tabela de prefixos também |
| Organizar por domínio (Finance, CRM, Legal) | A maior parte dos blocks não tem domínio; a etiqueta de D6 dá a mesma busca sem escolher uma pasta só |
| Rótulo curto na sidebar (`Settings/Account`) | O rótulo deixa de ser o nome que se instala e pede uma regra a mais para tirar o prefixo |
| Título no lugar do número (`login-split-screen`) | O nome muda quando o block muda; o número é permanente (`BLOCK-08`). O título fica no catálogo |
| Tirar a categoria da cópia instalada, como hoje | Com `shared/` em uma categoria, `auth/shared` e `settings/shared` cairiam na mesma pasta |

## Consequences

- **Gains:**
  - do nome se chega à pasta, à página do Storybook, ao comando e ao import, sem consultar tabela;
  - o catálogo diz o que cada block é antes de alguém abrir o código.
- **Costs:**
  - as pastas e os ids das stories de 105 blocks mudam (104 trocam de categoria ou de profundidade, 1 troca de nome);
  - a cópia instalada muda de caminho: quem já instalou move a pasta à mão ou mantém a cópia antiga (o dono deixou os consumidores fora desta decisão);
  - cada block novo precisa de título e descrição.
- **Verifiable invariants:**

| Invariante | Tipo | Como verificar |
| --- | --- | --- |
| Pasta, página e nome de um block saem do mesmo item do catálogo | static | `bun run blocks:check` |
| Todo block tem título único e descrição | static | `bun run blocks:check` |
| O item do registro publica título, descrição e categorias | unit | `bun run test:registry` |
| Dois blocks não instalam no mesmo caminho | unit | `bun run test:registry` |

## Migration

Um pull request por etapa: esta decisão e a foundation; o catálogo; a mudança de pastas; `tc96 list` e a página de catálogo; os guias. `projects` continua como exceção até a #845.
