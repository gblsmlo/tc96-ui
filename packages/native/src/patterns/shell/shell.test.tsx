import { afterEach, describe, expect, jest, test } from '@jest/globals'
import { fireEvent, render, screen } from '@testing-library/react-native'
import { Platform, Text } from 'react-native'
import {
  largeTitleRoutes,
  RouterApp,
  stackOnlyRoutes,
  tabsRoutes,
} from './shell-fixtures'
import { ShellScreen } from './shell-screen'

// Jest runs without the Uniwind build, so no variable has a value: each one answers with its own name.
let mockTheme = 'light'
jest.mock('uniwind', () => ({
  ...jest.requireActual<typeof import('uniwind')>('uniwind'),
  useCSSVariable: (names: string[]) => names,
  useUniwind: () => ({ theme: mockTheme }),
}))

const native = (type: string) =>
  screen.container.queryAll((node) => node.type === type)
const propsOf = (type: string) => native(type).map(({ props }) => props)

afterEach(() => {
  jest.restoreAllMocks()
  mockTheme = 'light'
})

describe('ShellTheme', () => {
  test('gives the colors of the theme to the header', async () => {
    await render(<RouterApp routes={stackOnlyRoutes} />)
    expect(propsOf('RNSScreenStackHeaderConfig')[0]).toMatchObject({
      backgroundColor: '--color-background',
      color: '--color-primary',
      titleColor: '--color-foreground',
      userInterfaceStyle: 'light',
    })
  })

  test('tells the platform when the theme is dark', async () => {
    mockTheme = 'dark'
    await render(<RouterApp routes={stackOnlyRoutes} />)
    expect(propsOf('RNSScreenStackHeaderConfig')[0]).toMatchObject({
      userInterfaceStyle: 'dark',
    })
  })
})

describe('ShellTabs', () => {
  test('gives each tab its name, its icon, its badge and the colors', async () => {
    await render(<RouterApp routes={tabsRoutes} />)
    const [tasks, settings] = propsOf('RNSTabsScreenIOS')
    expect(tasks).toMatchObject({
      badgeBackgroundColor: '--color-destructive',
      badgeValue: '3',
      iconColor: '--color-muted-foreground',
      iconResourceName: 'checklist',
      selectedIconColor: '--color-primary',
      title: 'Tasks',
    })
    expect(settings).toMatchObject({ title: 'Settings' })
    expect(settings?.badgeValue).toBeUndefined()
  })
})

describe('ShellStack', () => {
  test('opens a screen over the other', async () => {
    await render(<RouterApp routes={stackOnlyRoutes} />)
    await fireEvent.press(screen.getByText('Task 2'))
    expect(screen.getByText('Due on Friday.')).toBeTruthy()
  })

  test('opens a sheet with no header', async () => {
    await render(<RouterApp routes={stackOnlyRoutes} />)
    await fireEvent.press(screen.getByText('New'))
    expect(screen.getByRole('heading', { name: 'New task' })).toBeTruthy()
    expect(propsOf('RNSModalScreen')).toMatchObject([
      { stackPresentation: 'formSheet' },
    ])
    expect(propsOf('RNSScreenStackHeaderConfig').at(-1)).toMatchObject({
      hidden: true,
    })
  })

  test('draws a large title only when asked', async () => {
    const { unmount } = await render(<RouterApp routes={stackOnlyRoutes} />)
    expect(propsOf('RNSScreenStackHeaderConfig')[0]?.largeTitle).toBe(false)
    await unmount()
    await render(<RouterApp routes={largeTitleRoutes} />)
    expect(propsOf('RNSScreenStackHeaderConfig')[0]?.largeTitle).toBe(true)
  })
})

describe('ShellScreen', () => {
  test('loads again when the person pulls it down', async () => {
    const onRefresh = jest.fn()
    await render(
      <ShellScreen onRefresh={onRefresh} testID="screen">
        <Text>Content</Text>
      </ShellScreen>,
    )
    await fireEvent(native('RCTRefreshControl')[0]!, 'refresh')
    expect(onRefresh).toHaveBeenCalledTimes(1)
  })

  test('on iOS the scroll view is the first view of the screen', async () => {
    await render(
      <ShellScreen testID="screen">
        <Text>Content</Text>
      </ShellScreen>,
    )
    expect(screen.root?.type).toBe('RCTScrollView')
    expect(screen.root?.props.contentInsetAdjustmentBehavior).toBe('automatic')
  })

  test('on Android a view around it leaves room for the system bars', async () => {
    jest.replaceProperty(Platform, 'OS', 'android')
    await render(
      <ShellScreen topInset>
        <Text>Content</Text>
      </ShellScreen>,
    )
    expect(propsOf('RNSSafeAreaView')).toMatchObject([
      { edges: { bottom: true, top: true }, insetType: 'system' },
    ])
  })

  test('with no scroll of its own it adds no scroll view', async () => {
    await render(
      <ShellScreen scroll={false}>
        <Text>Content</Text>
      </ShellScreen>,
    )
    expect(native('RCTScrollView')).toHaveLength(0)
    expect(screen.getByText('Content')).toBeTruthy()
  })
})
