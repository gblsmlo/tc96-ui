import { Separator, type SeparatorPrimitive } from '@tc96/primitives/separator'

export const SeparatorBetween = (props: SeparatorPrimitive.Props) => (
  <div
    aria-label="Project summary"
    className={
      props.orientation === 'vertical'
        ? 'flex h-12 items-center gap-4 text-sm'
        : 'flex w-80 max-w-full flex-col gap-4 text-sm'
    }
    role="group"
  >
    <div>Overview</div>
    <Separator {...props} />
    <div>Activity</div>
  </div>
)

export const SectionAboveRow = () => (
  <div className="flex w-80 max-w-full flex-col gap-4 text-sm">
    <div className="flex flex-col gap-1">
      <span className="font-medium">Project settings</span>
      <span className="text-muted-foreground">Visible to your team</span>
    </div>
    <Separator />
    <div className="flex items-center gap-4">
      <div>Overview</div>
      <Separator orientation="vertical" />
      <div>Activity</div>
    </div>
  </div>
)
