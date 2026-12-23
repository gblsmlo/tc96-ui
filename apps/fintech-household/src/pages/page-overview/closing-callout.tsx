import { CalendarCheckIcon } from '@phosphor-icons/react'
import { Link } from '@tanstack/react-router'
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
  Button,
} from '@tc96/ui/web'
import { describeIssue, monthName } from '../../api/closing.ts'
import type { PendingClosing } from '../../api/overview.ts'
import { formatMonth } from '../../domain/format.ts'

export function ClosingCallout({
  pending: { cards, issues, month, openBefore },
}: Readonly<{ pending: PendingClosing }>) {
  const missing = [
    ...(openBefore ? [`fechar ${monthName(openBefore)}`] : []),
    ...issues.map((issue) => describeIssue(issue, cards)),
  ]

  return (
    <Alert role="status">
      <CalendarCheckIcon aria-hidden="true" />
      <AlertTitle>{formatMonth(month)} ainda não foi fechado</AlertTitle>
      <AlertDescription>
        {missing.length
          ? `Falta: ${missing.join('; ')}.`
          : 'Pronto para fechar.'}
      </AlertDescription>
      <AlertAction>
        <Button
          render={
            <Link search={{ month }} to="/closing">
              Ver fechamento
            </Link>
          }
          size="sm"
          variant="outline"
        />
      </AlertAction>
    </Alert>
  )
}
