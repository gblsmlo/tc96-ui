# Locales: plano para cobrir 100% dos textos e migrar os consumidores

- **Status:** aprovado pelo dono em 2026-12-30, com provider; em execução
- **Decisão:** [ADR 0045](../adr/0045-locales.md)
- **Date:** 2026-12-30
- **Origin:** pedido do dono em 2026-12-30: locales com 100% de cobertura, absorvendo o vocabulário, com a migração do setup dos consumidores
- **Consumers:** `lemind` (o que mais importa) e `finple` (o modelo de estrutura)

## Meta

O app escolhe um idioma uma vez e todo texto da biblioteca aparece nele, inclusive nomes acessíveis. O app só escreve as palavras do produto dele.

## Fatos medidos

| Fato | Fonte |
| --- | --- |
| O vocabulário tem inglês e português no mesmo arquivo, com ícones e tons: 1.088 linhas | `packages/core/src/vocabulary.ts` |
| Quem importa um rótulo em inglês leva 2,5 KB em gzip; os dois idiomas são 4,2 KB | `bun build --minify`, 2026-12-30 |
| `Collection` e `Activity` importam os dois idiomas e escolhem pelo início da tag `locale` | `resolve-collection-texts.ts:176`, `activity-schema.ts:332` |
| O calendário importa o português sempre, e só conhece esse idioma além do inglês | `properties/lib/calendar-locale.ts` |
| Textos em objetos de rótulos, em contagem aproximada: 435 no core (os dois idiomas), 478 em patterns, 4.733 em blocks | varredura da AST, 2026-12-30 |
| Textos fixos no componente, fora desses objetos: 10 em primitives, 56 em patterns, 125 em blocks. Inclui falsos positivos | a mesma varredura |
| O português dos blocks já existe, mas só no Storybook: 286 arquivos, 6.389 linhas, 49 KB em gzip, e um dicionário de 1.068 entradas | `apps/storybook/src/**/*texts*`, `config/dictionary.ts` |
| O `lemind` reescreve esses textos à mão: 18 arquivos, 1.775 linhas | `origin/main` `5ec84d48f` |
| O `lemind` reescreveu `propertyLabelsPtBr`, que `@tc96/ui` já publica como `ptBRPropertyLabels` | `packages/ui/src/shared/property-labels-pt-br` do `lemind` |
| O Storybook (`toPtBr`) e o `lemind` (`withSchemaTexts`) traduzem schemas usando o texto em inglês como chave. Se o inglês muda, a tradução some sem erro | `config/translate.ts`, `schema-texts.ts` |
| O `finple` ainda usa cópias do kit, sem depender de `@tc96/ui` | `origin/main` `fdb2bd3` |

## O que o harness documenta

Lido em `tc96-claude`, `415a905`.

| Regra | O que diz | Efeito aqui |
| --- | --- | --- |
| `feature-architecture.md` § 4 e § 7 | `packages/vocabulary` guarda o texto do produto e o locale, na camada genérica | continua no app; não vira cópia dos textos da biblioteca |
| `ARCH-09` | a camada genérica não conhece capacidade | os locales só têm palavras da interface e dos blocks |
| `ARCH-APP-10` | a tela lê as palavras do vocabulário, nunca escreve no componente | a mesma regra vale para o kit |
| `ZOD-ERROR-05` | o idioma do Zod entra por `z.config(z.locales.<nome>())` | o app faz isso no mesmo ponto do setup |
| `react-performance`, exemplos | um arquivo por idioma, em `locales/`, com import estático | um caminho público por idioma |

**Lacuna:** o harness não tem regra sobre locales de uma biblioteca de UI, nem sobre cobertura de tradução. A fase 5 propõe o texto lá.

## Referências externas

- [Ant Design](https://ant.design/docs/react/i18n): provider global, um arquivo por idioma, inglês por padrão.
- [MUI](https://mui.com/material-ui/guides/localization/): o locale entra pelo tema, inglês por padrão.
- [React Aria](https://react-aria.adobe.com/quality#internationalization): provider com o locale.
- [DayPicker](https://daypicker.dev/localization/changing-locale): prop `locale`, um módulo por idioma.

## Desenho

### Estrutura

```
packages/
├── core/src/
│   ├── vocabulary.ts            chaves, categorias, ícones e tons; nenhum texto
│   └── locales/
│       ├── types.ts             VocabularyLabels
│       └── en.ts                as palavras em inglês, o padrão da biblioteca
├── patterns/src/<pattern>/      o texto padrão em inglês continua ao lado do componente
├── blocks/src/<…>/labels.ts     o mesmo
└── locales/src/                 pacote novo, depois de blocks na ordem das camadas
    ├── en/                      só reexporta os padrões
    └── pt-BR/
        ├── index.ts             ptBR: tag, vocabulary, primitives, patterns
        ├── vocabulary.ts        sai de core/vocabulary.ts
        ├── patterns/<pattern>.ts
        └── blocks/<category>/<group>/<block>.ts
```

- **Direção:** `locales` importa só tipos de patterns e blocks. Nenhum componente importa `locales`, então não há ciclo.
- **Idioma novo:** uma pasta nova. O TypeScript lista o que falta.
- **Por que o inglês fica no componente:** é o padrão quando nada é passado, e sai junto com ele.

### O que o consumidor importa

| Import | Contém |
| --- | --- |
| `@tc96/ui/locales/pt-BR` | vocabulário, primitives e patterns |
| `@tc96/ui/locales/pt-BR/blocks/<entrada>` | os textos dos blocks da entrada de mesmo nome em `web/blocks` |

### Setup no app

```tsx
import { ptBR } from '@tc96/ui/locales/pt-BR'

<LocaleProvider locale={ptBR}>{children}</LocaleProvider>
```

```tsx
import { Tasks1, tasks1Definition } from '@tc96/ui/web/blocks/data'
import { withTexts } from '@tc96/ui/core'
import { tasks1Texts } from '@tc96/ui/locales/pt-BR/blocks/data'

const definition = withTexts(tasks1Definition, tasks1Texts)
```

- **Precedência:** prop, depois provider, depois inglês.
- **A tag `locale` só formata** data, número e dinheiro. Ela deixa de escolher as palavras, e sem a prop vem do provider.
- **O componente continua sem conhecer idioma:** recebe strings, da prop ou do provider.
- **Blocks não entram no provider:** todos juntos somam cerca de 49 KB em gzip, e uma tela usa poucos.
- **Schemas** são traduzidos pelo id do campo, com tipo, nunca pelo texto em inglês.

### Onde fica cada palavra

| Palavra | Lugar |
| --- | --- |
| da biblioteca | `@tc96/ui/locales/<idioma>` |
| do produto, comum às telas | `apps/<app>/src/config/vocabulary.ts` |
| de uma capacidade | `features/<c>/config/vocabulary.ts` |
| data, prazo e tag do idioma, comuns aos apps | `packages/vocabulary` do app |

## O que é 100%

| Garantia | Como se prova |
| --- | --- |
| Todo texto padrão tem entrada em cada idioma | tipo completo, sem `Partial`, e teste que compara as chaves |
| Nenhum texto visível fixo no componente | extensão do `vocabulary:check`, com o número caindo até zero |
| Nenhum texto escapa na tela | stories com um idioma falso, que marca cada palavra; o que aparecer sem marca falhou |
| Nada ficou em inglês por engano | teste que acusa valor igual ao inglês, com lista de exceções como "Status" |
| Nenhum componente importa outro idioma | lint de import |

A cobertura é da biblioteca. O produto de cada app fica fora da conta.

## Fases

| Fase | Entrega | Pronta quando |
| --- | --- | --- |
| 0. Inventário e ADR | contagem exata por componente, decisões abaixo em um ADR, tamanho da base em português | cada texto tem dono e destino |
| 1. Base | divisão do vocabulário, pacote `locales`, provider, primitives e patterns em português; `Collection`, `Activity` e calendário param de escolher idioma | patterns em 100% e a primeira carga medida antes e depois |
| 2. Blocks publicados | Auth, Records, Data, Dashboards, Widgets, Chat Init e Flow; textos saem do Storybook; schema traduzido por id | essas entradas em 100% |
| 3. Setup do Storybook | as stories leem `locales`; saem `dictionary.ts`, `translate.ts` e os arquivos de textos migrados | nenhum português duplicado no Storybook |
| 4. Lemind | provider na raiz; saem os textos que a biblioteca cobre; ficam só as palavras do produto | telas conferidas e nenhum texto da biblioteca reescrito |
| 5. Restante | outros blocks, native, `finple`, CLI, guias e a proposta de regra em `tc96-claude` | a checagem de 100% bloqueia o CI |

- As fases 0 e 1 vêm antes de tudo. Depois da 2, a 3 e a 4 podem correr juntas.
- A fase 2 foi em um PR só, e não em um por categoria: os textos comuns (`records/shared`, `widgets/shared`, `auth/shared`) mudam junto com todas elas, e um PR por categoria deixaria os do meio sem compilar.

### Situação

| Fase | Situação em 2026-12-30 |
| --- | --- |
| 0 e 1 | PR aberto: `feat/locales-foundation` |
| 2 | PR aberto: `feat/locales-blocks`, com todos os blocks, inclusive os que só o CLI instala |
| 3 | PR aberto: `feat/locales-storybook` |
| 4 | pronta em uma branch do `lemind`, testada com o pacote gerado localmente; só entra depois da publicação da versão |
| 5 | trava no CI, native, CLI e guias no mesmo PR da fase 3; `finple` espera trocar a cópia do kit pelo pacote; a regra para `tc96-claude` está abaixo, para o dono decidir |

### A trava de 100%

| O que ela pega | Onde |
| --- | --- |
| texto escrito dentro de um componente, sem prop nem provider | `vocabulary:check` (`scripts/fixed-texts.ts`), em primitives, patterns, blocks e native |
| texto em inglês de primitive ou pattern fora do provider | `packages/locales/src/locales.test.ts` |
| idioma sem um texto do inglês, com um a mais, com outro marcador ou ainda em inglês | tipos e `locales.test.ts` |
| block com texto sem português | `packages/locales/src/blocks.test.ts` |

### Regra proposta para `tc96-claude`

Em `feature-architecture.md` § 7, junto de `ARCH-APP-10`:

> **`ARCH-APP-xx` The app never translates its UI library.** The library publishes its texts by language. The app picks the language once, at the root, and `packages/vocabulary` holds only the words of the product. A text of the library that is missing or wrong is fixed in the library.

## Migração dos consumidores

| Hoje | Depois |
| --- | --- |
| `ptBRVocabularyLabels` de `@tc96/ui/core` | `ptBR.vocabulary` de `@tc96/ui/locales/pt-BR` |
| `ptBRPropertyLabels` | `ptBR.patterns.properties`, já aplicado pelo provider |
| `<Collection locale="pt-BR">` traduz e formata | o provider traduz; `locale` só formata |
| `propertyLabelsPtBr`, `richTextLabelsPtBr`, `recordSinglePtBr` do `lemind` | apagados |
| `withSchemaTexts(schema, texts)` do `lemind` | textos por id, vindos de `locales` |
| `*-collection-texts.ts` do `lemind` | só o que difere da biblioteca, por cima dela |

- **É breaking change.** Pelo ADR 0044 (D4 e D5): changeset `minor`, sem apelido, com antes e depois no guia de migração.
- **O erro silencioso é a tag:** quem usa `Collection` com `locale="pt-BR"` e não puser o provider passa a ver inglês, sem erro de compilação. O guia abre com isso, e a fase 4 confere tela por tela.
- **`finple`** primeiro precisa trocar a cópia do kit pelo pacote. Essa troca não é deste plano.
- **Blocks copiados pelo CLI** importam os textos do pacote; o CLI não copia arquivo de idioma.

## Riscos

| Risco | Cuidado |
| --- | --- |
| A primeira carga cresce com a base em português | medir na fase 0; se pesar, separar os textos do editor e do fluxo |
| O português do Storybook foi escrito para exemplos | revisar contra o que o `lemind` já usa antes de publicar |
| O `lemind` tem trabalho aberto na atualização para a 0.47 | a fase 4 começa depois dela |

## Decisões tomadas

| # | Decisão | Escolha |
| --- | --- | --- |
| 1 | Provider ou só props | provider para primitives e patterns, import para blocks (dono, 2026-12-30) |
| 2 | Idiomas da primeira versão | inglês e pt-BR, os que já existem |
| 3 | Nome no app | `vocabulary` para o produto, como no harness, e `locales` só na biblioteca |
| 4 | Biblioteca de i18n | nenhuma ([ADR 0045](../adr/0045-locales.md), D10) |

## Inventário

Textos padrão fora de blocks, contados em 2026-12-30.

| Camada | O que existe |
| --- | --- |
| Primitives | 10 nomes acessíveis fixos em `combobox`, `dialog`, `drawer`, `sheet`, `pagination`, `spinner` e `toast`, mais "Previous" e "Next" |
| Patterns, em objetos | vocabulário de `collection`, `activity`, `properties`, `record-group`, `record-preview`, `record-properties`, `rich-text-editor`, `flow`, `navbar`, `app-shell`, `header-shared`, `calendar-view`, `checklist`, `data-grid`, `data-table`, `widgets` |
| Patterns, em valor padrão de prop | 37, em `action-bar`, `checklist`, `collection-toolbar`, `collection`, `data-grid`, `data-table`, `kanban`, `rich-text-editor`, `widgets` |
| Patterns, em template | 3, em `kanban` |
| Blocks publicados | 28 definições, 57 schemas e os `labels` de Auth, Dashboards, Widgets, Chat Init e Flow |
| Blocks, fixos no componente | 5: "Notes", "Write about…" (dois), "View less" e "People" |

## Não verificado

- O peso da base com os patterns em português.
- Textos do native: a varredura misturou componentes e exemplos.
