import { ChecklistGroup, type ChecklistGroupProps } from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'

export const ChecklistGroupBeforeButton = (
  props: Readonly<ChecklistGroupProps>,
) => (
  <div className="grid justify-items-start gap-4">
    <ChecklistGroup {...props} />
    <Button>Salvar</Button>
  </div>
)
