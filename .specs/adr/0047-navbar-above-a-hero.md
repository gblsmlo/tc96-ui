# 0047. A story de um hero pode mostrar a Navbar acima da seção

- **Status:** Accepted (dono, na conversa de 2026-12-31: "pode seguir com A1, B2 e C1 e mudar a BLOCK-23")
- **Date:** 2026-12-31
- **Origin:** pedido do dono em 2026-12-31: ampliar os heroes de Marketing "com navbar + auth trigger"
- **Amends:** [ADR 0019](0019-blocks-foundation.md), em D9, só para `marketing/hero`

## Context

| Força | Fonte |
| --- | --- |
| `BLOCK-23` proíbe a `Navbar` dentro de um block, porque ela pertence ao layout do app que hospeda a página | ADR 0019, D9 |
| Uma página pública não tem app shell | `docs/BLOCKS.md`, categoria Marketing |
| Em um hero, entrar e criar conta fazem parte do caso de uso: o header e a seção dividem as duas ações, e uma não repete a outra | `Hero3`, `Hero4` e `Hero5` |
| Um block novo é só uma story, e ninguém instala a barra junto | [ADR 0046](0046-blocks-as-reference.md), D4 |

## Decision

A story de `marketing/hero` pode montar o pattern `Navbar` acima da seção, como irmão dela, quando entrar no produto faz parte do caso de uso.

**Axis that decided it:** boundary

| Aspecto | Desenho |
| --- | --- |
| D1. Onde fica | Fora do `main`, para continuar sendo o `banner` da página. A seção não recebe a barra nem abre um encaixe para ela |
| D2. Alcance | Só `marketing/hero`. Outro grupo pede nova decisão |
| D3. Uma ação, um lugar | O que o hero já oferece sai do header, como em `Hero4` |

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| Hero sem barra, e a barra em `Patterns/Navbar/Compositions` | Não mostra como o header e o hero dividem a entrada, que é o que o dono pediu |
| Exceção registrada para cada block | `BLOCK-22`: um block novo entra sem exceção |

## Consequences

- **Gains:** quem lê a story vê a primeira tela inteira de uma página pública.
- **Costs:** `blocks:check` lê só os blocks que ainda têm componente, então o limite de D2 é conferido na revisão.
- **Verifiable invariants:**

| Invariante | Tipo | Como verificar |
| --- | --- | --- |
| Só `marketing/hero` usa a `Navbar` nas stories de blocks | static | `rg -l '<Navbar' apps/storybook/src/blocks` lista só `hero.stories.tsx` |
