export const tabsVariantNames = ['default', 'underline'] as const
export type TabsVariant = (typeof tabsVariantNames)[number]

export const tabsSizeNames = ['sm', 'default', 'lg'] as const
export type TabsSize = (typeof tabsSizeNames)[number]

export const tabsPartNames = [
  'Tabs',
  'TabsList',
  'TabsTab',
  'TabsPanel',
] as const
export type TabsPartName = (typeof tabsPartNames)[number]

export interface TabsContractProps {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
}

export interface TabsListContractProps {
  size?: TabsSize
  variant?: TabsVariant
}
