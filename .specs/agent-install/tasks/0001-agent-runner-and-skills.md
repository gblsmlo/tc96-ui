---
capability: agent-install
plan: 0001
owner: dono
status: Approved (dono, 2026-12-04); as lacunas continuam esperando a decisão dele na fase que as usa
date: 2026-12-04
issue: none
inputs: packages/registry/src/cli.ts; packages/registry/src/build-registry.ts; scripts/assembly-prompt.ts; scripts/pack-check.ts; gblsmlo/tc96-claude#37 (skill block-install); `claude --help` 2.1.332
---

### Pedido

`tc96 add <items> --agent claude` instala o block e chama o runner do Claude, que executa uma skill guardada em `packages/skills`. A primeira skill é a `block-install` de [gblsmlo/tc96-claude#37](https://github.com/gblsmlo/tc96-claude/pull/37), sem citar o Storybook. O comando segue o padrão de opções que a CLI já tem (dono, 2026-12-04).

### O que existe hoje

| Fato | Fonte |
| --- | --- |
| O `add` lê `--cwd`, `--registry-dir` e `--theme` como opções com valor; qualquer outra opção falha com `Unsupported option` | `packages/registry/src/cli.ts:147-176` |
| A ajuda tem um bloco `Usage:` por modo do comando, com a lista de nomes no fim (`Themes: ...`) | `packages/registry/src/cli.ts:60-105` |
| O pacote publicado leva só `cli.js`, `registry`, `README.md` e `LICENSE` | `packages/registry/src/build-registry.ts:380` |
| O prompt de montagem de um block só existe no script `bun run assembly:prompt`, que lê as stories de `apps/storybook/src` | `scripts/assembly-prompt.ts:23`, `:663` |
| O registry leva a montagem só dos patterns (`assemblies`); um block não leva nada | `packages/registry/src/build-registry.ts:252` |
| A skill do PR 37 manda rodar `bun run assembly:prompt <item> --cwd <consumer>` num checkout do tc96-ui e cita `scripts/assembly-prompt.ts` | `SKILL.md` do PR, Step 2 e Step 6 |
| O `SKILL.md` do PR não cita Storybook. As citações estão em `references/media-panel.md:20` ("story fixture") e `evals/README.md:18` ("Storybook") | grep no branch `feat/block-install-skill` |
| O prompt gerado cita a story: "The tc96-ui story `...`" | `scripts/assembly-prompt.ts:900` |
| O `claude` aceita o prompt como argumento, `-p` para rodar sem terminal, `--plugin-dir <path>` para carregar um plugin só naquela sessão e `--permission-mode` | `claude --help` |
| `packages/skills` não existe; o workspace já inclui `packages/*` | `ls packages`, `package.json:6-9` |

Consequência: a skill como está no PR não roda no consumidor que só tem a CLI publicada, porque depende de um checkout do tc96-ui. A Fase 2 resolve isso antes do runner.

### Decisões

Aprovadas pelo dono em 2026-12-04, com o plano.

- **Opção:** `--agent <name>`, no mesmo formato de `--theme <name>`: valor obrigatório, nome desconhecido falha listando os nomes aceitos, e a ajuda ganha um bloco `Usage: tc96 add --agent <name> [options] [items...]` com a linha `Agents: claude`.
- **Itens:** o comando continua `tc96 add <items...>`; o `block` do pedido é o nome do item (`login-6`). Não nasce um subcomando `block`.
- **Runners como dados:** um arquivo `packages/registry/src/agent.ts` com uma tabela por agente (`claude` primeiro): o executável, como recebe a skill e como recebe o pedido. Um agente novo é uma linha na tabela, sem mexer em `cli.ts`.
- **Quem instala:** com `--agent`, a CLI não grava arquivos. Ela valida os itens e o `components.json`, inicia o runner na pasta do consumidor e a skill roda o `tc96 add` (ensaio, instalação, migração da cópia antiga). Motivo: a skill precisa ler o consumidor antes de instalar e decidir entre `--overwrite` e `--yes` arquivo a arquivo.
- **Como a skill chega ao Claude:** `claude --plugin-dir <pasta de skills dentro do pacote da CLI>`. Nada é copiado para o repo do consumidor. Alternativa rejeitada: copiar para `.claude/skills/` do consumidor, que deixa um arquivo a mais para ele manter.
- **Prompt de montagem pela CLI:** `tc96 add <item> --prompt` imprime o prompt com os aliases do consumidor e não grava nada, ao lado de `--dry-run`, `--view` e `--diff`. A skill troca `bun run assembly:prompt` por esse comando.
- **Sem Storybook no que o consumidor lê:** a skill, as referências e o prompt entregue pela CLI dizem "reference" ou "reference code", nunca "story" ou "Storybook". O `bun run assembly:prompt` interno do repo fica como está.

### Fases

| Fase | Objetivo | Depende de |
| --- | --- | --- |
| 1 | `packages/skills` com a `block-install` | — |
| 2 | O registry leva o prompt de cada block; `tc96 add --prompt` | — |
| 3 | `--agent <name>` e o runner do Claude | 1, 2 |
| 4 | Pacote, docs e prova num consumidor | 3 |

As Fases 1 e 2 podem correr em paralelo: uma só cria `packages/skills`, a outra só mexe em `packages/registry` e `scripts/`.

### Fase 1 — `packages/skills`

| Tarefa | Entrega | Pronto quando |
| --- | --- | --- |
| T1.1 | `packages/skills/` como plugin: `.claude-plugin/plugin.json`, `skills/block-install/SKILL.md`, `references/checklist.md`, `references/media-panel.md`, `evals/`, mais `package.json` (`@tc96/skills`, privado) e `AGENTS.md` | a pasta carrega com `claude --plugin-dir packages/skills` e a skill aparece |
| T1.2 | Texto da skill sem dependência de checkout: `tc96 add <item> --prompt` no lugar de `bun run assembly:prompt`; "Prompt gaps" aponta para uma issue do tc96-ui, não para `scripts/assembly-prompt.ts`; a entrada "tc96-ui checkout" sai da tabela de entradas | grep por `assembly:prompt`, `scripts/`, `dist/cli` e `<tc96-ui>` em `packages/skills/skills`, fora de `evals/`, volta vazio; os evals podem construir a CLI de um checkout, porque pontuam uma versão ainda não publicada |
| T1.3 | Nenhuma citação a Storybook: `media-panel.md:20` e `evals/README.md:18` reescritos | grep sem distinção de maiúsculas por `storybook`, `story` e `stories` em `packages/skills` volta vazio |
| T1.4 | Checagem `bun run skills:check` (`scripts/check-skills.ts`), que também exige `name`, `description` e `version` no `plugin.json`: frontmatter com `name` e `description`, links relativos existentes e as duas buscas de T1.2 e T1.3; entra em `bun run check` | o script falha quando uma citação volta |

Situação em 2026-12-04: T1.1 a T1.4 feitas na branch `feat/skills-package`. O plugin se chama `tc96-ui` (proposed), para não colidir com o plugin `tc96` do tc96-claude; `claude --plugin-dir packages/skills plugin details tc96-ui` lista a skill `block-install`. O texto da skill já usa `tc96 add <item> --prompt`, que só existe depois da Fase 2.

### Fase 2 — Prompt de montagem na CLI

| Tarefa | Entrega | Pronto quando |
| --- | --- | --- |
| T2.1 | `build-registry.ts` grava o prompt de cada block no item do registry, com os aliases padrão, reaproveitando `buildPrompt` | `dist/registry/login-6.json` tem o prompt; `bun run build` falha quando um block não gera prompt |
| T2.2 | Em `buildPrompt`, o texto que vai para o consumidor não cita a story (`assembly-prompt.ts:900`); a mesma frase de `assembly.ts:27` (`ASSEMBLY.md`) segue a regra | teste em `assembly.test.ts` e no teste do prompt: a saída não contém `story` |
| T2.3 | `tc96 add <item> --prompt`: imprime o prompt reescrito com os aliases do `components.json` do consumidor, como os arquivos instalados; não grava | teste em `cli.test.ts`: saída com o alias do consumidor, nenhum arquivo criado |
| T2.4 | A saída de `--prompt` bate com a de `bun run assembly:prompt <item> --cwd <consumer>`, fora a frase da referência | teste que compara as duas para um block |

### Fase 3 — `--agent <name>`

| Tarefa | Entrega | Pronto quando |
| --- | --- | --- |
| T3.1 | `agent.ts`: tabela de agentes e a função que monta o comando (`claude --plugin-dir <skills> "<pedido com a skill e os itens>"`), rodando na pasta do consumidor com o terminal herdado | teste unitário do comando montado, sem iniciar processo |
| T3.2 | `cli.ts`: `--agent` lido com valor; nome desconhecido, item que não é block e `--agent` junto de `--dry-run`, `--view`, `--diff` ou `--prompt` falham com mensagem clara | testes em `cli.test.ts` para cada erro |
| T3.3 | Executável ausente: a CLI diz que o `claude` não está no PATH e como instalar, e sai com código 1 sem gravar nada | teste com PATH vazio |
| T3.4 | Teste de ponta a ponta com um `claude` falso no PATH que grava os argumentos recebidos | os argumentos têm `--plugin-dir`, a skill e os itens; o código de saída do runner vira o da CLI |
| T3.5 | Ajuda com o bloco `Usage: tc96 add --agent <name>` e a linha `Agents: claude` | teste da ajuda atualizado |

### Fase 4 — Pacote, docs e prova

| Tarefa | Entrega | Pronto quando |
| --- | --- | --- |
| T4.1 | `build-registry.ts` copia `packages/skills` (sem `evals/`) para `dist/cli/skills` e inclui `skills` em `files` | `bun run pack:check` exige `skills/skills/block-install/SKILL.md` e recusa `evals` |
| T4.2 | Docs: `apps/docs/content/docs/cli.mdx`, `README.md`, `docs/architecture/installation-contract.md` e o `AGENTS.md` raiz (Layout e Commands) | `bun run docs:build` passa |
| T4.3 | Prova: os dois casos de `evals/` (lemind e tc96-mono) rodados por `tc96 add login-6 signup-6 reset-password-6 magic-link-6 --agent claude`, com a CLI construída localmente | nota acima de 90% nos 18 itens do checklist, registrada em `evals/README.md` |
| T4.4 | ADR do runner de agente na CLI (`.specs/adr/0013-agent-runner.md`) | Accepted pelo dono |

### Verificação por fase

- Fases 1 a 3: Biome nos arquivos tocados, `bun run typecheck`, `bun test packages/registry/src` e `bun run test:boundaries`.
- Fase 4: `bun run build`, `bun run pack:check` e `bun run test:consumer:registry`.
- O gate completo (`bun run check`) fica para a CI.

### Lacunas

- [GAP: o runner abre uma sessão interativa do Claude ou roda sem terminal (`-p`) e devolve o relatório? Proposta: interativa quando há terminal, erro pedindo terminal quando não há — decides: o dono]
- [GAP: modo de permissão passado ao `claude`. Proposta: nenhum, vale o que o usuário já configurou — decides: o dono]
- [GAP: `--agent` vale só para blocks ou também para patterns? A descrição da skill fala em "block or pattern", mas os casos provados são só de blocks. Proposta: só blocks agora — decides: o dono]
- [GAP: destino do PR 37 no tc96-claude depois que a skill mora aqui: fechar, ou manter lá uma cópia que aponta para cá — decides: o dono]
- [GAP: `evals/` ficam em `packages/skills` (fora do pacote publicado) ou continuam só no tc96-claude — decides: o dono]
- [GAP: nome da capacidade (`agent-install`) e da opção de prompt (`--prompt`) — decides: o dono]
