import {
  type Icon as PhosphorIcon,
  TextAlignCenterIcon,
  TextAlignLeftIcon,
  TextAlignRightIcon,
} from '@phosphor-icons/react'

export interface AlignmentOption {
  icon: PhosphorIcon
  label: string
  value: string
}

export const alignments: readonly AlignmentOption[] = [
  { icon: TextAlignLeftIcon, label: 'Left', value: 'left' },
  { icon: TextAlignCenterIcon, label: 'Center', value: 'center' },
  { icon: TextAlignRightIcon, label: 'Right', value: 'right' },
]

export const disabledAlignment = 'center'
