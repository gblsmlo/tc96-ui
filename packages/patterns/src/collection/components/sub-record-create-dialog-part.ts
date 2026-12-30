import { onDemand } from '../../layout-shared/hooks/use-on-demand'

export const subRecordCreateDialog = onDemand(() =>
  import('./collection-sub-record-create-dialog').then(
    (module) => module.CollectionSubRecordCreateDialog,
  ),
)
