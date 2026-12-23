import { PencilSimpleIcon, TrashIcon } from '@phosphor-icons/react'
import {
  Badge,
  Button,
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
  Gauge,
  Text,
} from '@tc96/ui/web'
import { useId } from 'react'
import type { GoalOverview } from '../../api/goals.ts'
import { formatCents, formatDay } from '../../domain/format.ts'

const statuses = {
  active: { label: 'Em andamento', tone: 'primary', variant: 'info' },
  late: { label: 'Atrasada', tone: 'warning', variant: 'warning' },
  reached: { label: 'Alcançada', tone: 'success', variant: 'success' },
} as const

interface GoalCardProps {
  goal: GoalOverview
  /** The write actions are absent for who only reads. */
  onContribute?: () => void
  onDelete?: () => void
  onEdit?: () => void
  onOpen: () => void
}

export function GoalCard({
  goal,
  onContribute,
  onDelete,
  onEdit,
  onOpen,
}: Readonly<GoalCardProps>) {
  const titleId = useId()
  const { dueOn, name, progress, targetCents } = goal
  const { monthlyNeededCents, remainingCents, savedCents, status } = progress
  const { label, tone, variant } = statuses[status]

  return (
    <Card render={<article aria-labelledby={titleId} />}>
      <CardHeader>
        <CardTitle render={<h2 id={titleId} />}>{name}</CardTitle>
        <CardDescription>Prazo: {formatDay(dueOn)}</CardDescription>
        <Badge className="justify-self-start" variant={variant}>
          {label}
        </Badge>
      </CardHeader>
      <CardPanel className="flex flex-1 flex-col gap-3">
        <div className="grid gap-0.5">
          <Text
            className="tabular-nums"
            render={<p />}
            size="2xl"
            weight="semibold"
          >
            {formatCents(savedCents)}
          </Text>
          <Text
            className="tabular-nums"
            foreground="muted"
            render={<p />}
            size="sm"
          >
            guardados de {formatCents(targetCents)}
          </Text>
        </div>
        <Gauge
          aria-label={`Guardado para ${name}`}
          max={targetCents}
          tone={tone}
          value={Math.min(savedCents, targetCents)}
        />
        {status === 'active' ? (
          <Text className="tabular-nums" render={<p />} size="sm">
            Guarde {formatCents(monthlyNeededCents)} por mês para chegar até{' '}
            {formatDay(dueOn)}.
          </Text>
        ) : null}
        {status === 'late' ? (
          <Text className="tabular-nums" render={<p />} size="sm">
            O prazo passou e faltam {formatCents(remainingCents)}.
          </Text>
        ) : null}
      </CardPanel>
      <CardFooter className="flex-wrap gap-2">
        <Button
          aria-label={`Ver aportes de ${name}`}
          className="me-auto"
          onClick={onOpen}
          size="sm"
          variant="ghost"
        >
          Ver aportes
        </Button>
        {onContribute ? (
          <Button
            aria-label={`Guardar em ${name}`}
            onClick={onContribute}
            size="sm"
            variant="outline"
          >
            Guardar
          </Button>
        ) : null}
        {onEdit ? (
          <Button
            aria-label={`Editar ${name}`}
            onClick={onEdit}
            size="icon-sm"
            variant="ghost"
          >
            <PencilSimpleIcon aria-hidden="true" />
          </Button>
        ) : null}
        {onDelete ? (
          <Button
            aria-label={`Excluir ${name}`}
            onClick={onDelete}
            size="icon-sm"
            variant="ghost"
          >
            <TrashIcon aria-hidden="true" />
          </Button>
        ) : null}
      </CardFooter>
    </Card>
  )
}
