import { LinkIcon, PaperclipIcon } from '@phosphor-icons/react'
import {
  meetingMaterial,
  pastedLink,
  recordFiles,
  recordLinks,
  uploadedFile,
} from './attachments-data.ts'
import { StatefulAttachments } from './attachments-layouts.tsx'

export function RecordFiles() {
  return (
    <StatefulAttachments
      action={{ icon: PaperclipIcon, label: 'Anexar arquivo' }}
      ariaLabel="Arquivos do negócio"
      initialItems={recordFiles}
      newItem={uploadedFile}
    />
  )
}

export function RecordLinks() {
  return (
    <StatefulAttachments
      action={{ icon: LinkIcon, label: 'Adicionar link' }}
      ariaLabel="Links do chamado"
      initialItems={recordLinks}
      newItem={pastedLink}
    />
  )
}

export function MeetingMaterial() {
  return (
    <StatefulAttachments
      action={{ icon: PaperclipIcon, label: 'Anexar arquivo' }}
      ariaLabel="Material da reunião"
      initialItems={meetingMaterial}
      newItem={uploadedFile}
    />
  )
}

export function ReadOnlyLinks() {
  return (
    <StatefulAttachments
      ariaLabel="Links do chamado"
      initialItems={recordLinks}
      removable={false}
    />
  )
}
