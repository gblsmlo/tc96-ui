# 0044. Blocks são publicados em `@tc96/ui`, categoria por categoria, começando por Auth e Records

- **Status:** Superseded by [ADR 0046](0046-blocks-as-reference.md), que acaba com a entrega em etapas; vale para os blocks publicados até cada um sair. Antes: Accepted (dono, na conversa de 2026-12-30: "Siga o plano", em resposta ao texto com o wrapper montado na feature)
- **Date:** 2026-12-29
- **Origin:** pedido do dono em 2026-12-29: o consumidor se afasta do que é definido aqui, lints e testes dos blocks pegam no monorepo dele, e o agent confunde criar um componente com usar a UI que existe
- **Amends:** [ADR 0016](0016-multiplatform-package.md), em D4 (os blocks eram só fonte copiada); [ADR 0019](0019-blocks-foundation.md), em D4 (o terceiro caminho era editar o arquivo) e D5 (quem responde a um nome antigo); [ADR 0043](0043-one-import-per-kind-of-record.md), no caminho longo, que o pacote não publica
- **Plano:** [`.specs/blocks-package/plan.md`](../blocks-package/plan.md)

## Context

| Força | Fonte |
| --- | --- |
| No `lemind`, dos 23 blocks de Auth e Records que as telas montam, 22 servem a uma capacidade só. O outro, o diálogo de agenda, serve a duas | `origin/main` `d6149ea65`, medida de 2026-12-30 |
| O kit do `lemind` já tem 20 peças próprias em `packages/ui/src/shared`: 7 servem a uma capacidade só e 2 não têm uso. Uma delas, `fees-widget`, importa um arquivo interno de um block | `origin/main` `d6149ea65`, medida de 2026-12-30 |
| No `finple`, o modelo de consumidor (dono, 2026-12-30), o kit só conhece apresentação. Quem traduz o dado da capacidade para o block é um componente da feature: `TasksView` recebe a página de tarefas e monta `Tasks` | `packages/ui/AGENTS.md` e `apps/admin/src/features/tasks/components/tasks-view.tsx`, `origin/main` `fdb2bd3` |
| No `lemind`, 43 de 404 arquivos não batem com nenhuma versão. Desses, 28 são versões antigas daqui, 7 são correções de lint ou de tipo e 8 têm mudança própria, 3 delas ainda a conferir na tela | `origin/main` `d6149ea65`; a lista está no plano |
| O CLI não guarda o que instalou, e a fase que criaria `tc96 status` e `tc96 update` foi fechada pelo dono | issues #780 a #783 |
| Um block tem 600 linhas na mediana, com o que ele importa; 3 dos 264 têm até 150 | `packages/blocks/src`, medida de 2026-12-29 |
| O empacotador descarta os blocks e as bibliotecas que o app não importa, porque o pacote declara `sideEffects` | medidas do plano; [webpack](https://webpack.js.org/guides/tree-shaking/), [Rolldown](https://rolldown.rs/in-depth/dead-code-elimination) |
| Primitives e patterns já são o pacote `@tc96/ui`, pelo mesmo motivo: a cópia perde a cara comum e não recebe correções | ADR 0016, em Alternatives |

## Decision

Um block passa a ser entregue como dependência, em `@tc96/ui/web/blocks/`. A troca é por categoria: Auth, Records e os grupos das rotas migradas (Tasks, Documents e Calendar de Data, e Chat Init de AI Agents) primeiro, com o `lemind` como consumidor do piloto. As outras continuam instaladas pelo CLI até a fase 5 do plano.

**Axis that decided it:** boundary

| Aspecto | Desenho |
| --- | --- |
| D1. Entradas | `web/blocks/auth`; `web/blocks/data`, uma só para a categoria (dono, 2026-12-30), com os grupos já publicados: Calendar, CRM, Documents, Finance, Legal e Tasks, e os próximos a cada onda; `web/blocks/dashboards` e `web/blocks/widgets`, do mesmo jeito, com Finance e com CRM e Finance. No `lemind` o JavaScript do admin deu 1.974 KB com ela e com uma entrada por grupo; em AI Agents e em Application, uma por grupo: `web/blocks/ai-agents/chat-init` e `web/blocks/application/flow`; e, em Records, uma por tipo: `web/blocks/records/record-dialog`, `record-group`, `record-preview`, `record-properties` e `record-single`. Não há entrada por block, nem `web/blocks`, e `@tc96/ui/web` não reexporta blocks |
| D2. O que o app escreve | Um wrapper com dados, textos e ações: as props do block, depois a definição ou o schema. O app não edita o block. O que falta vira prop, ou opção do pattern, aqui; enquanto não chega, o app compõe os patterns do pacote |
| D3. Onde o wrapper fica | Em `features/<c>/components` do app (dono, 2026-12-30). A API dele é a da capacidade: recebe o dado do contrato e devolve a intenção. O tipo de um block pode aparecer nos hooks e no `lib` da feature, mas não sai dela pelo `index.ts`. O kit do app (`packages/ui`) não tem componente de capacidade nem versão intermediária do block. Uma segunda capacidade que precise do mesmo wrapper usa o da dona, pelo `index.ts` dela. No kit ficam só o que não conhece capacidade e duas usam, como os textos em português dos patterns |
| D4. API pública | O nome de um block publicado, suas props, as chaves de `labels` e os ids do schema são API. Mudar ou tirar um deles é breaking change: um changeset `minor` enquanto a versão for menor que 1.0, e uma linha no guia de migração com o antes e o depois |
| D5. Nome antigo | Sem apelido, como no ADR 0019. No pacote quem acusa é o TypeScript, e o nome novo está no guia de migração |
| D6. Dependência pesada | Uma biblioteca pesada, como a do editor colaborativo, que só alguns blocks usam e que `@tc96/ui` ainda não tem vira peer opcional, com entrada própria. Uma leve é dependência comum. Uma entrada nunca mistura blocks com e sem peer opcional. Auth traz só `@tanstack/react-form`, como dependência comum; Records não traz nenhuma |
| D7. Durante o piloto | `tc96 add` continua instalando Auth e Records. Uma cópia já instalada não muda |

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| Continuar com a cópia | Mantém os três problemas da origem. No `lemind`, 8 de 404 arquivos têm mudança própria, então a liberdade da cópia custa e quase não é usada |
| Blocks só como documentação de como montar (proposta do dono) | Tira os lints, mas cada app remonta cerca de 600 linhas por block, e o resultado se afasta mais do que é definido aqui. Volta à mesa na fase 5 para os blocks que são quase só schema |
| Montar no kit do app um componente com a API da capacidade | O kit passaria a conhecer contrato, regra e texto de uma capacidade, contra `ARCH-09`. Com 22 de 23 blocks em uma capacidade só, seria uma camada a mais sem reuso, e o agent voltaria a ter dois lugares para procurar |
| Montar em `@tc96/ui` um block com a API da capacidade | A biblioteca não tem o contrato de nenhum app, e um block já recebe valores prontos (`BLOCK-28`) |
| Um pacote separado, `@tc96/blocks` | Duas versões para alinhar no consumidor, e o ADR 0016 já escolheu um pacote com entradas |
| Uma entrada por block | O tamanho medido é o mesmo do índice por tipo, e seriam 76 caminhos públicos a manter em Auth e Records |
| Uma entrada só, `web/blocks` | No build o tamanho é o mesmo, mas um `import()` dela juntou duas telas em uma parte de 647 KB, e o dev carrega todos os blocks |

## Consequences

- **Gains:**
  - o consumidor é igual ao daqui, por versão;
  - lint, formatador, cobertura e testes do monorepo não leem mais o block;
  - a instrução ao agent é uma: importar de `@tc96/ui`.
- **Costs:**
  - o app não muda um block sozinho; as 8 mudanças do `lemind` viram props, saem ou esperam;
  - renomear um block ou uma prop quebra a compilação do app que atualiza, e foram 9 versões entre 26 e 29 de dezembro;
  - enquanto durar o piloto, os blocks têm duas formas de entrega.
- **Verifiable invariants:**

| Invariante | Tipo | Como verificar |
| --- | --- | --- |
| As entradas publicadas são as de D1 | static | `bun run public-api:check`, com `docs/architecture/ui-package-exports.json` |
| `@tc96/ui/web` não exporta block | static (proposed) | o mesmo, na fase 1 |
| Importar um login ou um diálogo não traz `platejs`, `yjs` nem `@xyflow` | integration (proposed) | `bun run test:consumer:package`, na fase 1 |

## Not verified

- O tamanho no build do `lemind`: as medidas são de um app mínimo, com Vite 8.2.1 e Bun 1.5.0.
- webpack e Next.js, lidos só na documentação.

## Open questions

Nenhuma para o piloto. As outras categorias, o fim do registry e os blocks quase só schema são da fase 5.
