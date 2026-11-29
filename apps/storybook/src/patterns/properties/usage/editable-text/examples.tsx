import { StatefulEditableText } from './editable-text-layouts.tsx'

export function TaskTitle() {
  return (
    <StatefulEditableText
      ariaLabel="Título da tarefa"
      placeholder="Tarefa sem título"
      size="sm"
      value="Conferir as assinaturas do contrato"
    />
  )
}

export function RecordTitle() {
  return (
    <StatefulEditableText
      ariaLabel="Título do registro"
      className="font-semibold"
      emptyValue="Sem título"
      revertWhenEmpty
      size="lg"
      value="Sem título"
    />
  )
}

export function Description() {
  return (
    <StatefulEditableText
      ariaLabel="Descrição"
      className="leading-relaxed"
      multiline
      placeholder="Adicionar uma descrição"
      size="sm"
      value="O contrato precisa das duas assinaturas antes da reunião de terça, e o financeiro ainda tem que aprovar as condições de pagamento."
    />
  )
}

export function ContactEmail() {
  return (
    <StatefulEditableText
      ariaLabel="E-mail"
      placeholder="Sem e-mail"
      readOnly
      size="sm"
      value={null}
    />
  )
}
