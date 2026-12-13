import { CheckCircleIcon } from '@phosphor-icons/react'
import { Alert, AlertDescription } from '@tc96/primitives/alert'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { SelectProperty } from '@tc96/patterns/properties/display/select/select-property'
import { Spinner } from '@tc96/primitives/spinner'
import type { LegalRecordDialogCatalogs } from './options'
import type {
  LegalRecordDialogLabels,
  LegalRecordDialogLookupSource,
  LegalRecordDialogParty,
} from './types'
import { legalRecordDialogVariants } from './variants'

/** Lists the sources a lookup by number found, under the sources heading. Internal to `LegalRecordDialog`. */
export function LegalRecordSources({
  labels,
  sources,
}: Readonly<{
  /** Overrides for the visible texts, merged over the defaults. */
  labels: LegalRecordDialogLabels
  /** The sources the lookup found. */
  sources: readonly LegalRecordDialogLookupSource[]
}>) {
  return (
    <section
      aria-label={labels.sources.heading}
      className={legalRecordDialogVariants({ part: 'stack' })}
    >
      <h3 className={legalRecordDialogVariants({ part: 'optionTitle' })}>
        {labels.sources.heading}
      </h3>
      <ul className={legalRecordDialogVariants({ part: 'sourceList' })}>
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
              className={legalRecordDialogVariants({ part: 'sourceLine' })}
              key={source.id}
            >
              <span>{name}</span>
              <span
                className={legalRecordDialogVariants({ part: 'sourceState' })}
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

/** Lists the parties a lookup found, each with its pole and role editable. Internal to `LegalRecordDialog`. */
export function LegalRecordParties({
  catalogs,
  labels,
  onChange,
  parties,
}: Readonly<{
  /** The option lists of the pickers. */
  catalogs: LegalRecordDialogCatalogs
  /** Overrides for the visible texts, merged over the defaults. */
  labels: LegalRecordDialogLabels
  /** Called with the parties after one is edited. */
  onChange: (parties: readonly LegalRecordDialogParty[]) => void
  /** The parties the lookup found. */
  parties: readonly LegalRecordDialogParty[]
}>) {
  const patch = (id: string, next: Partial<LegalRecordDialogParty>) =>
    onChange(
      parties.map((party) => (party.id === id ? { ...party, ...next } : party)),
    )

  return (
    <ul
      aria-label={labels.parties.heading}
      className={legalRecordDialogVariants({ part: 'partyList' })}
    >
      {parties.map((party) => (
        <li
          className={legalRecordDialogVariants({ part: 'party' })}
          key={party.id}
        >
          <span className={legalRecordDialogVariants({ part: 'partyName' })}>
            {party.name}
            {party.isNew ? (
              <Badge variant="info">{labels.parties.newPerson}</Badge>
            ) : null}
          </span>
          {party.lawyers.map((lawyer) => (
            <span
              className={legalRecordDialogVariants({ part: 'description' })}
              key={`${lawyer.number}-${lawyer.uf}`}
            >
              {labels.parties.lawyer(lawyer.name, lawyer.number, lawyer.uf)}
            </span>
          ))}
          <div className={legalRecordDialogVariants({ part: 'partyActions' })}>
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
