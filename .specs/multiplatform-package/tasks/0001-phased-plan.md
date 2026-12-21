---
capability: multiplatform-package
plan: 0001
owner: dono
status: Draft (2026-12-20); espera a aprovação do dono junto com o ADR 0016
date: 2026-12-20
issue: none
branch: docs/adr-0016-multiplatform-package (Fase 0); uma branch por fase depois (proposed)
inputs: .specs/adr/0016-multiplatform-package.md (Proposed); docs/architecture/tc96-ui.md; README.md; docs/cli.md; docs/consumers.md
---

### Inputs

| Arquivo | Situação |
| --- | --- |
| `.specs/adr/0016-multiplatform-package.md` | Proposed; D1 a D9 e quatro perguntas em aberto |
| `docs/architecture/tc96-ui.md` | decisão "sem biblioteca npm" (`:275`) e a linha da tabela de decisões (`:446`) |
| `README.md` | apresenta o tc96 como código copiado, não dependência (`:24`, `:36`) |
| `packages/ui/package.json` | o nome `@tc96/ui` já é de um pacote privado: a casca de symlinks e o `ui.manifest.json` |

Sete fases, de 0 a 6. Uma fase só começa quando o gate das fases de que ela depende passou. A divisão das variantes dos primitivos em arquivo próprio fica fora deste plano, por decisão do dono (2026-12-20). Gates e dependências além da Fase 0 são (proposed).

### Visão geral

| Fase | Objetivo | Depende de | Entradas do ADR |
| --- | --- | --- | --- |
| 0 | Decisões abertas e limpeza da documentação já desatualizada | — | — |
| 1 | `tokens` gerados de `packages/themes` | 0 | D2 |
| 2 | `core` sem DOM, com a regra de fronteira | 0 | D3, D6 |
| 3 | Build e publicação de `tokens`, `core` e `web` | 1, 2 | D1, D4, D7, D8 |
| 4 | Consumidores e CLI no modelo de pacote; documentação reescrita | 3 | D1 |
| 5 | Piloto `native` | 3 | D5, D9 |
| 6 | Expansão do `native` | 5 | D5 |

As Fases 1 e 2 podem correr em paralelo: uma mexe em `packages/themes`, a outra no código sem React. As Fases 4 e 5 também, depois da 3.

### Por onde começar

1. Dono responde as quatro perguntas em aberto do ADR 0016 (T0.1). Sem a resposta sobre quais camadas entram em `web`, não dá para saber quais documentos saem.
2. ADR 0016 responde ao motivo da decisão antiga (T0.2): `tc96-ui.md:275` diz que um pacote compilado não consegue importar o COSS do consumidor. No novo modelo o consumidor usa os primitivos do pacote, não os dele.
3. Decidir o destino do pacote privado `packages/ui`, que ocupa o nome `@tc96/ui` (T0.3).
4. Retirar ou corrigir os documentos que já estão desatualizados hoje, antes de qualquer código (T0.4).
5. Com o ADR aceito, marcar como substituídas as passagens de `tc96-ui.md` que ele troca (T0.5).

### Fase 0 — Decisões abertas e limpeza da documentação

Guard-rail: nenhum código de produto muda; só `.specs/`, `docs/` e `README.md`.

| Tarefa | Entrega | Pronto quando |
| --- | --- | --- |
| T0.1 | Respostas do dono às perguntas em aberto do ADR 0016: camadas em `web`, nome `core`, formato dos tokens, repositório privado | DC1 |
| T0.2 | ADR 0016 com uma linha em Context sobre `tc96-ui.md:275` e o que muda no novo modelo | DC2 |
| T0.3 | Destino de `packages/ui` decidido: remover a casca de symlinks e mover o `ui.manifest.json`, ou renomear o pacote (proposed: remover) | DC3 |
| T0.4 | Documentos já desatualizados tratados (tabela "Documentação" abaixo, linhas da Fase 0) | DC4 |
| T0.5 | Com o ADR aceito: `tc96-ui.md:3`, `:275` e `:446` marcados como substituídos, com link para o ADR 0016 | DC5 |

Gate da Fase 0:

- DC1 — as quatro perguntas têm resposta registrada no ADR 0016.
- DC2 — o ADR cita `tc96-ui.md:275` e diz por que o motivo não vale mais.
- DC3 — a decisão sobre `packages/ui` está no ADR 0016 ou neste plano.
- DC4 — nenhum documento da Fase 0 na tabela "Documentação" descreve o layout de antes do ADR 0015 como atual.
- DC5 — ADR 0016 com status Accepted; as três passagens de `tc96-ui.md` apontam para ele.

### Fase 1 — `tokens` gerados de `packages/themes`

- Gerar de cada preset de `packages/themes` as variáveis CSS e um objeto JS com os mesmos valores.
- O CSS do exemplo passa a vir do arquivo gerado; `themes:check` reprova quando ele está velho (já existe para os presets, ADR 0011).
- Decidir se `tc96 add --theme` continua, ou se o tema passa a vir só do pacote (proposed: continua até a Fase 4).

Gate: a web renderiza igual nas stories de `Foundations` antes e depois; `themes:check` verde.

### Fase 2 — `core` sem DOM, com a regra de fronteira

- Definir o conteúdo de `core` a partir de `@tc96/core`, que já é código sem React (resposta de T0.1 sobre o nome).
- Regra de lint: `core` não importa `primitives`, `patterns`, `blocks` nem `react-dom`.
- `tsc` de `core` com `lib` sem `dom`.

Gate: a regra de lint e o `tsc` sem `dom` rodam em `bun run check` e passam.

### Fase 3 — Build e publicação de `tokens`, `core` e `web`

- Voltar a ter build do pacote: hoje "o build da biblioteca foi removido" e o `pack:check` confere só o CLI (`tc96-ui.md:275`).
- `exports` das quatro entradas, sem nada na raiz; `sideEffects: ["*.css"]`; `react` como peer e `react-native` como peer opcional.
- `styles.css` gerado para apps sem Tailwind.
- changesets para versão e changelog.
- App de exemplo no CI que instala o tarball de `bun pm pack` e compila (INV-4).
- `public-api:check` passa a conferir também as entradas publicadas.

Gate: a primeira versão publicada instala e compila num app fora do monorepo; INV-1, INV-3 e INV-4 do ADR passam.

### Fase 4 — Consumidores e CLI no modelo de pacote

- `apps/example`, `apps/storybook` e `apps/docs` importam de `@tc96/ui/web` as camadas que entraram no pacote.
- O CLI para de instalar o que o pacote entrega (hoje instala os componentes de `ui` de `registry/ui/<item>.json`); continua com o que T0.1 deixar no CLI.
- Guia de migração para quem já tem as cópias: trocar os imports e apagar os arquivos copiados.
- Reescrever ou retirar os documentos da tabela "Documentação", linhas da Fase 4.

Gate: nenhum documento da Fase 4 apresenta o código copiado como o único caminho para as camadas que estão no pacote; o CLI recusa instalar uma camada publicada.

### Fase 5 — Piloto `native`

- Entrada `native` com Button, Text, Input, Checkbox e Card, sobre rn-primitives e Uniwind.
- App Expo SDK 54 de teste, com os mesmos tokens.
- Jest com `@react-native/jest-preset` e React Native Testing Library, só para `native`.
- Regra de lint: `native` não importa `web` (INV-2).

Gate: os cinco componentes rodam no app de teste; o dono decide entre Uniwind e `StyleSheet`.

### Fase 6 — Expansão do `native`

- Os demais componentes, pelos que os apps mobile usam primeiro.
- Storybook para React Native e uma página por componente na documentação.

Gate: cada componente `native` tem teste e história.

### Documentação

O que fica desatualizado e o que fazer. "Fase 0" é o que já está desatualizado hoje, independente do ADR.

| Documento | O que fica errado | Ação (proposed) | Fase |
| --- | --- | --- | --- |
| `docs/architecture/installation-contract.md` | descreve todas as camadas num `@tc96/ui` só (`:5`), layout anterior ao ADR 0015 | reescrever para os pacotes atuais; na Fase 4, tirar a instalação de `ui` pelo CLI | 0 e 4 |
| `docs/architecture/public-api-baseline.md` | inventário da 0.1.0 com imports que já não existem (`:3`) | manter como registro histórico, com uma linha no topo dizendo isso: o ADR 0009 o cita como fonte | 0 |
| `docs/architecture/tc96-ui.md` | "sem biblioteca npm" (`:3`, `:275`, `:446`); "o tc96 não distribui UI" (`:261`) | marcar como substituído, com link para o ADR 0016; não apagar o histórico | 0 (T0.5) |
| `README.md` | "You do not add it as a dependency" (`:24`); "Source, not a dependency" (`:36`) | reescrever a apresentação e o "Why" para o pacote | 4 |
| `docs/consumers.md` | consumidor é "o monorepo que recebe o fonte" (`:3`); seção `ui components` (`:177`) | reescrever para instalar o pacote; tirar `ui components` se os primitivos saírem do CLI | 4 |
| `docs/cli.md` | o CLI instala componentes, patterns, blocks e temas como fonte (`:3`); "Updating" por `--diff` (`:98`) | reduzir ao que continua no CLI depois de T0.1; retirar se nada ficar | 4 |
| `docs/install-with-ai-agent.md` | prompts para instalar patterns e blocks pelo CLI | manter só os prompts das camadas que continuam no CLI | 4 |
| `apps/docs/content/docs/installation.mdx`, `cli.mdx`, `index.mdx` | instalação só pelo CLI (`installation.mdx:103`, `:146`) | reescrever junto com `docs/consumers.md` e `docs/cli.md` | 4 |
| `apps/storybook/src/introduction.mdx` | "copies React patterns as source" (`:7`) | reescrever a introdução | 4 |
| `packages/skills/skills/block-write`, `template-assembly` | instalação por `tc96 add` | manter se os blocks continuarem no CLI (T0.1); senão, trocar para import do pacote | 4 |
| `AGENTS.md` dos pacotes que entram em `web` | descrevem a distribuição pelo registry | atualizar a seção de distribuição de cada um | 4 |
