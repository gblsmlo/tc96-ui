import { PersonProperty, PersonPropertyBadge } from '@tc96/ui/patterns'
import { lawFirmOptions, personOptions } from './person-data.ts'
import { StatefulPerson } from './person-layouts.tsx'

export const TaskAssignee = () => (
  <dl className="grid w-80 grid-cols-[6rem_1fr] items-center gap-x-4 gap-y-3 text-sm">
    <dt className="text-muted-foreground">Tarefa</dt>
    <dd>Protocolar recurso no TRT</dd>
    <dt className="text-muted-foreground">Responsável</dt>
    <dd>
      <StatefulPerson
        ariaLabel="Responsável"
        initialValue="marina"
        options={lawFirmOptions}
        placeholder="Sem responsável"
      />
    </dd>
  </dl>
)

export const AccountOwner = () => (
  <div className="flex items-center gap-3 text-sm">
    <span className="text-muted-foreground">Dono da conta</span>
    <StatefulPerson
      ariaLabel="Dono"
      dropdownPlacement={{ align: 'start', side: 'bottom', sideOffset: 8 }}
      initialValue="ana"
      options={personOptions}
      placeholder="Sem dono"
    />
  </div>
)

export const CardAvatars = () => (
  <ul className="grid w-80 gap-2 text-sm">
    {[
      { assignee: 'marina', title: 'Revisar contrato social' },
      { assignee: 'tiago', title: 'Juntar procuração' },
      { assignee: null, title: 'Agendar perícia' },
    ].map((task) => (
      <li
        className="flex items-center justify-between gap-3 rounded-lg border px-3 py-2"
        key={task.title}
      >
        {task.title}
        <PersonProperty
          placeholder="Sem responsável"
          ariaLabel="Responsável"
          display="avatar"
          options={lawFirmOptions}
          readOnly
          value={task.assignee}
          variant="plain"
        />
      </li>
    ))}
  </ul>
)

export const CreatedBy = () => (
  <div className="flex items-center gap-3 text-sm">
    <span className="text-muted-foreground">Criado por</span>
    <PersonPropertyBadge
      placeholder="Sem responsável"
      ariaLabel="Criado por: Paula Nunes"
      option={lawFirmOptions[2] ?? null}
      variant="plain"
    />
  </div>
)
