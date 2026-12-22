# 0017. O AppShell é um pattern com slots por posição; os blocks só montam as peças

- **Status:** Accepted (dono, na conversa de 2026-12-21: "siga com o plano e mantenha callbacks nomeadas")
- **Date:** 2026-12-21
- **Origin:** pedido do dono em 2026-12-21: o consumidor pode editar blocks, mas os patterns chegam prontos pelo pacote, para não serem customizados
- **Supersedes:** none
- **Amends:** [ADR 0009](0009-blocks-layer.md), nos aspectos D1 e D2, só para o grupo `application/shell`: a moldura do app deixa de ser código do block

## Context

| Força | Fonte |
| --- | --- |
| O consumidor instala blocks como fonte e pode editá-los; primitivos e patterns vêm do pacote | [ADR 0016](0016-multiplatform-package.md), D4 e D15 |
| Instalar `app-shell-floating-sidebar` copiava 11 arquivos, com menu, busca, troca de workspace e cabeçalho editáveis | `packages/blocks/src/application/shell/shared/` em `c5a34b20` |
| O `tc96-mono` não personalizou a cópia: ela só muda em imports, comentários e formatação | comparação dos arquivos, 2026-12-21 |
| As quatro variações repetem as mesmas peças; mudam o estilo da sidebar, a posição da busca e os extras | `packages/blocks/src/application/shell/` em `c5a34b20` |
| O primitivo `Sidebar` já tem header, conteúdo com rolagem e footer; o conteúdo fica sempre no topo | `packages/primitives/src/components/sidebar.tsx` em `c5a34b20` |

## Decision

Vamos criar o pattern `app-shell` (`packages/patterns/src/app-shell`, `@tc96/ui/web/patterns/app-shell`) com as peças prontas. Os quatro blocks `app-shell-*` mantêm o nome e as props, e passam a só montar essas peças.

**Axis that decided it:** ownership. O visual, o comportamento no celular e a acessibilidade do shell têm um dono só, o pacote.

| Aspecto | Desenho |
| --- | --- |
| D1. Slots por posição | `AppShellSidebar` tem `AppShellSidebarHeader`, `AppShellSidebarContent` e `AppShellSidebarFooter`. `AppShellMain` tem `AppShellMainHeader`, `AppShellMainBody` e `AppShellMainFooter`. O espaçamento e a rolagem são props do `Body` (`padded`, `scrollArea`); largura máxima e painel lateral continuam no `PageFrame` |
| D2. `align` | `SidebarContent` ganha `align`: `top` (padrão), `center`, `bottom` e `between`. Mora no primitivo, para o pattern não sobrescrever o CSS dele. O valor é `bottom`, não `footer`, porque `Footer` nomeia o slot |
| D3. Peças fechadas | As peças não aceitam `className` nem `style`. É uma exceção aos outros patterns: o app escolhe `variant`, `layout`, `align`, dados, `labels` e `renderLink` |
| D4. Callbacks nomeados | `onNavigate`, `onSignOut`, `onThemeChange`, `onWorkspaceChange` e os demais ficam na peça que os usa. Sem `onSignOut` ou `onThemeChange`, o item não aparece. Poucas ações com destinos diferentes usam callbacks nomeados; muitas ações sobre os mesmos registros usam `onAction`, como no `Collection` ([ADR 0013](0013-data-domain-as-collection-view-definition.md)) |
| D5. Duas colunas | `layout="rail"` em `AppShell` dá à sidebar um `AppShellSidebarRail` e um `AppShellSidebarPanel`, cada um com os mesmos três slots |
| D6. Textos e links | `AppShell` recebe `labels` e `renderLink` uma vez e os entrega às peças por contexto. Uma peça fora do `AppShell` lança erro |

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| Manter tudo no block | o consumidor edita o shell e as correções não chegam a ele |
| Um único componente `AppShell` com uma prop por variação | cada variação nova vira mais uma prop que troca a estrutura, o que o mapa de camadas reserva a blocks |
| Um `onAction` único | exige outra prop para dizer quais itens aparecem, e o app teria de separar de novo ações que já têm destinos diferentes |
| `align` só no pattern, por classe | sobrescreve o CSS do primitivo |

## Consequences

- **Gains:** uma correção no shell chega com a versão do pacote; o block instalado tem o próprio arquivo, o `index.ts` e os tipos das props.
- **Costs:** as peças e os tipos `Shell*` entram na API pública; o consumidor que quer outro visual pede uma opção ao pacote ou monta outro shell com o `Sidebar`.
- **Limite:** nada obriga o uso do pattern; o primitivo `Sidebar` continua público.
- **Migração:** quem já instalou um `app-shell-*` instala de novo e apaga os arquivos que sobraram em `shell/shared/`, menos `types.ts`.

| Invariante | Tipo | Como verificar |
| --- | --- | --- |
| Um menu maior que a sidebar alcança o começo e o fim em `center` e `bottom` | component | stories `LongCenteredMenuReachesBothEnds` e `LongBottomMenuReachesBothEnds` de `Patterns/AppShell/Behaviors` |
| As peças não aceitam `className` | static | `rg 'className\??:' packages/patterns/src/app-shell` volta vazio |
| Uma peça fora do `AppShell` lança erro | unit | `bun run test:scope app-shell` |
