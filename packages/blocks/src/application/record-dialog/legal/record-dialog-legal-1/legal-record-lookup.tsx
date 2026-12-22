import { CheckCircleIcon } from '@phosphor-icons/react'
import { Alert, AlertDescription } from '@tc96/primitives/alert'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { SelectProperty } from '@tc96/patterns/properties/display/select/select-property'
import { Spinner } from '@tc96/primitives/spinner'
import type { RecordDialogLegal1Catalogs } from './options'
import type {
  RecordDialogLegal1Labels,
  RecordDialogLegal1LookupSource,
  RecordDialogLegal1Party,
} from './types'
import { recordDialogLegal1Variants } from './variants'

/** Lists the sources a lookup by number found, under the sources heading. Internal to `RecordDialogLegal1`. */
export function LegalRecordSources({
  labels,
  sources,
}: Readonly<{
  /** Overrides for the visible texts, merged over the defaults. */
  labels: RecordDialogLegal1Labels
  /** The sources the lookup found. */
  sources: readonly RecordDialogLegal1LookupSource[]
}>) {
  return (
    <section
      aria-label={labels.sources.heading}
      className={recordDialogLegal1Variants({ part: 'stack' })}
    >
      <h3 className={recordDialogLegal1Variants({ part: 'optionTitle' })}>
        {labels.sources.heading}
      </h3>
      <ul className={recordDialogLegal1Variants({ part: 'sourceList' })}>
        {sources.map((source) => {
          const name = labels.sources.names[source.id]
          if (source.state === 'failed')
            return (
              <li key={source.id}>
                <Alert variant="error">
                  <AlertDescription>
                    {labels.sources.failed(name)}
                  </AlertDescription>
                </Alert>
              </li>
            )
          return (
            <li
              className={recordDialogLegal1Variants({ part: 'sourceLine' })}
              key={source.id}
            >
              <span>{name}</span>
              <span
                className={recordDialogLegal1Variants({ part: 'sourceState' })}
              >
                {source.state === 'searching' ? (
                  <Spinner aria-hidden className="size-4" />
                ) : (
                  <CheckCircleIcon
                    aria-hidden
                    className="size-4 text-success"
                  />
                )}
                <output>{labels.sources.states[source.state]}</output>
              </span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

/** Lists the parties a lookup found, each with its pole and role editable. Internal to `RecordDialogLegal1`. */
export function LegalRecordParties({
  catalogs,
  labels,
  onChange,
  parties,
}: Readonly<{
  /** The option lists of the pickers. */
  catalogs: RecordDialogLegal1Catalogs
  /** Overrides for the visible texts, merged over the defaults. */
  labels: RecordDialogLegal1Labels
  /** Called with the parties after one is edited. */
  onChange: (parties: readonly RecordDialogLegal1Party[]) => void
  /** The parties the lookup found. */
  parties: readonly RecordDialogLegal1Party[]
}>) {
  const patch = (id: string, next: Partial<RecordDialogLegal1Party>) =>
    onChange(
      parties.map((party) => (party.id === id ? { ...party, ...next } : party)),
    )

  return (
    <ul
      aria-label={labels.parties.heading}
      className={recordDialogLegal1Variants({ part: 'partyList' })}
    >
      {parties.map((party) => (
        <li
          className={recordDialogLegal1Variants({ part: 'party' })}
          key={party.id}
        >
          <span className={recordDialogLegal1Variants({ part: 'partyName' })}>
            {party.name}
            {party.isNew ? (
              <Badge variant="info">{labels.parties.newPerson}</Badge>
            ) : null}
          </span>
          {party.lawyers.map((lawyer) => (
            <span
              className={recordDialogLegal1Variants({ part: 'description' })}
              key={`${lawyer.number}-${lawyer.uf}`}
            >
              {labels.parties.lawyer(lawyer.name, lawyer.number, lawyer.uf)}
            </span>
          ))}
          <div className={recordDialogLegal1Variants({ part: 'partyActions' })}>
            <SelectProperty
              ariaLabel={`${labels.parties.roleLabel}: ${party.name}`}
              onValueChange={(role) =>
                patch(party.id, {
                  role: role === 'client' || role === 'opposing' ? role : null,
                })
              }
              options={catalogs.partyRoles}
              placeholder={labels.parties.roleLabel}
              value={party.role}
              variant="plain"
            />
            <SelectProperty
              ariaLabel={`${labels.parties.poleLabel}: ${party.name}`}
              onValueChange={(pole) =>
                patch(party.id, {
                  pole:
                    pole === 'defendant' || pole === 'third_party'
                      ? pole
                      : 'plaintiff',
                })
              }
              options={catalogs.partyPoles}
              value={party.pole}
              variant="plain"
            />
            <Button
              aria-label={`${labels.parties.remove}: ${party.name}`}
              onClick={() =>
                onChange(parties.filter(({ id }) => id !== party.id))
              }
              size="sm"
              type="button"
              variant="ghost"
            >
              {labels.parties.remove}
            </Button>
          </div>
        </li>
      ))}
    </ul>
  )
}
