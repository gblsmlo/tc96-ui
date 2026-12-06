import { defineViewSettings } from '@tc96/ui/patterns/view-settings/components'

export interface InboxViewSettingsLabels {
  allKinds: string
  allReadStates: string
  anyDate: string
  clearFilters: string
  display: string
  filters: string
  kind: string
  organizeBy: string
  readFilter: string
  receivedFilter: string
  sortBy: string
}

/**
 * The Exibição menu of `Inbox` as data. A static object cannot hold the block
 * texts the consumer overrides, so the block builds this once per render. The
 * options of every item come at runtime through the menu `options`, because
 * the kinds follow the selected category.
 */
export function createInboxViewSettings(labels: InboxViewSettingsLabels) {
  return defineViewSettings({
    defaults: { kind: null, read: null, received: null, sort: 'newest' },
    labels: {
      clearFilters: labels.clearFilters,
      trigger: labels.display,
    },
    sections: [
      {
        id: 'layout',
        items: [
          {
            icon: 'sort',
            id: 'sort',
            kind: 'single',
            label: labels.sortBy,
          },
        ],
        label: labels.organizeBy,
      },
      {
        id: 'filters',
        items: [
          {
            allLabel: labels.allReadStates,
            countsAsFilter: true,
            icon: 'read',
            id: 'read',
            kind: 'single',
            label: labels.readFilter,
          },
          {
            allLabel: labels.allKinds,
            countsAsFilter: true,
            icon: 'tag',
            id: 'kind',
            kind: 'single',
            label: labels.kind,
          },
          {
            allLabel: labels.anyDate,
            countsAsFilter: true,
            icon: 'received',
            id: 'received',
            kind: 'single',
            label: labels.receivedFilter,
          },
        ],
        label: labels.filters,
      },
    ],
    version: 1,
  })
}

/** The menu `createInboxViewSettings` builds. */
export type InboxViewSettingsSchema = ReturnType<typeof createInboxViewSettings>
