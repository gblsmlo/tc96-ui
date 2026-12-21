export const cardPartNames = [
  'Card',
  'CardHeader',
  'CardTitle',
  'CardDescription',
  'CardAction',
  'CardPanel',
  'CardFooter',
] as const
export type CardPartName = (typeof cardPartNames)[number]
