import type { TabsListContractProps } from '@tc96/core/contracts/tabs'
import { Text } from '../text'
import { Tabs, TabsList, TabsPanel, type TabsProps, TabsTab } from './tabs'

const tabs = [
  { label: 'Listen', value: 'listen' },
  { label: 'Gaps', value: 'gaps' },
  { label: 'Dictation', value: 'dictation' },
]

export interface ModeTabsProps extends TabsProps {
  disabledTab?: string
  fullWidth?: boolean
  list?: TabsListContractProps
}

export const ModeTabs = ({
  disabledTab,
  fullWidth = false,
  list,
  ...props
}: ModeTabsProps) => (
  <Tabs defaultValue="listen" {...props}>
    <TabsList
      aria-label="Mode"
      className={fullWidth ? 'self-stretch' : undefined}
      {...list}
    >
      {tabs.map(({ label, value }) => (
        <TabsTab disabled={value === disabledTab} key={value} value={value}>
          {label}
        </TabsTab>
      ))}
    </TabsList>
    {tabs.map(({ label, value }) => (
      <TabsPanel key={value} value={value}>
        <Text>{`The content of ${label}.`}</Text>
      </TabsPanel>
    ))}
  </Tabs>
)
