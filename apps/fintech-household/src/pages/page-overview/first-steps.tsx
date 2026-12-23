import { Link } from '@tanstack/react-router'
import {
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
  Text,
} from '@tc96/ui/web'
import { useId } from 'react'
import type { Month } from '../../domain/types.ts'

interface FirstStepsProps {
  canWrite: boolean
  month: Month
}

export function FirstSteps({ canWrite, month }: Readonly<FirstStepsProps>) {
  const titleId = useId()
  const steps = [
    {
      description: 'Diga onde o dinheiro está e quanto há hoje.',
      link: <Link to="/accounts">Adicionar uma conta</Link>,
    },
    {
      description: 'Anote uma receita ou uma despesa.',
      link: <Link to="/transactions">Registrar o primeiro lançamento</Link>,
    },
    {
      description: 'Defina quanto pretende gastar em cada categoria.',
      link: (
        <Link search={{ month }} to="/budget">
          Planejar o orçamento
        </Link>
      ),
    },
  ]

  return (
    <Card
      className="mx-auto w-full max-w-xl"
      render={<section aria-labelledby={titleId} />}
    >
      <CardHeader>
        <CardTitle render={<h2 id={titleId} />}>Primeiros passos</CardTitle>
        <CardDescription>
          {canWrite
            ? 'Este workspace ainda não tem nada registrado.'
            : 'Este workspace ainda não tem nada registrado. Quem pode escrever nele começa por uma conta.'}
        </CardDescription>
      </CardHeader>
      {canWrite ? (
        <CardPanel>
          <ol className="grid gap-4">
            {steps.map(({ description, link }) => (
              <li
                className="flex flex-wrap items-center justify-between gap-2"
                key={description}
              >
                <Text size="sm">{description}</Text>
                <Button render={link} size="sm" variant="outline" />
              </li>
            ))}
          </ol>
        </CardPanel>
      ) : null}
    </Card>
  )
}
