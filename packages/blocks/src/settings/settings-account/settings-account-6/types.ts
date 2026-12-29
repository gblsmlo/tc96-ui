import type {
  SettingsLoadLabels,
  SettingsLoadProps,
  SettingsOption,
} from '../../shared/types'

/** One billing period of the period select. */
export interface SettingsAccount6Period {
  /** The period running now; its name is written by `labels.currentPeriod`. */
  current?: boolean
  /** Name of the period, already formatted for display. */
  label: string
  /** Value reported when the period is picked. */
  value: string
}

/** One series of the chart: a product, or what the rows are grouped by. */
export interface SettingsAccount6Series {
  /** Key of the series in `values` of each day. */
  id: string
  /** Name of the series in the legend and the tooltip. */
  label: string
}

/** One day of the chart. */
export interface SettingsAccount6Day {
  /** Label of the day on the axis, already formatted for display. */
  label: string
  /** Cost of the day per series id, formatted with `currency` and `locale`. */
  values: Record<string, number>
}

/** One row of the usage table. */
export interface SettingsAccount6Row {
  /** Identifies the row. */
  id: string
  /** Quantity the plan includes, in the same unit as `quantity`. */
  included: number
  /** Name of the product, or of what the rows are grouped by. */
  name: string
  /** Cost beyond what the plan includes, formatted with `currency` and `locale`. */
  onDemandCost: number
  /** Quantity used in the period. */
  quantity: number
  /** Unit written after the quantities. */
  unit?: string
}

/** The texts of the block; every key has an English default. */
export interface SettingsAccount6Labels extends SettingsLoadLabels {
  chartLabel: string
  columnIncluded: string
  columnName: string
  columnOnDemand: string
  columnQuantity: string
  currentPeriod: (period: string) => string
  description: string
  downloadCsv: string
  emptyDescription: string
  emptyTitle: string
  groupBy: string
  period: string
  quantity: (value: string, unit?: string) => string
  resetsOn: (date: string) => string
  title: string
  total: string
}

/** Props of SettingsAccount6. */
export interface SettingsAccount6Props extends SettingsLoadProps {
  /** Merged into the root element's classes. */
  className?: string
  /** ISO 4217 currency code used to format amounts. Defaults to `BRL`. */
  currency?: string
  /** The days of the chart, in order. */
  days: SettingsAccount6Day[]
  /** Value of the selected grouping. */
  groupBy?: string
  /**
   * Options of the grouping select. The label of the selected one names the
   * first column of the table.
   */
  groupByOptions?: SettingsOption[]
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsAccount6Labels>
  /** BCP 47 locale used to format amounts and quantities. Defaults to `en-US`. */
  locale?: string
  /**
   * Called when the download button is clicked. Without it the button is not
   * rendered.
   */
  onDownloadCsv?: () => void
  /**
   * Called with the grouping the user picks. The select renders only with it,
   * `groupBy` and `groupByOptions`.
   */
  onGroupByChange?: (groupBy: string) => void
  /** Called with the period the user picks. */
  onPeriodChange?: (period: string) => void
  /** Value of the selected period. */
  period: string
  /** Options of the period select. */
  periods: SettingsAccount6Period[]
  /**
   * Date the usage resets, already formatted for display. Pass it only for the
   * period running now; without it the line is not rendered.
   */
  resetsOn?: string
  /** The usage table rows. With no rows and no days the empty state shows. */
  rows: SettingsAccount6Row[]
  /** The series of the chart, in legend order. The first five get distinct colors. */
  series: SettingsAccount6Series[]
  /** Cost of the period, formatted with `currency` and `locale`. */
  total: number
}
