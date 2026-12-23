import type { RecordDialogLegal1Values } from '@tc96/blocks/application/record-dialog/legal/record-dialog-legal-1'
import type {
  LegalMatterKind,
  LegalOption,
  LegalPole,
} from '@tc96/blocks/data/legal/legal-1'
import type { NewMatter } from '../../api/matters.ts'

const textOf = (
  value: RecordDialogLegal1Values[keyof RecordDialogLegal1Values],
) => (typeof value === 'string' && value !== '' ? value : null)

export const matterFrom = (
  values: RecordDialogLegal1Values,
  clients: readonly LegalOption[],
  kind: LegalMatterKind,
): NewMatter => ({
  clients: clients
    .filter(({ id }) => id === values.client)
    .map(({ label }) => label),
  kind,
  number: textOf(values.number),
  ownerId: textOf(values.owner),
  phaseId: textOf(values.phase) ?? '',
  pole: textOf(values.pole) as LegalPole | null,
  title: textOf(values.title) ?? '',
})
