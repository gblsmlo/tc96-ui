import { SettingsAccount1 } from '@tc96/blocks/application/settings/account/settings-account-1'
import { PageFrame, ScrollArea, Text } from '@tc96/ui/web'
import { initialsOf } from '../../api/settings.ts'
import { StartDaySection } from './start-day-section.tsx'
import { useProfile } from './use-profile.ts'
import { accountLabels } from './vocabulary.ts'

export function PageProfile() {
  const { error, family, person, save, today } = useProfile()

  return (
    <PageFrame
      header={
        error ? (
          <Text
            className="mx-auto w-full max-w-2xl"
            foreground="destructive"
            role="alert"
            size="sm"
          >
            {error.message}
          </Text>
        ) : null
      }
    >
      <ScrollArea className="min-h-0 flex-1">
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-1 pb-6">
          <SettingsAccount1
            avatarInitials={initialsOf(person.name)}
            fields={[
              { id: 'name', label: 'Nome', value: person.name },
              {
                description: 'Usado para entrar',
                id: 'email',
                label: 'E-mail',
                value: person.email,
              },
            ]}
            labels={accountLabels}
            onFieldCommit={(id, value) => save({ [id]: value })}
          />
          <StartDaySection
            family={family}
            onChange={(monthStartDay) => save({ monthStartDay })}
            startDay={person.monthStartDay}
            today={today}
          />
        </div>
      </ScrollArea>
    </PageFrame>
  )
}
