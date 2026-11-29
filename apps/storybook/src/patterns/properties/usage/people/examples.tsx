import { PeopleProperty } from '@tc96/ui/patterns'
import { ptBRPropertyLabels } from '../../properties-labels.ts'
import { teamOptions } from './people-data.ts'
import { StatefulPeople } from './people-layouts.tsx'

export function MeetingParticipants() {
  return (
    <dl className="grid grid-cols-[6rem_1fr] items-center gap-x-4 gap-y-3 text-sm">
      <dt className="text-muted-foreground">Reunião</dt>
      <dd>Audiência de conciliação</dd>
      <dt className="text-muted-foreground">Participantes</dt>
      <dd>
        <StatefulPeople
          ariaLabel="Participantes da reunião"
          initialValue={['marina', 'paula']}
          options={teamOptions}
        />
      </dd>
    </dl>
  )
}

export function InviteToTask() {
  return (
    <StatefulPeople
      ariaLabel="Membros da tarefa"
      initialValue={[]}
      options={teamOptions}
      placeholder="Convidar pessoas"
      variant="badge"
    />
  )
}

export function TaskAssignees() {
  return (
    <StatefulPeople
      ariaLabel="Responsáveis"
      display="stack"
      initialValue={['marina', 'tiago', 'paula']}
      labels={{
        count: (count) =>
          `${count} ${count === 1 ? 'responsável' : 'responsáveis'}`,
      }}
      options={teamOptions}
      placeholder="Sem responsável"
    />
  )
}

export function DocumentAccess() {
  return (
    <div className="grid gap-2 text-sm">
      <span className="font-medium">Com acesso</span>
      <PeopleProperty
        placeholder="Adicionar pessoa"
        ariaLabel="Pessoas com acesso ao contrato"
        options={teamOptions}
        readOnly
        value={['marina', 'tiago', 'rafael']}
        variant="badge"
        labels={ptBRPropertyLabels.people}
      />
    </div>
  )
}
