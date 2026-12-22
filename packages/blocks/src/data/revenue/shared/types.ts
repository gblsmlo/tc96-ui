export interface RevenuePerson {
  id: string
  imageUrl?: string
  label: string
}

export interface RevenueFormat {
  /** An amount in the currency of the screen, with no decimals. */
  readonly money: (amount: number) => string
  /** A ratio as a whole percentage. */
  readonly percent: (ratio: number) => string
  /** A calendar day (`YYYY-MM-DD`) as a date. */
  readonly date: (day: string) => string
}
