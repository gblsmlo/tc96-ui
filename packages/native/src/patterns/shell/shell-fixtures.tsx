import { ExpoRoot, router, Stack, useLocalSearchParams } from 'expo-router'
import { SymbolView, type SymbolViewProps } from 'expo-symbols'
import { useState } from 'react'
import { FlatList, View } from 'react-native'
import { Uniwind, useUniwind } from 'uniwind'
import { Button } from '../../components/button'
import { Field, FieldLabel } from '../../components/field'
import { Input } from '../../components/input'
import { Switch } from '../../components/switch'
import { Text } from '../../components/text'
import { List } from '../list'
import {
  SettingsRow,
  SettingsSection,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '../settings'
import {
  type ShellFloatingTabIcon,
  ShellFloatingTabs,
} from './shell-floating-tabs'
import { ShellScreen } from './shell-screen'
import { ShellStack, shellSheetOptions } from './shell-stack'
import { ShellTabs } from './shell-tabs'
import { ShellTheme } from './shell-theme'

/** Runs an app of `expo-router` from the files in `routes`, with no folder of routes. */
export function RouterApp({
  routes,
}: {
  routes: Record<string, () => React.ReactNode>
}) {
  const [context] = useState(() =>
    Object.assign((id: string) => ({ default: routes[id] }), {
      id: 'routes',
      keys: () => Object.keys(routes),
      resolve: (id: string) => id,
    }),
  )
  return <ExpoRoot context={context} location="/" />
}

const tasks = Array.from({ length: 24 }, (_, index) => ({
  id: String(index + 1),
  title: `Task ${index + 1}`,
}))

const TaskRow = ({ id, title }: (typeof tasks)[number]) => (
  <List
    description="Due on Friday"
    onPress={() => router.push(`/tasks/${id}`)}
    title={title}
  />
)

const newTaskButton = () => (
  <Button onPress={() => router.push('/new')} size="sm" variant="ghost">
    New
  </Button>
)

const TasksStack = ({ largeTitle = false, sheet = true }) => (
  <ShellStack largeTitle={largeTitle}>
    <Stack.Screen
      name="index"
      options={{ headerRight: newTaskButton, title: 'Tasks' }}
    />
    <Stack.Screen name="tasks/[id]" options={{ title: 'Task' }} />
    {sheet ? <Stack.Screen name="new" options={shellSheetOptions} /> : null}
  </ShellStack>
)

const TasksScreen = () => {
  const [refreshing, setRefreshing] = useState(false)
  return (
    <ShellScreen
      className="gap-2"
      onRefresh={() => {
        setRefreshing(true)
        setTimeout(() => setRefreshing(false), 1000)
      }}
      refreshing={refreshing}
    >
      {tasks.map((task) => (
        <TaskRow key={task.id} {...task} />
      ))}
    </ShellScreen>
  )
}

const TaskListScreen = () => (
  <ShellScreen scroll={false}>
    <FlatList
      contentContainerClassName="gap-2 p-4"
      data={tasks}
      keyExtractor={({ id }) => id}
      renderItem={({ item }) => <TaskRow {...item} />}
    />
  </ShellScreen>
)

const TaskScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>()
  return (
    <ShellScreen>
      <Text size="xl" weight="semibold">{`Task ${id}`}</Text>
      <Text foreground="muted">Due on Friday.</Text>
    </ShellScreen>
  )
}

const NewTaskSheet = () => (
  <View className="gap-4 bg-background p-4 pt-8 pb-safe-or-4">
    <Text role="heading" size="lg" weight="semibold">
      New task
    </Text>
    <Field>
      <FieldLabel>Title</FieldLabel>
      <Input />
    </Field>
    <Button className="self-stretch" onPress={() => router.back()}>
      Save
    </Button>
  </View>
)

const SettingsScreen = () => {
  const { theme } = useUniwind()
  return (
    <ShellScreen topInset>
      <SettingsSection
        header={
          <SettingsSectionHeader>
            <SettingsSectionTitle>Appearance</SettingsSectionTitle>
          </SettingsSectionHeader>
        }
      >
        <SettingsRow
          title="Dark theme"
          trailing={
            <Switch
              aria-label="Dark theme"
              checked={theme === 'dark'}
              onCheckedChange={(dark) =>
                Uniwind.setTheme(dark ? 'dark' : 'light')
              }
            />
          }
        />
      </SettingsSection>
    </ShellScreen>
  )
}

const taskScreens = {
  'new.tsx': NewTaskSheet,
  'tasks/[id].tsx': TaskScreen,
}

const inFolder = (
  folder: string,
  screens: Record<string, () => React.ReactNode>,
) =>
  Object.fromEntries(
    Object.entries(screens).map(([file, screen]) => [
      `./${folder}${file}`,
      screen,
    ]),
  )

/** Two tabs; the first one holds a stack. */
export const tabsRoutes = {
  './_layout.tsx': () => (
    <ShellTheme>
      <ShellTabs
        tabs={[
          {
            badge: '3',
            icon: { md: 'checklist', sf: 'checklist' },
            label: 'Tasks',
            name: '(tasks)',
          },
          {
            icon: { md: 'settings', sf: 'gearshape' },
            label: 'Settings',
            name: 'settings',
          },
        ]}
      />
    </ShellTheme>
  ),
  './settings.tsx': SettingsScreen,
  ...inFolder('(tasks)/', {
    '_layout.tsx': () => <TasksStack />,
    'index.tsx': TasksScreen,
    ...taskScreens,
  }),
}

const symbol = (name: SymbolViewProps['name']) =>
  function TabIcon({ color, size }: ShellFloatingTabIcon) {
    return <SymbolView name={name} size={size} tintColor={color} />
  }

/** The bar floats over two tabs; the sheet opens from the stack around them. */
export const floatingTabsRoutes = {
  './_layout.tsx': () => (
    <ShellTheme>
      <ShellStack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="new" options={shellSheetOptions} />
      </ShellStack>
    </ShellTheme>
  ),
  './new.tsx': NewTaskSheet,
  ...inFolder('(tabs)/', {
    '_layout.tsx': () => (
      <ShellFloatingTabs
        tabs={[
          {
            badge: '3',
            icon: symbol({ android: 'checklist', ios: 'checklist' }),
            label: 'Tasks',
            name: '(tasks)',
          },
          {
            icon: symbol({ android: 'settings', ios: 'gearshape' }),
            label: 'Settings',
            name: 'settings',
          },
        ]}
      />
    ),
    'settings.tsx': SettingsScreen,
  }),
  ...inFolder('(tabs)/(tasks)/', {
    '_layout.tsx': () => <TasksStack sheet={false} />,
    'index.tsx': TasksScreen,
    'tasks/[id].tsx': TaskScreen,
  }),
}

const stackRoutes = (largeTitle: boolean, index: () => React.ReactNode) =>
  inFolder('', {
    '_layout.tsx': () => (
      <ShellTheme>
        <TasksStack largeTitle={largeTitle} />
      </ShellTheme>
    ),
    'index.tsx': index,
    ...taskScreens,
  })

export const stackOnlyRoutes = stackRoutes(false, TasksScreen)

export const largeTitleRoutes = stackRoutes(true, TasksScreen)

export const listRoutes = stackRoutes(false, TaskListScreen)
