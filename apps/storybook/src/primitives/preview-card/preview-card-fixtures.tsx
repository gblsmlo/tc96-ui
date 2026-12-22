import type { Decorator } from '@storybook/react-vite'
import { Avatar, AvatarFallback } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import {
  PreviewCard,
  PreviewCardPopup,
  type PreviewCardPopupProps,
  PreviewCardPrimitive,
  PreviewCardTrigger,
} from '@tc96/primitives/preview-card'
import { useRef, useState } from 'react'

export const previewCardArgs = {
  trigger: 'Project guide',
  title: 'Getting started',
  description: 'How to create a project and invite the people who work on it.',
}

export type PreviewCardStoryArgs = PreviewCardPrimitive.Root.Props &
  typeof previewCardArgs & {
    align?: PreviewCardPopupProps['align']
    avatar?: boolean
    closeDelay?: number
    delay?: number
    side?: PreviewCardPopupProps['side']
  }

const linkClassName = 'font-medium underline underline-offset-4'

export const PreviewCardRoom: Decorator = (Story) => (
  <div className="flex w-md max-w-full justify-center p-24">
    <Story />
  </div>
)

const PreviewContent = ({
  avatar,
  description,
  title,
}: Readonly<
  Pick<PreviewCardStoryArgs, 'avatar' | 'description' | 'title'>
>) => (
  <div className="flex gap-3">
    {avatar ? (
      <Avatar>
        <AvatarFallback>PT</AvatarFallback>
      </Avatar>
    ) : null}
    <div className="flex flex-col gap-1">
      <p className="font-medium">{title}</p>
      {description ? (
        <p className="text-muted-foreground">{description}</p>
      ) : null}
    </div>
  </div>
)

export const ComposedPreviewCard = ({
  align,
  avatar,
  closeDelay,
  delay,
  description,
  side,
  title,
  trigger,
  ...rootProps
}: Readonly<PreviewCardStoryArgs>) => (
  <PreviewCard {...rootProps}>
    <PreviewCardTrigger
      className={linkClassName}
      closeDelay={closeDelay}
      delay={delay}
      href="#preview"
    >
      {trigger}
    </PreviewCardTrigger>
    <PreviewCardPopup align={align} side={side}>
      <PreviewContent avatar={avatar} description={description} title={title} />
    </PreviewCardPopup>
  </PreviewCard>
)

export const ButtonTriggerPreviewCard = ({
  delay,
  description,
  title,
  trigger,
  ...rootProps
}: Readonly<PreviewCardStoryArgs>) => (
  <PreviewCard {...rootProps}>
    <PreviewCardTrigger delay={delay} render={<Button variant="ghost" />}>
      {trigger}
    </PreviewCardTrigger>
    <PreviewCardPopup>
      <PreviewContent description={description} title={title} />
    </PreviewCardPopup>
  </PreviewCard>
)

export const InTextPreviewCard = (props: Readonly<PreviewCardStoryArgs>) => (
  <p className="max-w-sm text-sm">
    Read the <ComposedPreviewCard {...props} /> before you create the first
    project of your team.
  </p>
)

export const AnchoredPreviewCard = ({
  delay,
  description,
  title,
  trigger,
  ...rootProps
}: Readonly<PreviewCardStoryArgs>) => {
  const anchorRef = useRef<HTMLDivElement>(null)

  return (
    <div className="flex w-80 max-w-full items-center gap-3 text-sm">
      <div
        className="flex h-9 flex-1 items-center rounded-lg border border-dashed px-3 text-muted-foreground"
        ref={anchorRef}
      >
        Anchor
      </div>
      <PreviewCard {...rootProps}>
        <PreviewCardTrigger
          className={linkClassName}
          delay={delay}
          href="#preview"
        >
          {trigger}
        </PreviewCardTrigger>
        <PreviewCardPopup align="start" anchor={anchorRef}>
          <PreviewContent description={description} title={title} />
        </PreviewCardPopup>
      </PreviewCard>
    </div>
  )
}

const sharedPreviews = ['First', 'Second', 'Third'].map((name) => ({
  label: `${name} link`,
  title: `${name} preview`,
  description: `The preview of the ${name.toLowerCase()} link.`,
}))

type SharedPreview = (typeof sharedPreviews)[number]

export const SharedPreviewCard = ({
  delay,
}: Readonly<PreviewCardStoryArgs>) => {
  const [handle] = useState(() =>
    PreviewCardPrimitive.createHandle<SharedPreview>(),
  )

  return (
    <div className="flex items-start gap-4 text-sm">
      {sharedPreviews.map((preview) => (
        <PreviewCardTrigger
          className={linkClassName}
          delay={delay}
          handle={handle}
          href="#preview"
          key={preview.label}
          payload={preview}
        >
          {preview.label}
        </PreviewCardTrigger>
      ))}
      <PreviewCard handle={handle}>
        {({ payload }) => (
          <PreviewCardPopup align="start">
            <PreviewContent
              description={payload?.description ?? ''}
              title={payload?.title ?? ''}
            />
          </PreviewCardPopup>
        )}
      </PreviewCard>
    </div>
  )
}
