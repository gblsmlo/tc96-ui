import {
  ClockCountdownIcon,
  ProhibitIcon,
  ScanIcon,
  StarIcon,
} from '@phosphor-icons/react'
import { statusAppearance } from '@tc96/primitives/lib/vocabulary'
import { FlagProperty } from '@tc96/patterns'

const accounts = [
  { isDefault: true, name: 'Conta corrente Itaú' },
  { isDefault: false, name: 'Nubank PJ' },
]

export function DefaultAccount() {
  return (
    <ul className="grid w-80 divide-y rounded-lg border text-sm">
      {accounts.map((account) => (
        <li
          className="flex items-center justify-between gap-3 px-3 py-2"
          key={account.name}
        >
          {account.name}
          <FlagProperty
            active={account.isDefault}
            activeIcon={StarIcon}
            label="Padrão"
          />
        </li>
      ))}
    </ul>
  )
}

export function CampaignPixel() {
  return (
    <div className="flex flex-col items-start gap-2">
      <FlagProperty
        active
        activeIcon={ScanIcon}
        ariaLabel="Meta Pixel"
        inactiveIcon={ProhibitIcon}
        inactiveLabel="Sem pixel"
        label="Pixel ativo"
        showInactive
        variant="plain"
      />
      <FlagProperty
        active={false}
        activeIcon={ScanIcon}
        ariaLabel="Meta Pixel"
        inactiveIcon={ProhibitIcon}
        inactiveLabel="Sem pixel"
        label="Pixel ativo"
        showInactive
        variant="plain"
      />
    </div>
  )
}

export function TaskStates() {
  return (
    <div className="flex flex-wrap gap-2">
      <FlagProperty active activeIcon={ClockCountdownIcon} label="Atrasada" />
      <FlagProperty
        active
        activeIcon={statusAppearance.blocked.icon}
        label="Bloqueada"
      />
      <FlagProperty active={false} label="Arquivada" />
    </div>
  )
}
