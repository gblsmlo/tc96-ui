import { EmailProperty } from '@tc96/ui/patterns'
import { ptBRPropertyLabels } from '../../properties-labels.ts'
import { StatefulEmail } from './email-layouts.tsx'

export function ContactEmails() {
  return (
    <dl className="grid w-full grid-cols-[6rem_1fr] items-center gap-x-4 gap-y-3 text-sm">
      <dt className="text-muted-foreground">Nome</dt>
      <dd>Ana Souza</dd>
      <dt className="text-muted-foreground">E-mails</dt>
      <dd>
        <StatefulEmail
          ariaLabel="E-mails de Ana Souza"
          initialValue={['ana.souza@acme.com.br', 'ana.souza@gmail.com']}
          labels={{ entries: ['Trabalho', 'Pessoal', 'Outro'] }}
        />
      </dd>
    </dl>
  )
}

export function LeadEmail() {
  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="text-muted-foreground">E-mail do lead</span>
      <StatefulEmail
        ariaLabel="E-mail do lead"
        editing="inline"
        initialValue={[]}
        placeholder="Sem e-mail"
      />
    </div>
  )
}

export function BillingSummary() {
  return (
    <div className="flex w-full items-center justify-between gap-3 rounded-lg border px-3 py-2 text-sm">
      <span className="font-medium">Acme Ltda.</span>
      <StatefulEmail
        ariaLabel="E-mails de cobrança"
        display="trigger"
        initialValue={['financeiro@acme.com.br', 'contas@acme.com.br']}
        variant="plain"
      />
    </div>
  )
}

export function ArchivedContact() {
  return (
    <EmailProperty
      placeholder="Sem e-mail"
      ariaLabel="E-mails"
      readOnly
      value={['bruno.lima@example.com', 'bruno@lima.dev']}
      variant="badge"
      labels={ptBRPropertyLabels.email}
    />
  )
}
