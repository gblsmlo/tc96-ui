import type { RecordPropertiesDefinition } from '@tc96/patterns/properties/core'

type PropertyValues = Readonly<Record<string, unknown>> | undefined

/** An entry is overdue because of its due date: nobody chooses it, and an overdue one does not go back to open. */
export const offersEntryState = (state: string, current: unknown) =>
  state !== 'overdue' && !(state === 'open' && current === 'overdue')

/** Only the payment provider says that a payment failed. */
export const offersPaymentState = (state: string) => state !== 'failed'

/** What the user may not do with a property of one record. */
export type PropertyAccess = 'hidden' | 'readOnly'

/** The properties that fit the record: an `optional` one shows only when it has a value, `access` hides or locks one by one, and the list of `status` has the current state and the ones `offers` accepts. */
export function fittedProperties<D extends RecordPropertiesDefinition>(
  schema: D,
  value: PropertyValues,
  {
    access = {},
    offers,
    optional = [],
  }: Readonly<{
    access?: Readonly<Record<string, PropertyAccess | undefined>>
    offers: (state: string, current: unknown) => boolean
    optional?: readonly string[]
  }>,
): D {
  const current = value?.status

  return {
    ...schema,
    properties: schema.properties
      .filter(
        ({ id }) =>
          access[id] !== 'hidden' && (!optional.includes(id) || value?.[id]),
      )
      .map((property) => {
        const readOnly = property.readOnly || access[property.id] === 'readOnly'
        return property.id === 'status' && 'options' in property
          ? {
              ...property,
              options: property.options?.filter(
                (option) =>
                  option.value === current || offers(option.value, current),
              ),
              readOnly,
            }
          : { ...property, readOnly }
      }),
  } as unknown as D
}
