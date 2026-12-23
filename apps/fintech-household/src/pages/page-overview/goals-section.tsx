import { Gauge, Text } from '@tc96/ui/web'
import type { Overview } from '../../api/overview.ts'
import { formatCents, formatDay } from '../../domain/format.ts'
import { Section } from './section.tsx'

export function GoalsSection({
  goals,
}: Readonly<{ goals: Overview['goals'] }>) {
  return (
    <Section link={{ label: 'Ver metas', to: '/goals' }} title="Metas">
      {goals.length ? (
        <ul aria-label="Metas em andamento" className="grid gap-4">
          {goals.map(({ goal, progress }) => (
            <li className="grid gap-2" key={goal.id}>
              <div className="flex flex-wrap justify-between gap-x-4">
                <Text size="sm" weight="medium">
                  {goal.name}
                </Text>
                <Text className="tabular-nums" size="sm">
                  {formatCents(progress.savedCents)} de{' '}
                  {formatCents(goal.targetCents)}
                </Text>
              </div>
              <Gauge
                aria-label={`Progresso da meta ${goal.name}`}
                max={goal.targetCents}
                size="sm"
                value={Math.min(progress.savedCents, goal.targetCents)}
              />
              <Text foreground="muted" size="xs">
                {progress.status === 'late'
                  ? `Atrasada: o prazo era ${formatDay(goal.dueOn)}`
                  : `Faltam ${formatCents(progress.remainingCents)} até ${formatDay(goal.dueOn)}`}
              </Text>
            </li>
          ))}
        </ul>
      ) : (
        <Text foreground="muted" render={<p />} size="sm">
          Nenhuma meta em andamento.
        </Text>
      )}
    </Section>
  )
}
