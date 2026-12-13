# PRD: Documentação como superfície de montagem (`docs-assembly`)

- **Status:** Approved (dono, na conversa de 2026-12-01: "finalize e abra pr" ao fechar a Fase 0). Os itens marcados `(proposed)` e as lacunas restantes continuam esperando a decisão dele, na fase que os usa.
- **Date:** 2026-12-01
- **Origin:** conversa do dono em 2026-12-01: o tc96-ui vira ponto de partida por domínio (LawTech, FinTech, SaaS), e o produto final é a documentação; o Storybook passa a ser a interface que fornece o prompt de montagem.
- **Design:** [`design.md`](design.md)
- **Plano:** [`tasks/0001-phased-plan.md`](tasks/0001-phased-plan.md)
- **Convenção:** o que o dono decidiu está escrito sem marca. O que o texto propõe leva `(proposed)` e espera a confirmação dele. O que ninguém decidiu é uma lacuna `[GAP: ... — decides: ...]`.
- **Decisões do dono em 2026-12-01:** o produto final é a documentação; o trabalho global está pronto quando um system prompt, lendo só a documentação, monta um componente ou template válido no layout tc96-mono que passa `typecheck` e os cinco checks (`check:ui-registry`, `boundaries:check`, `overrides:check`, `vocabulary:check`, `dates:check`); ao instalar um item como `record-dialog`, o consumidor recebe as dependências e uma referência de como montar (um grafo de composição), não só a estrutura pronta; o plano tem sete fases (0 a 6) e a Fase 0 fixa o contrato antes de qualquer refactor; JSDoc em inglês é exigido no componente e em toda prop pública que ele declara, como fonte única da descrição (decisão 1, seguindo a recomendação apresentada); a documentação que contradiz essa decisão sai; o leitor é sempre um agente de IA, e os blocks também passam ao formato de um arquivo com a página `Doc` gerada e JSDoc exigido, na Fase 4; as cinco páginas não valem para nenhum item novo, block incluído.

## 1. Problema e âncora

O tc96-ui entrega código-fonte que o CLI copia para o consumidor. Quem monta uma tela com esse código, pessoa ou agente, precisa saber três coisas: quais peças existem, como elas se encaixam e que regras o resultado precisa cumprir. Hoje essas três respostas estão espalhadas e, em parte, contraditórias:

| Fato | Fonte |
| --- | --- |
| Convivem dois formatos de doc: um arquivo `<component>.stories.tsx` com a página `Doc` gerada (9 componentes) e as cinco páginas (API Reference, Playground, Layouts, Behavior, Usages) | `apps/storybook/src/introduction/component-docs.mdx:8-10` |
| De 63 pastas em `apps/storybook/src/primitives/`, 51 ainda têm `playground.stories.tsx` | `ls apps/storybook/src/primitives/*/playground.stories.tsx` (2026-12-01) |
| A seção "Component docs" do `AGENTS.md` raiz descreve o formato novo e, no mesmo parágrafo, as cinco páginas; outra linha ainda cita "the six pages" | `AGENTS.md:126`, `AGENTS.md:129` |
| A skill `storybook-write` ensina as cinco páginas como formato | `tc96-claude/.claude/skills/storybook-write/SKILL.md` (seção "Step 7 — The pages of a component") |
| O registry monta cada item seguindo os imports a partir do barrel e envia só arquivos de código; nenhum markdown, grafo ou prompt | `packages/registry/src/build-registry.ts:110-180` |
| Os snippets do Storybook MCP perdem helpers, dados e imports; o código copiável vem de `story:source` | `AGENTS.md` (seção "Visual work", último item); `scripts/story-source.ts` |

Quem tem o problema: o dono, que quer gerar telas por domínio com um agente; o consumidor que instala um item e não sabe como montá-lo; quem mantém a doc e hoje escreve em dois formatos.

## 2. Público

O leitor da documentação é um agente de IA: quem consome o tc96-ui não copia e cola, pede a um agente que entenda como montar (dono, 2026-12-01). Toda superfície é escrita para ser lida por máquina; uma página que só uma pessoa lê não conta como documentação.

| Leitor | O que precisa da doc |
| --- | --- |
| Agente montador (system prompt), a serviço do consumidor | peças, encaixes, regras e comandos de aceitação, legíveis por máquina, sem ler o código-fonte do repo |
| Consumidor (desenvolvedor) | o item instalado com suas dependências e uma referência de montagem, que o seu agente lê |
| Mantenedor (pessoa ou agente que documenta) | uma única fonte do contrato de doc |

## 3. Objetivos

| ID | Objetivo | Métrica | Meta |
| --- | --- | --- | --- |
| OBJ-1 | O agente montador produz código válido lendo só a doc | taxa de evals da Fase 6 que passam `typecheck` e os cinco checks | [GAP: taxa mínima e tamanho do conjunto de evals — decides: o dono] |
| OBJ-2 | Um único formato de doc | componentes de `Primitives` e `Patterns` e blocks ainda nas páginas antigas | 0 componentes ao fim das Fases 1 e 2, 0 blocks ao fim da Fase 4 (proposed) |
| OBJ-3 | Todo pattern declara como suas partes se encaixam | patterns com grafo de composição validado por script | 100% ao fim da Fase 2 (proposed) |
| OBJ-4 | Instalar um item entrega peças e referência de montagem | itens do registry com referência de montagem | 100% dos itens de pattern ao fim da Fase 3 (proposed) |

## 4. Histórias e critérios de aceitação

**US-1. Fonte única do contrato.** Como mantenedor, quero que `AGENTS.md`, a skill `storybook-write` e `component-docs.mdx` descrevam o mesmo formato, para documentar um componente sem escolher entre regras.

- AC-1.1 — Dado o `AGENTS.md`, a skill e `component-docs.mdx`, quando leio a regra do formato vigente, então os três descrevem um `<component>.stories.tsx` com a página `Doc` gerada, e nenhum apresenta as cinco páginas ou `Variants` como formato atual.
- AC-1.2 — Dada a convenção de comentários do `AGENTS.md`, quando um componente segue o formato vigente, então a regra exige o JSDoc no componente e em toda prop pública que ele declara, e nenhuma fonte manda escrever a descrição em outro lugar.

**US-2. Superfície legível por máquina.** Como agente montador, quero ler as peças, as props e o código de referência de um componente por uma interface estável, para montar sem abrir o repo.

- AC-2.1 — Dado um componente no formato vigente, quando consulto o Storybook MCP, então recebo props, descrições e partes (`subcomponents`) daquele componente.
- AC-2.2 — Dado o id de uma story, quando rodo `bun run story:source <id>`, então recebo um componente pronto, com imports, helpers e dados que ele usa.
- AC-2.3 — Dado um componente ou template, quando peço o prompt de montagem ao Storybook, então recebo um texto no formato de `design.md` §5, com peças, encaixes, regras e comandos de aceitação.

**US-3. Grafo de composição por pattern.** Como agente montador, quero saber quais partes de um pattern entram em quais, para não montar uma hierarquia inválida.

- AC-3.1 — Dado um pattern, quando leio seu grafo, então cada nó é um export do `index.ts` do pattern ou de `@tc96/primitives/<component>`, e cada aresta diz que parte entra em qual.
- AC-3.2 — Dado o grafo de um pattern, quando roda a checagem da Fase 2, então ela falha se um nó não existe ou se uma aresta não aparece em nenhuma story do pattern (proposed).

**US-4. Instalação com referência.** Como consumidor, quero que `tc96 add record-dialog` entregue as dependências e a referência de montagem, para saber como RecordGroup entra em RecordPreview sem ler o repo do tc96-ui.

- AC-4.1 — Dado um consumidor tc96-mono, quando rodo `tc96 add <item>`, então recebo os arquivos de código e a referência de montagem do item, no formato decidido na Fase 3.
- AC-4.2 — Dado um item instalado, quando sigo a referência, então o resultado passa `typecheck` e os cinco checks.

**US-5. Aceitação por evals.** Como dono, quero medir se um system prompt monta código válido lendo só a doc, para saber quando o trabalho global está pronto.

- AC-5.1 — Dado o conjunto de evals, quando o system prompt roda cada caso num consumidor tc96-mono limpo, então o resultado é medido por `typecheck` e pelos cinco checks, e a taxa é comparada a OBJ-1.

## 5. Capacidades

| ID | Capacidade | Satisfaz | Fase | Prioridade |
| --- | --- | --- | --- | --- |
| CAP-1 | Contrato de doc único e convenção de JSDoc decidida | AC-1.1, AC-1.2 | 0 | must |
| CAP-2 | Primitivos no formato vigente | AC-2.1, AC-2.2 | 1 | must |
| CAP-3 | Grafo de composição por pattern, validado por script | AC-3.1, AC-3.2 | 2 | must |
| CAP-4 | Registry entrega peças e referência de montagem | AC-4.1, AC-4.2 | 3 | must |
| CAP-5 | Blocks no formato de um arquivo com `Doc` gerada e JSDoc, auditados como exemplos por domínio | AC-2.1, AC-2.3, AC-4.2 | 4 | must |
| CAP-6 | Templates por domínio com decomposição de cima para baixo | AC-2.3 | 5 | should (proposed) |
| CAP-7 | Prompt de montagem fornecido pelo Storybook e loop de evals | AC-2.3, AC-5.1 | 2 a 6 (proposed) | must |

## 6. Fora do escopo

- Mudar código de produto na Fase 0: ela só altera `AGENTS.md`, a skill `storybook-write` e `.specs/`.
- Tradução da doc além de inglês (stories, código) e português (specs, decisões).
- Um gerador de código próprio: quem monta é o agente, guiado pela doc.
- Upgrade do Storybook para o 11 antes da Fase 6 (dono, 2026-12-01; ver `design.md` §7).

## 7. Rastreabilidade

| AC | Capacidade | Verificação |
| --- | --- | --- |
| AC-1.1, AC-1.2 | CAP-1 | leitura dos três arquivos; DC1 e DC2 do plano |
| AC-2.1, AC-2.2 | CAP-2 | Storybook MCP e `story:source` contra um componente migrado |
| AC-2.3 | CAP-7 | Fase 6 |
| AC-3.1, AC-3.2 | CAP-3 | checagem da Fase 2 (proposed) |
| AC-4.1, AC-4.2 | CAP-4 | teste do registry num consumidor de exemplo (proposed) |
| AC-5.1 | CAP-7 | Fase 6 |

## 8. Lacunas

- [GAP: taxa mínima de evals e tamanho do conjunto (OBJ-1) — decides: o dono]
- [GAP: quais domínios entram primeiro nas Fases 4 e 5 (LawTech, FinTech ou SaaS) — decides: o dono]
- [GAP: a referência de montagem chega ao consumidor como arquivo copiado, como saída do CLI ou como as duas coisas (Fase 3) — decides: o dono]
