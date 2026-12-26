import { DownloadSimpleIcon } from '@phosphor-icons/react'
import type { CollectionSlotProps } from '@tc96/patterns/collection/parts'
import { DataCollectionToolbarButton } from '../../shared/collection/data-collection-toolbar-button'
import type { campaigns1Definition } from './campaigns-1-definition'
import type { CampaignPartsOptions } from './types'

type CampaignSlotProps = CollectionSlotProps<
  typeof campaigns1Definition,
  CampaignPartsOptions
>

/** Export at the end of the toolbar: reports the `export` event. */
export function CampaignExportButton({ report, texts }: CampaignSlotProps) {
  return (
    <DataCollectionToolbarButton
      onClick={() => report({ event: 'export', payload: null, type: 'event' })}
    >
      <DownloadSimpleIcon aria-hidden="true" />
      {texts.export}
    </DataCollectionToolbarButton>
  )
}
