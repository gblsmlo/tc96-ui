import { Text, type TextProps, textSizes } from '@tc96/primitives/text'
import type { ComponentType } from 'react'

export const textArgs = { children: 'Quarterly revenue report' }

export const paragraph =
  'Revenue grew in every region this quarter, led by new subscriptions and by renewals that closed ahead of plan.'

export const TextCanvas = (Story: ComponentType) => (
  <div className="w-64">
    <Story />
  </div>
)

export const TextSizeColumn = (props: TextProps) => (
  <div className="flex w-max flex-col items-start gap-3">
    {textSizes.map((size) => (
      <Text {...props} data-testid={size} key={size} size={size} />
    ))}
  </div>
)

export const leadingValues = [
  'none',
  'tight',
  'snug',
  'normal',
  'relaxed',
  'loose',
] as const

export const TextLeadingColumn = (props: TextProps) => (
  <div className="flex w-64 flex-col gap-4">
    {leadingValues.map((leading) => (
      <Text
        {...props}
        data-testid={leading}
        key={leading}
        leading={leading}
        render={<p />}
      >
        {paragraph}
      </Text>
    ))}
  </div>
)

export const HeadingHierarchy = () => (
  <div className="flex flex-col gap-4">
    <Text
      family="heading"
      render={<h1>Annual report</h1>}
      size="3xl"
      tracking="tight"
      weight="bold"
    />
    <Text
      family="heading"
      render={<h2>Revenue</h2>}
      size="2xl"
      weight="semibold"
    />
    <Text
      family="heading"
      render={<h3>Subscriptions</h3>}
      size="lg"
      weight="semibold"
    />
    <Text render={<h4>Renewals</h4>} size="sm" weight="medium" />
    <Text>Renewals closed ahead of plan.</Text>
    <Text size="sm">Figures are not audited.</Text>
  </div>
)
