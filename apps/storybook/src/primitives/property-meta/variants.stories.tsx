import { PropertyMetaIcon } from '@tc96/primitives/property-meta'
import preview from '../../../.storybook/preview'
import {
  LabeledPropertyMetaIcon,
  propertyMeta,
} from './property-meta-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/PropertyMetaIcon/Variants',
  component: PropertyMetaIcon,
  tags: ['!autodocs'],
  args: { meta: propertyMeta },
  render: (args) => <LabeledPropertyMetaIcon {...args} />,
})

/** For a property that needs action now, such as a blocked item. */
export const Danger = meta.story({
  args: { meta: { ...propertyMeta, tone: 'danger' } },
})

/** For a property that informs, such as a new item. */
export const Info = meta.story({
  args: { meta: { ...propertyMeta, tone: 'info' } },
})

/** For a category that is neither good nor bad. */
export const Purple = meta.story({
  args: { meta: { ...propertyMeta, tone: 'purple' } },
})

/** For a property that ended well, such as a finished item. */
export const Success = meta.story({
  args: { meta: { ...propertyMeta, tone: 'success' } },
})

/** For a second category that must stand apart from purple. */
export const Teal = meta.story({
  args: { meta: { ...propertyMeta, tone: 'teal' } },
})

/** For a property that needs attention soon. */
export const Warning = meta.story({
  args: { meta: { ...propertyMeta, tone: 'warning' } },
})

/** For the lightest drawing, at large sizes only. */
export const Thin = meta.story({
  args: { meta: { ...propertyMeta, weight: 'thin' } },
})

/** For a drawing lighter than the text beside it. */
export const Light = meta.story({
  args: { meta: { ...propertyMeta, weight: 'light' } },
})

/** For an icon that has to read at a small size. */
export const Bold = meta.story({
  args: { meta: { ...propertyMeta, weight: 'bold' } },
})

/** For the strongest mark, such as the highest priority. */
export const Fill = meta.story({
  args: { meta: { ...propertyMeta, weight: 'fill' } },
})

/** For an icon with a soft fill behind the outline. */
export const Duotone = meta.story({
  args: { meta: { ...propertyMeta, weight: 'duotone' } },
})
