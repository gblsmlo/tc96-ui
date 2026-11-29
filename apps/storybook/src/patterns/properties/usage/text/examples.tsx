import {
  EnvelopeSimpleIcon,
  HashIcon,
  MapPinIcon,
  PhoneIcon,
} from '@phosphor-icons/react'
import { TextProperty } from '@tc96/ui/patterns'
import { ptBRPropertyLabels } from '../../properties-labels.ts'
import { StatefulText } from './text-layouts.tsx'

export const ContactDetails = () => (
  <dl className="grid w-96 grid-cols-[6rem_1fr] items-center gap-x-4 gap-y-3 text-sm">
    <dt className="text-muted-foreground">E-mail</dt>
    <dd>
      <TextProperty
        ariaLabel="E-mail"
        icon={EnvelopeSimpleIcon}
        trailingVisibility="hover"
        value="mariana.rocha@exemplo.com"
        variant="plain"
        copyable
        labels={{ ...ptBRPropertyLabels.text, copy: 'Copiar e-mail' }}
      />
    </dd>
    <dt className="text-muted-foreground">Telefone</dt>
    <dd>
      <StatefulText
        ariaLabel="Telefone"
        icon={PhoneIcon}
        initialValue={null}
        variant="plain"
        labels={{
          fallback: 'Sem telefone',
          inputPlaceholder: '+55 81 3333-0000',
        }}
      />
    </dd>
    <dt className="text-muted-foreground">Origem</dt>
    <dd>
      <TextProperty
        ariaLabel="Origem"
        value="Indicação"
        variant="plain"
        labels={ptBRPropertyLabels.text}
      />
    </dd>
  </dl>
)

export const TaskId = () => (
  <div className="flex items-center gap-3 text-sm">
    <span className="font-medium">Protocolar recurso no TRT</span>
    <TextProperty
      ariaLabel="ID"
      icon={HashIcon}
      value="TASK-1042"
      copyable
      labels={{ ...ptBRPropertyLabels.text, copy: 'Copiar ID' }}
    />
  </div>
)

export const EventLocation = () => (
  <div className="grid gap-2 text-sm">
    <span className="font-medium">Audiência de conciliação</span>
    <StatefulText
      ariaLabel="Local"
      editing="inline"
      icon={MapPinIcon}
      initialValue="Sala 4, Fórum Central"
      variant="plain"
      labels={{ fallback: 'Sem local' }}
    />
  </div>
)
