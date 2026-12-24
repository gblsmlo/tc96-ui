import { type ArgTypes, type Decorator } from '@storybook/react-vite'
import {
  type PropertyVariant,
  TagsProperty,
  type TagsPropertyProps,
} from '@tc96/patterns'
import { useState } from 'react'
import { propertyLabels } from '../../../../vocabulary/pt-br/vocabulary'
import { ptBRPropertyLabels } from '../../properties-labels'
import { tagOptionLabels, tagOptions } from './tags-data'

const tagsDisplays = ['chips', 'count'] as const

type TagsDisplay = (typeof tagsDisplays)[number]

const tagsVariants = ['badge', 'plain'] as const

export interface TagsControls {
  ariaLabel: string
  disabled: boolean
  display: TagsDisplay
  isLoading: boolean
  labelsAdd: string
  labelsEmpty: string
  labelsLoading: string
  labelsRemove: string
  placeholder: string
  readOnly: boolean
  value: string[]
  variant: PropertyVariant
}

export const tagsArgs: TagsControls = {
  ariaLabel: propertyLabels.tags,
  disabled: false,
  display: 'chips',
  isLoading: false,
  labelsAdd: ptBRPropertyLabels.tags.add,
  labelsEmpty: ptBRPropertyLabels.tags.empty,
  labelsLoading: ptBRPropertyLabels.tags.loading,
  labelsRemove: ptBRPropertyLabels.tags.remove,
  placeholder: 'Adicionar uma tag',
  readOnly: false,
  value: ['documents', 'urgent'],
  variant: 'plain',
}

export const tagsArgTypes: Partial<ArgTypes<TagsControls>> = {
  ariaLabel: {
    control: 'text',
    description:
      'The `ariaLabel` of `TagsProperty`: names the row and the list, and prefixes the count.',
  },
  disabled: {
    control: 'boolean',
    description: 'The `disabled` of `TagsProperty`.',
  },
  display: {
    control: 'inline-radio',
    description: 'The `display` of `TagsProperty`.',
    options: tagsDisplays,
  },
  isLoading: {
    control: 'boolean',
    description:
      'The `isLoading` of `TagsProperty`: a status line at the top of the open list.',
  },
  labelsAdd: {
    control: 'text',
    description:
      '`labels.add` of `TagsProperty`: the text of the empty add chip and the name of the `+` chip.',
  },
  labelsEmpty: {
    control: 'text',
    description:
      '`labels.empty` of `TagsProperty`: the message of an open list with no option.',
  },
  labelsLoading: {
    control: 'text',
    description:
      '`labels.loading` of `TagsProperty`: the status line `isLoading` shows at the top of the open list.',
  },
  labelsRemove: {
    control: 'text',
    description:
      '`labels.remove` of `TagsProperty`: the name of each remove button, before the label of its tag.',
  },
  placeholder: {
    control: 'text',
    description:
      'The `placeholder` of `TagsProperty`, shown by the read-only chips while no tag is applied.',
  },
  readOnly: {
    control: 'boolean',
    description: 'The `readOnly` of `TagsProperty`.',
  },
  value: {
    control: { labels: tagOptionLabels, type: 'check' },
    description: 'The tags of `value`; none applied shows the empty add chip.',
    options: tagOptions.map((option) => option.value),
  },
  variant: {
    control: 'inline-radio',
    description: 'The `variant` of `TagsProperty`.',
    options: tagsVariants,
  },
}

type StatefulTagsProps = Omit<TagsPropertyProps, 'onValueChange' | 'value'> & {
  initialValue: readonly string[]
}

const StatefulTags = ({
  initialValue,
  ...props
}: Readonly<StatefulTagsProps>) => {
  const [value, setValue] = useState(initialValue)

  return (
    <TagsProperty
      placeholder="Adicionar uma tag"
      {...props}
      onValueChange={setValue}
      value={value}
      labels={{ ...ptBRPropertyLabels.tags, ...props.labels }}
    />
  )
}

export const ComposedTags = ({
  labelsAdd,
  labelsEmpty,
  labelsLoading,
  labelsRemove,
  value,
  ...props
}: Readonly<TagsControls>) => (
  <StatefulTags
    {...props}
    initialValue={value}
    key={value.join()}
    labels={{
      add: labelsAdd,
      empty: labelsEmpty,
      loading: labelsLoading,
      remove: labelsRemove,
    }}
    options={tagOptions}
  />
)

export const TagsCanvas: Decorator = (Story) => (
  <div className="min-h-72 max-w-sm p-4">
    <Story />
  </div>
)
