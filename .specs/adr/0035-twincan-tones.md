# 0035. O `Twincan` separa sidebar, página e card e recua o texto um passo

- **Status:** Accepted (dono, na conversa de 2026-12-28)
- **Date:** 2026-12-28
- **Origin:** pedido do dono em 2026-12-28: o `Twincan` passa nos critérios de contraste, mas fica forte demais no claro e no escuro, e o app shell ficou sem contraste entre o sidebar e a área interna; na mesma conversa, o Record Group em card sobre o Record Preview
- **Revised:** 2026-12-30, a pedido do dono: os tons desta decisão passam para o preset `Lemind`, e o `Twincan` recebe os do `Lemind`; cada um mantém o próprio `primary`. No escuro do `Twincan`, sidebar, página e card voltam a ficar próximos (1,04:1 e 1,05:1)

## Context

| Força | Fonte |
| --- | --- |
| O `Twincan` usava só as pontas da escala stone, com texto entre 13:1 e 18:1 | `packages/themes/src/presets/twincan.ts` antes desta decisão |
| No claro, `sidebar` e `background` eram os dois `stone-50`, razão 1,00 | o mesmo arquivo |
| No escuro, o sidebar era `stone-950` com texto `stone-100`, a 18,1:1 | o mesmo arquivo |
| `sidebar-ring` sobre `sidebar` no claro media 2,48:1, abaixo de 3:1 | `docs/accessibility.md`, Temas do exemplo |
| `card` e `popover` têm o mesmo valor, e o Record Preview e o Record Dialog pintavam `popover`: um card dentro deles perdia o degrau que tem na página | `packages/primitives/src/components/sheet.tsx` e `dialog.tsx` |

## Decision

**Axis that decided it:** hierarquia visual. Cada superfície tem um tom próprio.

- Três camadas em cada modo: sidebar, página e card.
- O texto recua um passo para dentro da escala.
- Overlays (`secondary`, `accent`, `muted`, `border`, `input`) e anel usam stone, no lugar de preto, branco e neutral puros.
- O Record Preview e o Record Dialog pintam `background`. O token `popover` e os primitives `Sheet` e `Dialog` não mudam.
- A regra "uma falha de contraste se corrige onde o elemento encontra a superfície, nunca mudando o valor de um token" continua valendo para correções pontuais. Esta mudança é um redesenho do tema padrão decidido pelo dono, não uma correção de contraste.

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| Outro tom fixo para o Record Group | Ficaria diferente do Widget ao lado dele |
| Tom do Record Group por prop | Pede um token novo nos 53 presets e muda o export público |
| Subir o token `card` | No claro não há tom acima do branco |
| Deixar `popover` e `card` iguais | O card continua sem degrau dentro do Record Preview e do Record Dialog |

## Consequences

- **Gains:** o sidebar se separa da página; o card tem o mesmo degrau na página, no Record Preview e no Record Dialog; `sidebar-ring` no claro passa de 3:1.
- **Costs:** quem usa o `Twincan` vê outros tons sem mudar código; um preset sem o grupo `component` herda o novo `code` do escuro; as razões do `Twincan` registradas antes em `docs/accessibility.md` ficam desatualizadas.
