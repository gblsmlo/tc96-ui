# 0019. Blocks seguem uma foundation: um caso de uso por número, e a moldura sai do catálogo

- **Status:** Accepted (dono, na conversa de 2026-12-22: "Sim, siga o recomendado. Inicie o plano")
- **Date:** 2026-12-22
- **Origin:** pedido do dono em 2026-12-22: criar uma base sólida e documentada para blocks, seguida com rigidez, com o nome no modelo `Tasks1` e `Tasks2`, sem contar as decisões e skills anteriores
- **Supersedes:** [ADR 0009](0009-blocks-layer.md)
- **Amended by:** [ADR 0044](0044-blocks-as-a-dependency.md), em D4 e D5: um block publicado não tem arquivo a editar, e o guia de migração responde ao nome antigo; [ADR 0020](0020-templates-hold-pages.md), em D9: a moldura pertence ao template; [ADR 0023](0023-blocks-catalog-structure.md), em D2 e D6: o grupo é o nome sem o número, em três níveis e oito categorias; [ADR 0047](0047-navbar-above-a-hero.md), em D9: a story de um hero de Marketing pode montar a `Navbar` acima da seção
- **Amends:** [ADR 0013](0013-data-domain-as-collection-view-definition.md), em D1 (sem variações numeradas), D2 a D5 (nomes de pasta, de arquivo e de import) e D7 (não editar o arquivo copiado); [ADR 0018](0018-navbar-pattern.md), no que mantém os 12 blocks `navbar-*`

## Context

| Força | Fonte |
| --- | --- |
| O último refactor de tarefas usa `Tasks1` e `Tasks2`: a mesma entidade, dois casos de uso, dois números. O dono quer esse modelo em todos os blocks | pedido do dono de 2026-12-22; `apps/storybook/src/blocks/data/tasks/tasks.stories.tsx` |
| O registry tem 175 blocks e 22 não têm número | `packages/registry/src/manifest.ts` |
| `crm`, `legal`, `revenue`, `support` e `projects` escondem vários casos de uso atrás da prop `context` | `packages/blocks/src/data/` |
| Os App Shells, `Layout1` a `Layout5` e `SingleShell1` só posicionam o conteúdo do consumidor: não têm entidade nem conteúdo | `packages/blocks/src/application/{shell,layout,single-shell}/` |
| As regras de blocks estavam espalhadas pelo ADR 0009, pelo ADR 0013, pelo mapa de camadas, pelo guia do pacote e pelas skills, com textos que se contradizem: "sem número" e "numerados", "o consumidor edita" e "sem editar a cópia" | ADR 0009, D1; ADR 0013, D1 e D7; `packages/blocks/src/AGENTS.md` |
| A biblioteca não escolhe o idioma; o texto embutido pode ser em inglês | decisão do dono de 2026-12-22, issue #953 |

## Decision

As regras de blocks passam a morar em um lugar só, a foundation [`docs/foundations/blocks.md`](../../docs/foundations/blocks.md) (`BLOCK-*`). O mapa [`docs/BLOCKS.md`](../../docs/BLOCKS.md) guarda o que é deste projeto: o prefixo de cada grupo e as exceções. Os outros documentos citam o ID da regra.

**Axis that decided it:** contract

| Aspecto | Desenho |
| --- | --- |
| D1. O que é um block | Uma entidade para um uso, com conteúdo real (`BLOCK-01`). Moldura não é block (`BLOCK-02`): os quatro App Shells, `layout-1` a `layout-5`, `single-shell-1` e `navbar-1` a `navbar-12` saem do catálogo. Os patterns `app-shell` e `navbar` continuam em `@tc96/ui`, e as doze composições de Navbar viram exemplos de construção em `Patterns/Navbar/Compositions` (dono, 2026-12-22) |
| D2. Nome | Prefixo do grupo, quando ele repete entidades de outro grupo, mais entidade e número (`BLOCK-05` a `BLOCK-09`). Vale também para a categoria `data` |
| D3. Número | Um caso de uso (`BLOCK-10`). A prop que troca o caso de uso acaba, e o block é separado (`BLOCK-11`) |
| D4. O que o consumidor muda | As props do block, a definição ou o schema e, por último, o arquivo copiado (`BLOCK-16`). Patterns e primitives continuam como dependência (`BLOCK-04`) |
| D5. Nome antigo | O CLI recusa o nome antigo e diz o novo (`BLOCK-21`). Não há apelido. Cópias já instaladas não mudam |
| D6. O que continua do ADR 0009 | A direção `blocks` → `patterns` → `primitives`; as categorias e a pasta `<categoria>/<grupo>/`; o item sem a categoria no nome; `block:<nome>` na linha de base da API pública; o alias `blocks` do consumidor |
| D7. O que continua do ADR 0013 | Um domínio de dados é uma definição sem React, um mapa de partes e um componente fino que monta `Collection`, e `extendCollection` muda a definição |
| D8. Skills atuais | Onde uma skill de blocks discorda da foundation, vale a foundation. As skills novas vêm depois da migração |
| D9. Moldura dentro do block | Um block não tem NavBar, sidebar, trilha de navegação nem outra parte do App Shell, e não abre um encaixe para elas (`BLOCK-23`). Quem monta o block é dono da moldura (dono, 2026-12-22) |

A migração está em [`.specs/blocks-foundation/plan.md`](../blocks-foundation/plan.md). O que é um template, como ele é instalado e onde a moldura vai morar são da issue #955, e este ADR não decide nada disso.

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| Corrigir o ADR 0009 e o ADR 0013 | As regras continuariam em dois ADRs, no mapa e no guia, que é a causa das contradições |
| Um block por domínio, com `context` | Esconde do catálogo o que o consumidor pode instalar, e instala todos os contextos para usar um |
| Nome que descreve a variação (`TasksWithSubtasks`) | O nome muda quando o block muda; o número é permanente |
| Manter App Shell e layouts como blocks | Não têm entidade nem conteúdo; o que o consumidor quer deles é a moldura, que é do template |
| Manter o nome antigo como apelido | Dois nomes para o mesmo item, contra `BLOCK-09` |

## Consequences

- **Gains:**
  - uma pergunta sobre blocks tem uma resposta, com ID para citar na revisão;
  - o catálogo mostra cada caso de uso, e o consumidor instala só o que usa.
- **Costs:**
  - 27 itens mudam de nome ou são separados e 22 saem, então `tc96 add` com esses nomes passa a falhar, com a indicação do nome novo quando ele existe;
  - uma cópia editada continua dando `conflict` no próximo `tc96 add`, até a issue #780;
  - até o fim da migração, código e foundation divergem nas exceções de `docs/BLOCKS.md`.
- **Verifiable invariants:**

| Invariante | Tipo | Como verificar |
| --- | --- | --- |
| Componente, item, pasta e story de um block têm o mesmo nome, com número | static | `bun run blocks:check` |
| Nenhum block importa outro | static | `bun run blocks:check` |
| Uma exceção que deixou de ser necessária sai da lista | static | `bun run blocks:check`, com `scripts/block-exceptions.json` |
| O CLI recusa um nome antigo e mostra o novo | unit (proposed) | `bun run test:registry`, na fase 4 |

## Open questions

Nenhuma. Os textos em pt-BR dos blocks atuais mudam pela issue #953.
