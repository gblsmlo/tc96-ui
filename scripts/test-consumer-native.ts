import { readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { json, packUi, run, saveReport } from './consumer'

// The packed @tc96/ui/native typechecks and bundles for Android and iOS in an
// Expo app outside the monorepo, and Uniwind compiles the classes of its
// built JavaScript.
const tarball = await packUi()
const storybook = JSON.parse(
  await readFile('apps/storybook-native/package.json', 'utf8'),
)
const versions: Record<string, string> = {
  ...storybook.dependencies,
  ...storybook.devDependencies,
}
const pick = (names: string[]) =>
  Object.fromEntries(names.map((name) => [name, versions[name]]))

const root = join(tmpdir(), 'tc96-consumers', 'consumer-native')
await rm(root, { recursive: true, force: true })
await json(join(root, 'package.json'), {
  name: 'tc96-consumer-native',
  private: true,
  main: 'index.tsx',
  dependencies: {
    '@tc96/ui': `file:${tarball}`,
    ...pick([
      '@rn-primitives/checkbox',
      'expo',
      'expo-constants',
      'expo-linking',
      'expo-router',
      'react',
      'react-native',
      'react-native-safe-area-context',
      'react-native-screens',
      'tailwindcss',
      'uniwind',
    ]),
  },
  devDependencies: pick(['@types/react', 'typescript']),
})
await json(join(root, 'app.json'), {
  expo: {
    name: 'consumer-native',
    slug: 'consumer-native',
    platforms: ['android', 'ios'],
  },
})
await json(join(root, 'tsconfig.json'), {
  compilerOptions: {
    target: 'ES2022',
    lib: ['ES2023'],
    module: 'ESNext',
    moduleResolution: 'Bundler',
    jsx: 'react-jsx',
    strict: true,
    skipLibCheck: true,
    noEmit: true,
    types: ['expo/types', 'uniwind/types'],
  },
  include: ['index.tsx'],
})
await writeFile(
  join(root, 'metro.config.js'),
  `const { getDefaultConfig } = require('expo/metro-config')
const { withUniwindConfig } = require('uniwind/metro')

module.exports = withUniwindConfig(getDefaultConfig(__dirname), {
  cssEntryFile: './global.css',
})
`,
)
await writeFile(
  join(root, 'global.css'),
  `@import 'tailwindcss';
@import 'uniwind';
@import '@tc96/ui/native/theme.css';
`,
)
await writeFile(
  join(root, 'index.tsx'),
  `import './global.css'
import {
  ActivityComment,
  ActivityGroup,
  ActivityItem,
  ActivitySentence,
  Alert,
  AlertDialog,
  AlertDialogPopup,
  AlertDialogTitle,
  AlertTitle,
  Badge,
  Button,
  Card,
  CardHeader,
  CardPanel,
  CardTitle,
  ChatConversation,
  ChatMessage,
  Checkbox,
  CheckboxCard,
  Checklist,
  Composer,
  Empty,
  EmptyTitle,
  Field,
  FieldError,
  FieldLabel,
  Input,
  List,
  RecordDialog,
  RecordDialogHeadline,
  RecordGroup,
  RecordGroupRow,
  RecordStatusItem,
  RecordStatusList,
  SearchInput,
  Select,
  SelectItem,
  SelectPopup,
  SelectProperty,
  SelectTrigger,
  SelectValue,
  SettingsRow,
  SettingsSection,
  Spinner,
  StateSurface,
  StatusBadge,
  Switch,
  Tabs,
  TabsList,
  TabsTab,
  Text,
  ToggleGroup,
  ToggleGroupItem,
  Wizard,
  WizardFooter,
  WizardNext,
} from '@tc96/ui/native'
import {
  ShellFloatingTabs,
  ShellScreen,
  ShellStack,
  ShellTabs,
  ShellTheme,
  shellSheetOptions,
  useShellBarHeight,
} from '@tc96/ui/native/router'
import { nativeThemes } from '@tc96/ui/native/themes'
import { registerRootComponent } from 'expo'
import { ExpoRoot, Stack } from 'expo-router'
import { View } from 'react-native'
import { Uniwind } from 'uniwind'

const finple = nativeThemes.finple
if (finple) Uniwind.updateCSSVariables('light', finple.light)

function App() {
  return (
    <View className="flex-1 bg-background">
      <Text size="3xl">Consumer app</Text>
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
        </CardHeader>
        <CardPanel>
          <Field invalid>
            <FieldLabel>Email</FieldLabel>
            <Input size="lg" />
            <FieldError>Enter a valid email.</FieldError>
          </Field>
          <Checkbox aria-label="Send me updates" defaultChecked />
        </CardPanel>
      </Card>
      <Alert variant="warning">
        <AlertTitle>Storage almost full</AlertTitle>
      </Alert>
      <Spinner aria-label="Loading" />
      <Badge variant="secondary">Active</Badge>
      <StatusBadge status="run">Running</StatusBadge>
      <CheckboxCard onCheckedChange={(on) => !on} title="Remind me" />
      <SearchInput aria-label="Search" />
      <Checklist
        ariaLabel="Steps"
        items={[{ completed: false, id: '1', title: 'Song' }]}
        newItemPlaceholder="Add a step"
        newItemTitle=""
        onCreate={(title) => title.length}
        onItemCompletionChange={(id) => id.length}
        onNewItemTitleChange={(title) => title.length}
      />
      <ActivityGroup label="Today">
        <ActivityItem person={{ label: 'Ana Lima' }}>
          <ActivitySentence actor="Ana Lima" verb="commented" />
          <ActivityComment actor="Ana Lima">Ready.</ActivityComment>
        </ActivityItem>
      </ActivityGroup>
      <Switch aria-label="Reminders" onCheckedChange={(on) => !on} />
      <SettingsSection>
        <SettingsRow title="Version" />
      </SettingsSection>
      <RecordStatusList label="Songs">
        <RecordStatusItem status="done" title="Song" />
      </RecordStatusList>
      <Wizard
        label="Steps"
        onValueChange={(value) => value.length}
        steps={[{ title: 'Song', value: 'song' }]}
        value="song"
      >
        <WizardFooter>
          <WizardNext>Next</WizardNext>
        </WizardFooter>
      </Wizard>
      <StateSurface description="Add one." kind="empty" title="No tasks" />
      <List onPress={() => {}} title="Task" />
      <RecordGroup title="Properties">
        <RecordGroupRow label="Status">
          <SelectProperty
            ariaLabel="Status"
            onValueChange={(value) => value?.length}
            options={[{ label: 'Done', value: 'done' }]}
            value="done"
          />
        </RecordGroupRow>
      </RecordGroup>
      <RecordDialog
        cancelLabel="Cancel"
        onOpenChange={() => {}}
        onSubmit={() => true}
        open={false}
        submitLabel="Save"
        title="New task"
      >
        <RecordDialogHeadline
          onTitleChange={() => {}}
          title=""
          titleLabel="Title"
        />
      </RecordDialog>
      <Tabs defaultValue="one">
        <TabsList aria-label="Mode">
          <TabsTab value="one">One</TabsTab>
        </TabsList>
      </Tabs>
      <ToggleGroup aria-label="Speed" defaultValue={['1']}>
        <ToggleGroupItem value="1">1</ToggleGroupItem>
      </ToggleGroup>
      <Select items={{ dark: 'Dark' }} onValueChange={(value) => value.length}>
        <SelectTrigger aria-label="Theme">
          <SelectValue placeholder="Choose" />
        </SelectTrigger>
        <SelectPopup>
          <SelectItem value="dark">Dark</SelectItem>
        </SelectPopup>
      </Select>
      <AlertDialog>
        <AlertDialogPopup>
          <AlertDialogTitle>Remove?</AlertDialogTitle>
        </AlertDialogPopup>
      </AlertDialog>
      <Empty>
        <EmptyTitle>No items yet</EmptyTitle>
      </Empty>
      <Button loading variant="destructive-outline">Save</Button>
    </View>
  )
}

const routes: Record<string, () => React.ReactNode> = {
  './_layout.tsx': () => (
    <ShellTheme>
      <ShellTabs
        tabs={[{ icon: { sf: 'house' }, label: 'Home', name: '(home)' }]}
      />
    </ShellTheme>
  ),
  './(home)/_layout.tsx': () => (
    <ShellStack>
      <Stack.Screen name="new" options={shellSheetOptions} />
    </ShellStack>
  ),
  './(home)/index.tsx': () => (
    <ShellScreen>
      <App />
    </ShellScreen>
  ),
  './(home)/new.tsx': () => <Text>New</Text>,
  './chat.tsx': () => (
    <ChatConversation
      composer={
        <Composer
          aria-label="Message"
          onSubmit={(text) => text.length}
          onValueChange={(text) => text.length}
          submitLabel="Send"
          value=""
        />
      }
      jumpLabel="Latest"
      keyExtractor={(message) => message.id}
      label="Chat"
      messages={[{ id: '1', text: 'Hello' }]}
      renderMessage={({ text }) => (
        <ChatMessage side="incoming">{text}</ChatMessage>
      )}
    />
  ),
  './floating/_layout.tsx': () => (
    <ShellFloatingTabs
      tabs={[
        {
          icon: ({ color, size }) => (
            <View style={{ backgroundColor: color, height: size, width: size }} />
          ),
          label: 'List',
          name: 'index',
        },
      ]}
    />
  ),
  './floating/index.tsx': () => {
    const paddingBottom = useShellBarHeight()
    return <View style={{ paddingBottom }} />
  },
}
const context = Object.assign((id: string) => ({ default: routes[id] }), {
  id: 'routes',
  keys: () => Object.keys(routes),
  resolve: (id: string) => id,
})

registerRootComponent(() => <ExpoRoot context={context} location="/" />)
`,
)

run(['bun', 'install', '--no-save'], root)
run(['node_modules/.bin/tsc', '--noEmit', '-p', '.'], root)
run(
  [
    'node_modules/.bin/expo',
    'export',
    '--platform',
    'android',
    '--platform',
    'ios',
    '--no-bytecode',
    '--output-dir',
    'dist',
  ],
  root,
)

const sizes: Record<string, number> = {}
for (const platform of ['android', 'ios']) {
  const folder = join(root, 'dist/_expo/static/js', platform)
  const file = (await readdir(folder)).find((name) => name.endsWith('.js'))
  if (!file) throw new Error(`Expo wrote no ${platform} bundle in ${folder}`)
  const bundle = await readFile(join(folder, file), 'utf8')
  sizes[platform] = bundle.length
  for (const [what, found] of [
    ['a class of the button', bundle.includes('"bg-popover":[{entries:')],
    ['a class of the text', bundle.includes('"text-3xl":[{entries:')],
    ['a class of the input', bundle.includes('"focus:border-ring":[{entries:')],
    ['a class of the checkbox', bundle.includes('"size-4.5":[{entries:')],
    ['a class of the card', bundle.includes('"bg-card":[{entries:')],
    ['a class of the alert', bundle.includes('"bg-warning/4":[{entries:')],
    ['a class of a pattern', bundle.includes('"flex-initial":[{entries:')],
    ['a class of the dialog', bundle.includes('"pb-safe-or-4":[{entries:')],
    ['a class of the shell', bundle.includes('"min-h-13":[{entries:')],
    ['the default theme', bundle.includes('"--color-popover":')],
  ] as const)
    if (!found) throw new Error(`The ${platform} bundle is missing ${what}`)
}

const report = { passed: true, tarball, consumer: root, bundle: sizes }
await saveReport('consumer-native', report)
console.log(report)
