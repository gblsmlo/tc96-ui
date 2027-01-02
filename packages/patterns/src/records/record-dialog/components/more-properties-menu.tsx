import { DotsThreeIcon } from '@phosphor-icons/react'
import {
  Menu,
  MenuCheckboxItem,
  MenuPopup,
  MenuTrigger,
} from '@tc96/primitives/menu'
import { PropertySurface } from '../../../properties/shared/property-surface'
import type { RecordDialogProperty } from '../lib/record-dialog-schema'

interface MorePropertiesMenuProps {
  label: string
  onToggle: (id: string, shown: boolean) => void
  properties: readonly RecordDialogProperty[]
  visible: readonly string[]
}

export function MorePropertiesMenu({
  label,
  onToggle,
  properties,
  visible,
}: Readonly<MorePropertiesMenuProps>) {
  return (
    <Menu>
      <MenuTrigger
        render={
          <PropertySurface
            aria-label={label}
            muted
            render={<button type="button" />}
          />
        }
      >
        <DotsThreeIcon aria-hidden />
      </MenuTrigger>
      <MenuPopup align="start">
        {properties.map((property) => (
          <MenuCheckboxItem
            checked={visible.includes(property.id)}
            closeOnClick={false}
            key={property.id}
            onCheckedChange={(checked) => onToggle(property.id, checked)}
          >
            {property.label}
          </MenuCheckboxItem>
        ))}
      </MenuPopup>
    </Menu>
  )
}
