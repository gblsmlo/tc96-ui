import type { ComponentProps } from 'react'
import type { SettingsAccount1 } from '@tc96/blocks/application/settings/account/settings-account-1'

export const accountLabels: ComponentProps<typeof SettingsAccount1>['labels'] =
  {
    profileDescription:
      'Como você aparece para as outras pessoas da organização.',
    profileTitle: 'Seus dados',
  }
