import { Button } from '@tc96/primitives/button'
import { renderAnchor } from '@tc96/primitives/render-anchor'
import type { HeroActionProps } from './types'

/** The row of calls to action of a hero: the first is filled, the others outlined. An action with `href` is a link built by `renderLink`; one without it is a button that calls `onAction`, and is left out when there is no `onAction`. */
export function HeroActions({
  actions = [],
  onAction,
  renderLink = renderAnchor,
}: Readonly<HeroActionProps>) {
  const shown = actions.filter((action) => action.href || onAction)
  if (shown.length === 0) return null

  return (
    <div className="flex flex-wrap gap-2" data-slot="hero-actions">
      {shown.map((action, index) => (
        <Button
          data-action={action.id}
          key={action.id}
          onClick={action.href ? undefined : () => onAction?.(action.id)}
          render={action.href ? renderLink(action.href) : undefined}
          size="lg"
          variant={index === 0 ? 'default' : 'outline'}
        >
          {action.icon}
          {action.label}
        </Button>
      ))}
    </div>
  )
}
