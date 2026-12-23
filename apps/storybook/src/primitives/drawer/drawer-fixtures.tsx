import {
  CopyIcon,
  DownloadSimpleIcon,
  PencilSimpleIcon,
  TrashIcon,
} from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import {
  Drawer,
  DrawerClose,
  DrawerCreateHandle,
  DrawerDescription,
  DrawerFooter,
  type DrawerFooterProps,
  DrawerHeader,
  DrawerMenu,
  DrawerMenuCheckboxItem,
  type DrawerMenuCheckboxItemProps,
  DrawerMenuGroup,
  DrawerMenuGroupLabel,
  DrawerMenuItem,
  type DrawerMenuItemProps,
  DrawerMenuRadioGroup,
  DrawerMenuRadioItem,
  DrawerMenuSeparator,
  DrawerMenuTrigger,
  DrawerPanel,
  type DrawerPanelProps,
  DrawerPopup,
  type DrawerPopupProps,
  type DrawerProps,
  DrawerSwipeArea,
  DrawerTitle,
  DrawerTrigger,
} from '@tc96/primitives/drawer'
import { type ReactNode, useState } from 'react'

export const drawerArgs = {
  trigger: 'Open drawer',
  title: 'Edit details',
  description: 'Describe what the drawer holds and what saving does.',
  body: 'Place the form or the details of the record here.',
  cancelLabel: 'Cancel',
  actionLabel: 'Save',
  showBar: true,
}

export const nestedTitle = 'Confirm details'

export const nestedTrigger = 'Continue'

export const menuLabel = 'Record actions'

export const menuMoveTitle = 'Move to'

export const desktopViewport = {
  viewport: { isRotated: false, value: 'desktop' },
}

export const mobileViewport = {
  viewport: { isRotated: false, value: 'mobile2' },
}

export type DrawerStoryArgs = DrawerProps &
  typeof drawerArgs & {
    footer?: boolean
    footerVariant?: DrawerFooterProps['variant']
    onAction?: () => void
    panelSelection?: DrawerPanelProps['allowSelection']
    scrollFade?: DrawerPanelProps['scrollFade']
    scrollable?: DrawerPanelProps['scrollable']
    closeProps?: DrawerPopupProps['closeProps']
    showCloseButton?: DrawerPopupProps['showCloseButton']
    variant?: DrawerPopupProps['variant']
    checkboxVariant?: DrawerMenuCheckboxItemProps['variant']
    deleteVariant?: DrawerMenuItemProps['variant']
    disabledRow?: 'item' | 'checkbox' | 'radio'
    menuIcons?: boolean
    onSelect?: (item: string) => void
  }

const splitArgs = ({
  actionLabel,
  body,
  cancelLabel,
  checkboxVariant,
  closeProps,
  deleteVariant,
  description,
  disabledRow,
  footer = true,
  footerVariant,
  menuIcons,
  onAction,
  onSelect,
  panelSelection,
  scrollFade,
  scrollable,
  showBar,
  showCloseButton,
  title,
  trigger,
  variant,
  ...rootProps
}: Readonly<DrawerStoryArgs>) => ({
  content: {
    actionLabel,
    body,
    cancelLabel,
    closeProps,
    description,
    footer,
    footerVariant,
    onAction,
    panelSelection,
    scrollFade,
    scrollable,
    showBar,
    showCloseButton,
    title,
    variant,
  },
  menu: {
    checkboxVariant,
    deleteVariant,
    disabledRow,
    menuIcons,
    onSelect,
    showBar,
  },
  rootProps,
  trigger,
})

type DrawerContentProps = Omit<
  ReturnType<typeof splitArgs>['content'],
  'body'
> & { body?: ReactNode; extraAction?: ReactNode }

const ComposedDrawerPopup = ({
  actionLabel,
  body,
  cancelLabel,
  closeProps,
  description,
  extraAction,
  footer,
  footerVariant,
  onAction,
  panelSelection,
  scrollFade,
  scrollable,
  showBar,
  showCloseButton,
  title,
  variant,
}: Readonly<DrawerContentProps>) => (
  <DrawerPopup
    closeProps={closeProps}
    showBar={showBar}
    showCloseButton={showCloseButton}
    variant={variant}
  >
    <DrawerHeader>
      <DrawerTitle>{title}</DrawerTitle>
      {description ? (
        <DrawerDescription>{description}</DrawerDescription>
      ) : null}
    </DrawerHeader>
    {body ? (
      <DrawerPanel
        allowSelection={panelSelection}
        scrollable={scrollable}
        scrollFade={scrollFade}
      >
        <div className="text-sm">{body}</div>
      </DrawerPanel>
    ) : null}
    {footer ? (
      <DrawerFooter variant={footerVariant}>
        <DrawerClose render={<Button variant="ghost" />}>
          {cancelLabel}
        </DrawerClose>
        {extraAction ?? <Button onClick={onAction}>{actionLabel}</Button>}
      </DrawerFooter>
    ) : null}
  </DrawerPopup>
)

export const ComposedDrawer = (props: Readonly<DrawerStoryArgs>) => {
  const { content, rootProps, trigger } = splitArgs(props)
  return (
    <Drawer {...rootProps}>
      <DrawerTrigger render={<Button variant="outline" />}>
        {trigger}
      </DrawerTrigger>
      <ComposedDrawerPopup {...content} />
    </Drawer>
  )
}

const sections = Array.from({ length: 30 }, (_, index) => index + 1)

export const ScrollingPanelDrawer = (props: Readonly<DrawerStoryArgs>) => {
  const { content, rootProps, trigger } = splitArgs(props)
  return (
    <Drawer {...rootProps}>
      <DrawerTrigger render={<Button variant="outline" />}>
        {trigger}
      </DrawerTrigger>
      <ComposedDrawerPopup
        {...content}
        body={
          <div className="flex flex-col gap-4">
            {sections.map((section) => (
              <p key={section}>
                Section {section} of a long content. The panel scrolls while the
                header and the footer stay in place.
              </p>
            ))}
          </div>
        }
      />
    </Drawer>
  )
}

export const SwipeAreaDrawer = (props: Readonly<DrawerStoryArgs>) => {
  const { content, rootProps, trigger } = splitArgs(props)
  return (
    <Drawer {...rootProps}>
      <DrawerSwipeArea />
      <DrawerTrigger render={<Button variant="outline" />}>
        {trigger}
      </DrawerTrigger>
      <ComposedDrawerPopup {...content} />
    </Drawer>
  )
}

export const DetachedTriggerDrawer = (props: Readonly<DrawerStoryArgs>) => {
  const [handle] = useState(() => DrawerCreateHandle())
  const { content, rootProps, trigger } = splitArgs(props)
  return (
    <div className="flex flex-col items-center gap-3">
      <DrawerTrigger handle={handle} render={<Button variant="outline" />}>
        {trigger}
      </DrawerTrigger>
      <Drawer {...rootProps} handle={handle}>
        <ComposedDrawerPopup {...content} />
      </Drawer>
    </div>
  )
}

export const NestedDrawer = (props: Readonly<DrawerStoryArgs>) => {
  const { content, rootProps, trigger } = splitArgs(props)
  return (
    <Drawer {...rootProps}>
      <DrawerTrigger render={<Button variant="outline" />}>
        {trigger}
      </DrawerTrigger>
      <ComposedDrawerPopup
        {...content}
        extraAction={
          <Drawer>
            <DrawerTrigger render={<Button />}>{nestedTrigger}</DrawerTrigger>
            <DrawerPopup showBar>
              <DrawerHeader>
                <DrawerTitle>{nestedTitle}</DrawerTitle>
                <DrawerDescription>
                  Opens over the first drawer, which steps back behind it.
                </DrawerDescription>
              </DrawerHeader>
              <DrawerFooter>
                <DrawerClose render={<Button variant="ghost" />}>
                  Back
                </DrawerClose>
                <Button>{content.actionLabel}</Button>
              </DrawerFooter>
            </DrawerPopup>
          </Drawer>
        }
      />
    </Drawer>
  )
}

const folders = ['Inbox', 'Archive', 'Shared']

export const MenuDrawer = (props: Readonly<DrawerStoryArgs>) => {
  const { menu, rootProps, trigger } = splitArgs(props)
  const {
    checkboxVariant,
    deleteVariant,
    disabledRow,
    menuIcons,
    onSelect,
    showBar,
  } = menu

  return (
    <Drawer {...rootProps}>
      <DrawerTrigger render={<Button variant="outline" />}>
        {trigger}
      </DrawerTrigger>
      <DrawerPopup aria-label={menuLabel} showBar={showBar}>
        <DrawerPanel>
          <DrawerMenu>
            <DrawerMenuGroup>
              <DrawerMenuGroupLabel>Actions</DrawerMenuGroupLabel>
              <DrawerMenuItem onClick={() => onSelect?.('Rename')}>
                {menuIcons ? <PencilSimpleIcon aria-hidden="true" /> : null}
                Rename
              </DrawerMenuItem>
              <DrawerClose
                render={
                  <DrawerMenuItem onClick={() => onSelect?.('Duplicate')} />
                }
              >
                {menuIcons ? <CopyIcon aria-hidden="true" /> : null}
                Duplicate
              </DrawerClose>
              <DrawerMenuItem disabled={disabledRow === 'item'}>
                {menuIcons ? <DownloadSimpleIcon aria-hidden="true" /> : null}
                Download
              </DrawerMenuItem>
              <DrawerMenuItem variant={deleteVariant}>
                {menuIcons ? <TrashIcon aria-hidden="true" /> : null}
                Delete
              </DrawerMenuItem>
            </DrawerMenuGroup>
            <DrawerMenuSeparator />
            <DrawerMenuCheckboxItem
              defaultChecked
              disabled={disabledRow === 'checkbox'}
              variant={checkboxVariant}
            >
              Show details
            </DrawerMenuCheckboxItem>
            <DrawerMenuSeparator />
            <DrawerMenuGroup>
              <DrawerMenuGroupLabel>Sort by</DrawerMenuGroupLabel>
              <DrawerMenuRadioGroup defaultValue="name">
                <DrawerMenuRadioItem value="name">Name</DrawerMenuRadioItem>
                <DrawerMenuRadioItem
                  disabled={disabledRow === 'radio'}
                  value="date"
                >
                  Date
                </DrawerMenuRadioItem>
              </DrawerMenuRadioGroup>
            </DrawerMenuGroup>
            <DrawerMenuSeparator />
            <Drawer>
              <DrawerMenuTrigger>{menuMoveTitle}</DrawerMenuTrigger>
              <DrawerPopup aria-label={menuMoveTitle} showBar={showBar}>
                <DrawerPanel>
                  <DrawerMenu>
                    <DrawerMenuGroup>
                      <DrawerMenuGroupLabel>
                        {menuMoveTitle}
                      </DrawerMenuGroupLabel>
                      {folders.map((folder) => (
                        <DrawerMenuItem key={folder}>{folder}</DrawerMenuItem>
                      ))}
                    </DrawerMenuGroup>
                  </DrawerMenu>
                </DrawerPanel>
              </DrawerPopup>
            </Drawer>
          </DrawerMenu>
        </DrawerPanel>
      </DrawerPopup>
    </Drawer>
  )
}
