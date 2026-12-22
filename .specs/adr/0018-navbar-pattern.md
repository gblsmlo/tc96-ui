# 0018. A Navbar é um pattern com slots por posição, e divide as peças de cabeçalho com o AppShell

- **Status:** Accepted (dono, na conversa de 2026-12-21: "iniciar o mesmo refactor para Block NavBar que deve virar um pattern")
- **Date:** 2026-12-22
- **Origin:** pedido do dono em 2026-12-21, com o mesmo motivo do [ADR 0017](0017-app-shell-pattern.md): o consumidor edita blocks, e os patterns chegam prontos pelo pacote
- **Supersedes:** none
- **Amends:** [ADR 0009](0009-blocks-layer.md), nos aspectos D1 e D2, só para o grupo `application/navbar`

## Context

| Força | Fonte |
| --- | --- |
| Os 12 blocks `navbar-*` são instalados como fonte e repetem as mesmas peças: caminho da página em 5, menu da conta em 4, busca em 2, notificações em 2, avatares em 3 | `packages/blocks/src/application/navbar/` em `005e83bd` |
| As cópias divergem: a foto é `avatarUrl` ou `image`, a notificação usa `unread` ou `read` | os `types.ts` dos mesmos blocks |
| O `app-shell` já tinha busca, notificações, menu da conta e caminho da página | `packages/patterns/src/app-shell/` em `005e83bd` |

## Decision

Vamos criar o pattern `navbar` (`packages/patterns/src/navbar`, `@tc96/ui/web/patterns/navbar`). Os 12 blocks passam a montar as peças dele em um segundo pull request, com o mesmo nome.

**Axis that decided it:** ownership. O visual, o comportamento no celular e a acessibilidade da barra têm um dono só, o pacote.

| Aspecto | Desenho |
| --- | --- |
| D1. Slots por posição | `NavbarStart`, `NavbarCenter`, `NavbarEnd` e `NavbarRow`, uma segunda linha. `NavbarCenter` tem `align`: `start`, `center` (padrão, o meio da barra) e `end` |
| D2. Peças prontas | `NavbarBrand`, `NavbarTitle`, `NavbarBreadcrumb`, `NavbarSearch`, `NavbarNotifications`, `NavbarUserMenu`, `NavbarPeople`, `NavbarSwitcher`, `NavbarMenu`, `NavbarLinks` e `NavbarLinksMenu` |
| D3. Peças fechadas | As mesmas regras do ADR 0017: sem `className` nem `style`, callbacks nomeados, `labels` e `renderLink` uma vez na raiz |
| D4. Código comum | Caminho da página, busca, notificações e itens da conta ficam em `packages/patterns/src/header-shared`, sem nome público. `navbar` e `app-shell` embrulham cada peça com os próprios textos |
| D5. O que fica no block | O conteúdo de uma tela só: publicar, filtros, período, categorias, barra de requisição e abas |

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| Usar as peças `AppShell*` na barra | elas leem o contexto do `AppShell` e abrem dentro da sidebar |
| Um componente `Navbar` com uma prop por variação | cada variação nova vira mais uma prop que troca a estrutura, o que o mapa de camadas reserva a blocks |
| Copiar as peças para o `navbar` | duas cópias para corrigir, que é o problema dos blocks de hoje |

## Consequences

- **Gains:** uma correção na busca ou nas notificações chega à barra e ao shell juntas.
- **Costs:** as peças e os tipos `Navbar*` entram na API pública.
- **Limite:** uma página com `AppShell` e `Navbar` monta uma busca só, porque as duas escutam ⌘K / Ctrl+K.

| Invariante | Tipo | Como verificar |
| --- | --- | --- |
| O centro fica no meio da barra, seja qual for a largura dos lados | component | story `CenterIsTheMiddleOfTheBar` de `Patterns/Navbar/Behaviors` |
| As peças não aceitam `className` | static | `rg 'className\??:' packages/patterns/src/navbar/composition` volta vazio |
| Uma peça que usa o contexto fora do `Navbar` lança erro | unit | `bun run test:scope navbar` |
