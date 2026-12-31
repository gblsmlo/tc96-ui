import { RecordProperties } from '@tc96/patterns'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'
import {
  campaignIcons,
  campaignSchema,
  campaignValue,
} from './fixtures/record-properties-campaigns-1.ts'

/** The properties at the top of the page of a record, a label and a value each, edited in place. */
const meta = preview.meta({
  component: RecordProperties,
  decorators: [inRecordGroupCanvas],
  parameters: {
    controls: { include: ['readOnly', 'variant'] },
    layout: 'padded',
  },
  title: 'Blocks/Records/Record Properties',
})

/** For the properties of an ad campaign, from its platform to the days it runs. */
export const RecordPropertiesCampaigns1 = meta.story({
  args: {
    ariaLabel: 'Propriedades da campanha',
    icons: campaignIcons,
    onValueChange: fn(),
    schema: campaignSchema,
    value: campaignValue,
  },
  name: 'RecordPropertiesCampaigns1',
  render: function Render({ onValueChange, ...args }) {
    const [value, setValue] = useState(args.value)
    return (
      <RecordProperties
        {...args}
        onValueChange={(next, details) => {
          setValue(next)
          onValueChange?.(next, details)
        }}
        value={value}
      />
    )
  },
})
