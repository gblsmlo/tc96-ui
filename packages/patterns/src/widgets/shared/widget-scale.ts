import type { CardDensity } from '@tc96/primitives/card'

/** Gap between the rows of a widget body, by density. */
export const widgetGapClassName: Record<CardDensity, string> = {
  compact: 'gap-3',
  medium: 'gap-4',
  comfortable: 'gap-5',
}

/** Classes of the main value of a widget, by density. */
export const widgetValueClassName: Record<CardDensity, string> = {
  compact: 'font-medium text-2xl leading-tight tracking-tight tabular-nums',
  medium: 'font-medium text-3xl leading-tight tracking-tight tabular-nums',
  comfortable: 'font-medium text-4xl leading-tight tracking-tight tabular-nums',
}

/** Text classes of the parts of a widget. */
export const widgetTextClassName = {
  title: 'font-semibold text-base',
  label: 'text-muted-foreground text-sm',
  statValue: 'font-medium text-lg tabular-nums',
  caption: 'text-muted-foreground text-xs',
} as const

/** Classes of the title of a widget, by density. */
export const widgetTitleClassName: Record<CardDensity, string> = {
  compact: 'font-semibold text-sm',
  medium: widgetTextClassName.title,
  comfortable: widgetTextClassName.title,
}
