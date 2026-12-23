import {
  CalendarBlankIcon,
  ChatCircleIcon,
  FileTextIcon,
  ListChecksIcon,
  MoneyIcon,
  RadioButtonIcon,
} from '@phosphor-icons/react'
import { formatDate } from '@tc96/core/helpers/date'
import { formatAmount } from '@tc96/core/helpers/format'
import {
  KanbanCard,
  KanbanCardBody,
  KanbanCardControl,
  KanbanCardDescription,
  KanbanCardFooter,
  KanbanCardHeader,
  KanbanCardOpenTrigger,
  type KanbanCardProps,
  KanbanCardTitle,
  PersonProperty,
  SelectProperty,
} from '@tc96/patterns'
import { type Deal, type DealStage, isDealStage, stageOptions } from './deals'
import { CardCountMenu, CardField, CardMenu } from './kanban-card-parts'
import { personOptions } from './task-fields'
import { TIME_ZONE } from './tasks'

const LOCALE = 'pt-BR'

const formatValue = (value: number) =>
  formatAmount(value, {
    currency: 'BRL',
    locale: LOCALE,
    maximumFractionDigits: 0,
  })

export function DealCard({
  deal,
  onOpen,
  onOwnerChange,
  onStageChange,
  ...cardProps
}: Readonly<
  Omit<KanbanCardProps, 'children'> & {
    deal: Deal
    onOpen?: () => void
    onOwnerChange: (ownerId: string) => void
    onStageChange: (stage: DealStage) => void
  }
>) {
  const owner = (
    <KanbanCardControl className="ml-auto">
      <PersonProperty
        placeholder="Sem responsável"
        ariaLabel="Responsável"
        avatarSize="sm"
        display="avatar"
        onValueChange={onOwnerChange}
        options={personOptions}
        value={deal.ownerId}
        variant="plain"
      />
    </KanbanCardControl>
  )

  return (
    <KanbanCard interactive={Boolean(onOpen)} {...cardProps}>
      {onOpen ? (
        <KanbanCardOpenTrigger
          aria-label={`Abrir negócio ${deal.company}`}
          onClick={onOpen}
        />
      ) : null}
      <KanbanCardHeader>
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <KanbanCardTitle className="min-w-0 flex-1 truncate">
            {deal.company}
          </KanbanCardTitle>
          {cardProps.display === 'minimal' ? owner : null}
        </div>
        <KanbanCardDescription>{deal.contact}</KanbanCardDescription>
        <CardMenu
          items={[{ label: 'Editar negócio' }, { label: 'Duplicar negócio' }]}
          label="Mais ações do negócio"
        />
      </KanbanCardHeader>
      <KanbanCardBody>
        <CardField
          icon={<RadioButtonIcon aria-hidden />}
          interactive
          label="Etapa"
        >
          <SelectProperty
            ariaLabel="Etapa"
            onValueChange={(value) => {
              if (value && isDealStage(value)) onStageChange(value)
            }}
            options={stageOptions}
            value={deal.stage}
            variant="plain"
          />
        </CardField>
        <CardField icon={<CalendarBlankIcon aria-hidden />} label="Prazo">
          <time dateTime={deal.closeDate}>
            {formatDate(new Date(`${deal.closeDate}T12:00:00Z`), 'day', {
              locale: LOCALE,
              timeZone: TIME_ZONE,
            })}
          </time>
        </CardField>
        <CardField icon={<MoneyIcon aria-hidden />} label="Valor">
          {formatValue(deal.value)}
        </CardField>
      </KanbanCardBody>
      <KanbanCardFooter>
        <KanbanCardControl className="min-w-0 flex-1">
          <CardCountMenu
            count={1}
            icon={<FileTextIcon aria-hidden />}
            items={[{ label: 'Criar nota' }, { label: 'Ver notas' }]}
            label="Notas: 1"
          />
          <CardCountMenu
            count={1}
            icon={<ListChecksIcon aria-hidden />}
            items={[{ label: 'Criar tarefa' }, { label: 'Ver tarefas' }]}
            label="Tarefas: 1"
          />
          <CardCountMenu
            count={1}
            icon={<ChatCircleIcon aria-hidden />}
            items={[
              { label: 'Criar comentário' },
              { label: 'Ver comentários' },
            ]}
            label="Comentários: 1"
          />
        </KanbanCardControl>
        {owner}
      </KanbanCardFooter>
    </KanbanCard>
  )
}
