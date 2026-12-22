'use client'

import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import { documentsParts } from '../shared/documents-parts'
import type { DocumentsPartsOptions } from '../shared/types'
import { documents2Definition } from './documents-2-definition'

export const documents2Parts = defineCollectionParts<
  typeof documents2Definition,
  DocumentsPartsOptions
>(documents2Definition, documentsParts)
