# 0047. A story de um hero pode mostrar a Navbar acima da seção

- **Status:** Accepted (dono, na conversa de 2026-12-31: "pode seguir com A1, B2 e C1 e mudar a BLOCK-23"; em 2027-01-01, ao apagar os três primeiros heroes com barra: "em ambos, add Header com NavBar (Logo, Menu, Auth)")
- **Date:** 2026-12-31
- **Origin:** pedido do dono em 2026-12-31: ampliar os heroes de Marketing "com navbar + auth trigger"
- **Amends:** [ADR 0019](0019-blocks-foundation.md), em D9, só para `marketing/hero`

## Context

| Força | Fonte |
| --- | --- |
| `BLOCK-23` proíbe a `Navbar` dentro de um block, porque ela pertence ao layout do app que hospeda a página | ADR 0019, D9 |
| Uma página pública não tem app shell | `docs/BLOCKS.md`, categoria Marketing |
| O hero é a primeira tela da página, e a marca, o menu e a entrada na conta ficam na barra, acima dele | `Hero1` a `Hero4` |
| Um block novo é só uma story, e ninguém instala a barra junto | [ADR 0046](0046-blocks-as-reference.md), D4 |

## Decision

A story de `marketing/hero` pode montar o pattern `Navbar` acima da seção, como irmão dela, para mostrar a primeira tela da página.

**Axis that decided it:** boundary

| Aspecto | Desenho |
| --- | --- |
| D1. Onde fica | Fora do `main`, para continuar sendo o `banner` da página. A seção não recebe a barra nem abre um encaixe para ela |
| D2. Alcance | Só `marketing/hero`. Outro grupo pede nova decisão |
| D3. Uma ação, um lugar | O que o hero já oferece sai do header: de `Hero1` a `Hero4`, entrar e criar conta ficam só na barra |

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| Hero sem barra, e a barra em `Patterns/Navbar/Compositions` | Não mostra a barra e o hero juntos, que é o que o dono pediu |
| Exceção registrada para cada block | `BLOCK-22`: um block novo entra sem exceção |

## Consequences

- **Gains:** quem lê a story vê a primeira tela inteira de uma página pública.
- **Costs:** `blocks:check` lê só os blocks que ainda têm componente, então o limite de D2 é conferido na revisão.
- **Verifiable invariants:**

| Invariante | Tipo | Como verificar |
| --- | --- | --- |
| Só `marketing/hero` usa a `Navbar` nas stories de blocks | static | `rg -l '<Navbar' apps/storybook/src/blocks` lista só `hero.stories.tsx` |
