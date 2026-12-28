type Values = Readonly<Record<string, unknown>>

type Messages = Readonly<Partial<Record<string, string>>> | null | undefined

export function validateCampaignPeriod(
  { endAt, startAt }: Values,
  message: string,
): { endAt: string } | null {
  return typeof startAt === 'string' &&
    typeof endAt === 'string' &&
    endAt < startAt
    ? { endAt: message }
    : null
}

/** The rule of the period beside the ones of the app, whose messages win. */
export const withCampaignPeriod =
  (message: string, consumer: ((values: never) => Messages) | undefined) =>
  (values: Values): Messages => {
    const messages = {
      ...validateCampaignPeriod(values, message),
      ...consumer?.(values as never),
    }
    return Object.keys(messages).length > 0 ? messages : null
  }
