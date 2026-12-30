# 0041. Records se organiza pelo tipo, sem cópias e a partir de schema

- **Status:** Accepted (dono, na conversa de 2026-12-29: "levar para dentro de ou record group, record preview ou record dialog. Ou seja, records e também o record single" e "a gente não deve escrever à mão nenhum record group, nenhum record dialog")
- **Date:** 2026-12-29
- **Origin:** pedido do dono em 2026-12-29
- **Supersedes:** [ADR 0028](0028-short-record-dialog-pages.md) e [ADR 0030](0030-one-records-page-per-subject.md)

## Context

| Força | Fonte |
| --- | --- |
| Os blocks de um registro ficavam espalhados por assunto: CRM, Finance, Legal, Tasks | `title` das stories de `apps/storybook/src/blocks/records/` antes desta mudança |
| `record-group-<assunto>` já dividia uma página, `Record Group` | `BLOCK-05`, versão 2.11.0 |
| O mesmo grupo tinha mais de uma cópia: o registro (ID e datas), os documentos, o processo e as propriedades | `records/record-preview/shared/record-group/` e `records/shared/record-single/schemas.ts` antes desta mudança |
| Os seis `record-properties-<assunto>-1` tinham um schema próprio, diferente do que a página do mesmo registro usava | `packages/registry/src/catalog.ts` antes desta mudança |
| Contatos, leads e dois de finanças montavam o diálogo à mão | `packages/blocks/src/AGENTS.md` antes desta mudança |

## Decision

- **D1.** Records tem uma página por tipo: `Record Group`, `Record Properties`, `Record Preview`, `Record Dialog` e `Record Single`. O nome do block não muda: `RecordSingleCrm1` fica em `Record Single`. O editor de texto sai de Records, pelo [ADR 0042](0042-content-editors-in-application.md).
- **D2.** Um grupo de registro tem um schema só, em `records/shared/record-group/`. Preview, página e block importam dali.
- **D3.** As propriedades aparecem em dois lugares, com um tipo de block para cada um. No cartão, com título, são um block só, `record-group-properties-1`, e o schema de cada assunto vem com ele. No topo da página de um registro são a grade do pattern `RecordProperties`, com um block pronto por assunto, `record-properties-<assunto>-1`, na página `Record Properties` (dono, 2026-12-29: "vamos criar blocks / Records com defineRecordProperties para ter 'pronto' exemplos, como os demais records"). O número novo vale porque cada assunto tem outros campos (`BLOCK-10`).
- O schema de cada grade fica em `records/shared/record-properties/`. O block e a página do registro importam o mesmo; calendário, nota e projeto, que não têm página, dividem o schema com `record-group-properties-1`.
- A agenda, o registro, os documentos, o contato e os vínculos também são blocks da página, `record-group-schedule-1`, `record-group-info-1`, `record-group-files-1`, `record-group-contact-1` e `record-group-associations-1` (dono, 2026-12-29), com o schema que os previews e as páginas já usam.
- **D4.** Nenhum block de Records monta `RecordGroup` ou `RecordDialog` à mão: escreve um schema e usa `RecordGroupView` ou `RecordDialogForm`. O que faltar entra no pattern (`BLOCK-15`).
- **D5.** Para isso, o pattern ganhou `multiple` em `email` e `phone`, `display: 'choices'` em `select` e `onCreateOption` em `RecordDialogForm`.
- **Exceção:** a divisão do alvará, em `record-dialog-finance-3`, usa `RecordGroup` só como moldura: as linhas saem de um schema de propriedades, porque `RecordGroupView` não tem data sem fuso (`calendarDay`).
- **Exceção:** `record-dialog-legal-1` continua à mão até o [PR 1132](https://github.com/gblsmlo/tc96-ui/pull/1132), que reescreve os mesmos arquivos.

## Alternatives

| Alternative | Why it was discarded |
| --- | --- |
| Manter uma página por assunto | O dono pediu a organização por tipo |
| Um block de cartão de propriedades por assunto, dentro de `Record Group` | Seis blocks com o mesmo desenho; o dono escolheu um só |
| Trocar vários telefones por um, e tirar a empresa nova do diálogo de contato | O block perderia o que já fazia |

## Consequences

- **Gains:** quem procura um diálogo acha todos na mesma página; mudar um grupo muda em todo registro.
- **Costs:** os links dos diálogos e das páginas mudam no Storybook. As props de quatro diálogos e os campos das propriedades de contato, lead e processo mudam. A cópia instalada não muda.
- **Verifiable invariants:**

| Invariante | Tipo | Como verificar |
| --- | --- | --- |
| Cada grupo de Records fica na página do seu tipo | unit | `scripts/check-blocks.test.ts` |
| Os nomes antigos respondem com o novo | unit | `packages/registry/src/manifest.test.ts` |
| Vários valores, escolhas e opção criada funcionam no pattern | unit | `record-property-value.test.tsx`, `record-properties-schema.test.ts` e `record-dialog-form.test.tsx` |
