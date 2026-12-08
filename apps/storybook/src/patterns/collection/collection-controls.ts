import type { ArgTypes } from '@storybook/react-vite'
import type { CollectionFrameHeight, CollectionLayout } from '@tc96/ui/patterns'
import {
  collectionFrameHeights,
  collectionLayouts,
} from './collection-variants'

export interface CollectionControls {
  action: boolean
  actionLabel: string
  empty: boolean
  emptyMessage: string
  height: CollectionFrameHeight
  layout: CollectionLayout
  loading: boolean
  pagination: boolean
  toolbar: boolean
}

export const collectionControlArgs: CollectionControls = {
  action: true,
  actionLabel: 'Novo item',
  empty: false,
  emptyMessage: 'Nenhum item com esses filtros.',
  height: 'content',
  layout: 'datatable',
  loading: false,
  pagination: true,
  toolbar: true,
}

export const collectionControlArgTypes: Partial<ArgTypes<CollectionControls>> =
  {
    action: {
      control: 'boolean',
      description: 'Adds an `Action` at the end of the toolbar.',
    },
    actionLabel: {
      control: 'text',
      description: 'The `label` of `Action`.',
    },
    empty: {
      control: 'boolean',
      description:
        'Passes a collection with no records; each layout shows its empty state.',
    },
    emptyMessage: {
      control: 'text',
      description: 'The `emptyMessage` of `CollectionLayoutOutlet`.',
    },
    height: {
      control: 'inline-radio',
      description:
        'The `height` of `CollectionFrame`. `fill` takes the free height and scrolls the body; `content` grows with the records and keeps the footer in view, so the page grows past the viewport.',
      options: collectionFrameHeights,
    },
    layout: {
      control: 'select',
      description:
        'The `layout` of the `CollectionProvider` preferences: the layout `CollectionLayoutOutlet` mounts. The modes of `ViewSettings` switch it too.',
      options: collectionLayouts,
    },
    loading: {
      control: 'boolean',
      description:
        'The `loading` of `CollectionLayoutOutlet`, which the active layout takes.',
    },
    pagination: {
      control: 'boolean',
      description:
        'Adds a `CollectionFrameFooter` with the pagination of the Data Table, Data Grid, List and Gallery. Without it every record renders.',
    },
    toolbar: {
      control: 'boolean',
      description:
        'Adds the `CollectionFrameHeader` with the toolbar: `ViewSwitcherMenu`, `ViewSettings` and the action.',
    },
  }
