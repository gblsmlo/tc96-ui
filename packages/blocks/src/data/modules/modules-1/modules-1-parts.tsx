import { PulseIcon } from '@phosphor-icons/react'
import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import { modules1Definition } from './modules-1-definition'
import {
  ModuleNameCell,
  ModuleProgressCell,
  ModuleStatusCell,
  ModuleWindowCell,
} from './modules-cells'
import { DataCollectionSearch } from '../../shared/collection/data-collection-search'
import type { ModulePartsOptions } from './types'

export const modules1Parts = defineCollectionParts<
  typeof modules1Definition,
  ModulePartsOptions
>(modules1Definition, {
  cells: {
    module: ModuleNameCell,
    progress: ModuleProgressCell,
    window: ModuleWindowCell,
    status: ModuleStatusCell,
  },
  icons: { status: PulseIcon },
  slots: { toolbarStart: DataCollectionSearch },
  options: {},
})
