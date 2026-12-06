import { FileTextIcon } from '@phosphor-icons/react'
import { RecordProperties2 } from '@tc96/ui/blocks/application/record-properties/record-properties-2'
import {
  Checklist,
  type ChecklistItem,
  RecordGroup,
  RecordGroupLink,
} from '@tc96/ui/patterns'
import { Text } from '@tc96/ui/text'
import { useState } from 'react'
import { documentLinks } from '../../record-group/fixtures/links.ts'
import {
  taskDisplayLabels,
  taskPropertiesLabels,
  taskPropertiesOptions,
  taskPropertiesSchema,
  useTaskProperties,
} from '../../record-properties/fixtures/task-properties.tsx'

export const taskTitle = 'Contestação do processo Almeida'

export const taskBreadcrumbs = [
  { href: '/inbox', label: 'Caixa de entrada' },
  { label: taskTitle },
]

const paragraphs = [
  'O Banco Sul ajuizou a cobrança de três parcelas do contrato de capital de giro. A citação chegou em 18/11 e o prazo fatal da contestação é 12/12.',
  'A tese principal é o excesso de cobrança: os extratos de 2024 mostram que a parcela de setembro foi paga em atraso, mas paga, e os juros aplicados estão acima da taxa contratada.',
  'Antes da redação, conferir com o cliente se houve renegociação por e-mail ou telefone. Qualquer aditivo muda a contagem dos juros e precisa entrar como documento.',
  'A peça segue o modelo de contestação bancária do escritório, com preliminar de inépcia da inicial pela falta do demonstrativo do débito atualizado.',
  'Depois da revisão, protocolar pelo PJe e registrar o protocolo nesta tarefa. O prazo interno é 09/12, para deixar três dias de folga.',
]

export function TaskHeader() {
  return (
    <div className="flex flex-col gap-1">
      <Text
        family="heading"
        render={<h1>{taskTitle}</h1>}
        size="2xl"
        tracking="tight"
        weight="semibold"
      />
      <Text foreground="muted" render={<p />} size="sm">
        Prazo fatal em 12/12. Reunir os extratos e redigir a peça de defesa.
      </Text>
    </div>
  )
}

export function TaskBody() {
  return (
    <div className="flex flex-col gap-3">
      {paragraphs.map((paragraph) => (
        <Text key={paragraph} leading="relaxed" render={<p />}>
          {paragraph}
        </Text>
      ))}
    </div>
  )
}

export function TaskProperties() {
  return (
    <RecordProperties2
      {...useTaskProperties()}
      ariaLabel="Propriedades da tarefa"
      displayLabels={taskDisplayLabels}
      labels={taskPropertiesLabels}
      options={taskPropertiesOptions}
      schema={taskPropertiesSchema}
    />
  )
}

function useTaskSteps() {
  const [items, setItems] = useState<readonly ChecklistItem[]>([])
  const [newItemTitle, setNewItemTitle] = useState('')

  return {
    items,
    newItemTitle,
    onCreate: (title: string, completed: boolean) => {
      setItems((current) => [
        ...current,
        { completed, id: `item-${current.length + 1}`, title },
      ])
      setNewItemTitle('')
    },
    onItemCompletionChange: (id: string, completed: boolean) =>
      setItems((current) =>
        current.map((item) => (item.id === id ? { ...item, completed } : item)),
      ),
    onItemDelete: (id: string) =>
      setItems((current) => current.filter((item) => item.id !== id)),
    onItemMove: (id: string, targetIndex: number) =>
      setItems((current) => {
        const moving = current.find((item) => item.id === id)
        if (!moving) return current
        const rest = current.filter((item) => item.id !== id)
        return [
          ...rest.slice(0, targetIndex),
          moving,
          ...rest.slice(targetIndex),
        ]
      }),
    onItemRename: (id: string, title: string) =>
      setItems((current) =>
        current.map((item) => (item.id === id ? { ...item, title } : item)),
      ),
    onNewItemTitleChange: setNewItemTitle,
  }
}

export function TaskSubtasks() {
  return (
    <Checklist
      {...useTaskSteps()}
      addLabel="Adicionar subtarefas"
      ariaLabel="Subtarefas"
      locale="pt-BR"
      title="Subtarefas"
      variant="trigger"
    />
  )
}

export function TaskDocumentsCard() {
  return (
    <RecordGroup title="Documento" variant="card">
      {documentLinks.map(({ href, id, label, meta }) => (
        <RecordGroupLink
          href={href}
          key={id}
          leading={<FileTextIcon aria-hidden />}
          meta={meta}
        >
          {label}
        </RecordGroupLink>
      ))}
    </RecordGroup>
  )
}
