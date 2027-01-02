# 0046. O block é referência no Storybook, e deixa de ser entregue em etapas

- **Status:** Accepted (dono, na conversa de 2026-12-31: "Sim, em etapas")
- **Date:** 2026-12-31
- **Origin:** pedido do dono em 2026-12-31: "Blocks serão vitrines e consulta, por isso precisamos deixá-lo seguindo docs do storybook, assim como fizemos em patterns, pois o agent irá visualizar a referência e montar com o patterns dependency e não instalar o block"
- **Supersedes:** [ADR 0044](0044-blocks-as-a-dependency.md), na decisão de entregar o block como dependência. D3 (onde o wrapper fica no app) continua valendo, e D4 (API pública) vale para os blocks publicados até cada um sair
- **Amends:** [ADR 0016](0016-multiplatform-package.md), em D4, e [ADR 0019](0019-blocks-foundation.md), em D4
- **Amends:** [ADR 0032](0032-collection-storage-flow.md), só na API simulada do Storybook: a story de uma collection mantém o estado e os registros em memória, como o `Default` do pattern, e não guarda nada ao recarregar. O fluxo do app (`DF-16`) continua igual. Aplicado na revisão de Data, 2026-12-31, e confirmado pelo dono em 2027-01-02
- **Andamento:** [`.specs/blocks-review/checklist.md`](../blocks-review/checklist.md), grupo por grupo

## Context

| Força | Fonte |
| --- | --- |
| O painel de código de um block mostrava só o import do block e fixtures locais; nenhum pattern aparecia | `storySnippets` sobre `crm-widget.stories.tsx` e `delivery-widget.stories.tsx`, 2026-12-31 |
| As stories de pattern já mostram a composição inteira, com a regra em `docs/STORYBOOK.md` | `f5fd586fe` |
| O `lemind` importa blocks de `@tc96/ui/web/blocks` em 164 arquivos | `origin/main` do `lemind`, 2026-12-30 |
| Nenhum outro projeto local importa blocks do pacote | `git grep` em `finple`, `tc96-mono`, `tc96-core` e outros, 2026-12-31 |
| O ADR 0044 descartou "blocks só como documentação" porque cada app remontaria cerca de 600 linhas por block e se afastaria do que é definido aqui | ADR 0044, Alternatives |

## Decision

O block é uma referência: uma story que monta patterns e primitives para um caso de uso, com textos e dados. O agent lê a story e monta a tela no app com `@tc96/ui`. A entrega do componente, pelo pacote e pelo `tc96 add`, acaba em etapas.

**Axis that decided it:** boundary

| Aspecto | Desenho |
| --- | --- |
| D1. A story | O `render` mostra a composição, pelas mesmas regras de uma story de pattern (`docs/STORYBOOK.md`). Nunca monta o componente do block. Tudo que tem peça na biblioteca usa a peça, até um texto solto (`Text`), porque quanto menos HTML próprio, menos o app se afasta (dono, 2026-12-31) |
| D2. Block não publicado | Na revisão do seu grupo, fica só a story. O componente, a entrada do catálogo e o `tc96 add` dele saem juntos. Os textos continuam em `packages/locales` (dono, 2026-12-31), que o pacote publica: a story e o app importam os mesmos |
| D3. Block publicado | A story já mostra a composição. O componente continua no pacote, sem prop nova, até nenhum app o importar; então sai como breaking change |
| D4. Block novo | Nasce só como story. Nenhum block nem categoria nova entra no pacote |
| D5. O que se repete | O que dois blocks repetem e um app não deveria remontar vira peça de pattern. É a resposta ao custo que o ADR 0044 apontou |
| D6. Nome | O nome e o número continuam os de `BLOCK-05` a `BLOCK-09`, agora no título e no nome da story |
| D7. Fim | Quando o último block publicado sair, o `tc96 add` fica só com temas, e `packages/blocks` acaba |

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| Acabar com a entrega de uma vez | Quebra o `lemind` na próxima atualização, em 164 arquivos |
| Manter os publicados para sempre e usar a story só para telas novas | A composição ficaria escrita em dois lugares, sem data para acabar |
| Manter o componente e fazer o painel imprimir o código-fonte dele | Mostra props, textos padrão e condições do block, e não a tela que o agent vai montar |

## Consequences

- **Gains:**
  - o agent vê os patterns, e não um import que ele não tem;
  - o block deixa de ter teste, prop e API para manter.
- **Costs:**
  - o app escreve a composição, e uma correção na story não chega a quem já copiou;
  - até a etapa D7, os blocks publicados têm a composição na story e no componente;
  - a story de um block publicado deixa de renderizar o componente, que perde a conferência visual e a de acessibilidade;
  - o `lemind` troca 164 arquivos.
- **Verifiable invariants:**

| Invariante | Tipo | Como verificar |
| --- | --- | --- |
| Uma story revisada não importa `@tc96/blocks` nem arquivo local no código que mostra | static (proposed) | conferido à mão na revisão de cada grupo |
| Um block fora do catálogo não é instalável | static | `bun run test:registry` |

## Not verified

- Quanto o `lemind` escreve a mais por tela sem o componente.

## Open questions

- **Por onde o agent de outro repositório lê a story.** O Storybook não é publicado, e `packages/skills/AGENTS.md` diz que o consumidor nunca o tem. As skills `block-write` e `template-assembly` só mudam quando isso estiver decidido.
- **O MCP do Storybook devolve menos que o painel.** Ele não imprime os componentes auxiliares nem os dados da story, também nos patterns. O painel imprime, pelo `story-source-plugin`.
