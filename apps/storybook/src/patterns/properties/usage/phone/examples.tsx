import { PhoneProperty } from '@tc96/ui/patterns'
import { ptBRPropertyLabels } from '../../properties-labels.ts'
import { PrimaryNumberPhone, StatefulPhone } from './phone-layouts.tsx'

export const ContactPhones = () => (
  <dl className="grid w-full grid-cols-[6rem_1fr] items-center gap-x-4 gap-y-3 text-sm">
    <dt className="text-muted-foreground">Nome</dt>
    <dd>Ana Souza</dd>
    <dt className="text-muted-foreground">Telefones</dt>
    <dd>
      <StatefulPhone
        ariaLabel="Telefones de Ana Souza"
        initialValue={['+5511987654321', '+551133224455']}
        labels={{ entries: ['Celular', 'Trabalho'] }}
      />
    </dd>
  </dl>
)

export const ContactsTable = () => (
  <table className="w-full text-sm">
    <thead>
      <tr className="text-start text-muted-foreground">
        <th className="py-2 pe-4 text-start font-normal">Contato</th>
        <th className="py-2 text-start font-normal">Telefones</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td className="py-2 pe-4">Bruno Lima</td>
        <td className="py-2">
          <StatefulPhone
            ariaLabel="Telefones de Bruno Lima"
            display="trigger"
            initialValue={['+5521998765432', '+5521912345678']}
            variant="badge"
          />
        </td>
      </tr>
      <tr>
        <td className="py-2 pe-4">Carla Mendes</td>
        <td className="py-2">
          <StatefulPhone
            ariaLabel="Telefones de Carla Mendes"
            display="trigger"
            initialValue={[]}
            variant="badge"
          />
        </td>
      </tr>
    </tbody>
  </table>
)

export const SinglePrimaryNumber = () => (
  <PrimaryNumberPhone initialValue={['+5511987654321']} />
)

export const CompanyPhones = () => (
  <div className="flex flex-col gap-2 text-sm">
    <span className="font-medium">Padaria Bom Dia</span>
    <PhoneProperty
      placeholder="Sem telefone"
      ariaLabel="Telefones da empresa"
      value={['+551132104455', '+5511940028922']}
      variant="badge"
      labels={ptBRPropertyLabels.phone}
    />
  </div>
)
