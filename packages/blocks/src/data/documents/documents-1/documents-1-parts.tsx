'use client'

import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import { documentsParts } from '../shared/documents-parts'
import type { DocumentsPartsOptions } from '../shared/types'
import { documents1Definition } from './documents-1-definition'

const { type: _type, ...documents1Cells } = documentsParts.cells

export const documents1Parts = defineCollectionParts<
  typeof documents1Definition,
  DocumentsPartsOptions
>(documents1Definition, {
  ...documentsParts,
  cells: documents1Cells,
})
