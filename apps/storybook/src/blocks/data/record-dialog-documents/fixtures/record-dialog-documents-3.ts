import { recordDialogDocuments3Texts } from '@tc96/locales/pt-BR/blocks/records/record-dialog-documents'
import { defineRecordDialog } from '@tc96/patterns'

export const weblinkSchema = defineRecordDialog({
  key: 'weblinks',
  properties: [],
  defaults: [],
  texts: recordDialogDocuments3Texts.texts,
})

const svgDataUrl = (svg: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`

export const weblinkPreviewOf = (site: string) => ({
  description:
    'Resumo da página que o app leu do endereço, mostrado sob o campo.',
  faviconUrl: svgDataUrl(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><circle cx="8" cy="8" r="8" fill="#6366f1"/></svg>',
  ),
  imageUrl: svgDataUrl(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6366f1"/><stop offset="1" stop-color="#ec4899"/></linearGradient></defs><rect width="64" height="64" fill="url(#g)"/><rect x="12" y="16" width="40" height="6" rx="3" fill="#fff" opacity=".9"/><rect x="12" y="28" width="28" height="4" rx="2" fill="#fff" opacity=".7"/><rect x="12" y="38" width="34" height="4" rx="2" fill="#fff" opacity=".7"/></svg>',
  ),
  site,
  title: `Página de ${site}`,
})
