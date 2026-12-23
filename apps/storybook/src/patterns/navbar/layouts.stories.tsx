import type { DateRange } from '@daypicker/react'
import { ptBR } from '@daypicker/react/locale'
import {
  ArrowRightIcon,
  ArrowsClockwiseIcon,
  CalendarBlankIcon,
  CaretDownIcon,
  ClockCounterClockwiseIcon,
  CubeIcon,
  FunnelSimpleIcon,
  GitBranchIcon,
  HexagonIcon,
  PlayIcon,
  RocketLaunchIcon,
  ShareNetworkIcon,
  SortAscendingIcon,
  UserPlusIcon,
  XIcon,
} from '@phosphor-icons/react'
import { calendarDateFromDate } from '@tc96/core/helpers/calendar-date'
import { formatDateRange } from '@tc96/core/helpers/date'
import {
  Navbar,
  NavbarBrand,
  NavbarBreadcrumb,
  NavbarCenter,
  NavbarEnd,
  NavbarLinks,
  NavbarLinksMenu,
  NavbarMenu,
  NavbarNotifications,
  NavbarPeople,
  NavbarRow,
  NavbarSearch,
  NavbarStart,
  NavbarSwitcher,
  NavbarTitle,
  NavbarUserMenu,
} from '@tc96/patterns'
import { Badge } from '@tc96/primitives/badge'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbSeparator,
} from '@tc96/primitives/breadcrumb'
import { Button } from '@tc96/primitives/button'
import { Calendar } from '@tc96/primitives/calendar'
import { Group } from '@tc96/primitives/group'
import { useIsMobile } from '@tc96/primitives/hooks/use-media-query'
import { Input } from '@tc96/primitives/input'
import {
  Menu,
  MenuCheckboxItem,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from '@tc96/primitives/menu'
import { Popover, PopoverPopup, PopoverTrigger } from '@tc96/primitives/popover'
import {
  RadioGroupPrimitive,
  RadioPrimitive,
} from '@tc96/primitives/radio-group'
import { renderAnchor } from '@tc96/primitives/render-anchor'
import {
  SegmentedControl,
  SegmentedControlItem,
} from '@tc96/primitives/segmented-control'
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@tc96/primitives/select'
import { Separator } from '@tc96/primitives/separator'
import { Switch } from '@tc96/primitives/switch'
import { Tabs, TabsList, TabsTab } from '@tc96/primitives/tabs'
import { Toggle } from '@tc96/primitives/toggle'
import { useState } from 'react'
import preview from '../../../.storybook/preview'
import {
  breadcrumbs,
  ComposedNavbar,
  type ComposedNavbarProps,
  environmentOptions,
  methodOptions,
  notifications,
  organizationOptions,
  people,
  projectOptions,
  refreshOptions,
  repositoryOptions,
  searchGroups,
  serviceOptions,
  siteLinks,
  siteMenu,
  sourceOptions,
  user,
} from './navbar-fixtures'
import { navbarPtBr } from '../../vocabulary/pt-br/patterns/navbar.ts'

const meta = preview.type<{ args: ComposedNavbarProps }>().meta({
  component: Navbar,
  parameters: { layout: 'fullscreen' },
  render: (args) => <ComposedNavbar {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Navbar/Layouts',
})

/** For a page inside a project, where the path is what identifies it. */
export const BreadcrumbAtStart = meta.story({
  args: { start: <NavbarBreadcrumb items={breadcrumbs} /> },
})

/** For an editor: the document name and when it was saved. */
export const TitleAtStart = meta.story({
  args: {
    start: (
      <NavbarTitle description="Salvo há 2 minutos">
        Fluxo de boas-vindas
      </NavbarTitle>
    ),
  },
})

/** For an app whose pages depend on the project and the environment. */
export const SwitchersAtStart = meta.story({
  args: {
    start: (
      <>
        <NavbarSwitcher
          groups={projectOptions}
          label="Projeto: Atlas"
          value="atlas"
        />
        <NavbarSwitcher
          groups={environmentOptions}
          label="Ambiente: Produção"
          value="production"
        />
      </>
    ),
  },
})

/** For a public site: the links sit beside the brand. */
export const LinksBesideBrand = meta.story({
  args: { align: 'start', center: <NavbarLinks items={siteLinks} /> },
})

/** For a control tied to the actions at the end, such as an address or a filter. */
export const CenterTowardsEnd = meta.story({
  args: {
    align: 'end',
    center: <NavbarSearch groups={searchGroups} />,
  },
})

/** For a page people edit together, with the main action at the end. */
export const PeopleAndActionsAtEnd = meta.story({
  args: {
    end: (
      <>
        <NavbarPeople people={people} />
        <NavbarMenu>
          <MenuItem>Duplicar</MenuItem>
        </NavbarMenu>
        <Button size="sm">Compartilhar</Button>
      </>
    ),
  },
})

/** For an app that tells the user about events on any page. */
export const NotificationsAtEnd = meta.story({
  args: { end: <NavbarNotifications notifications={notifications} /> },
})

/** For a page with its own controls, apart from the actions of the app. */
export const SecondRow = meta.story({
  args: {
    row: (
      <>
        <Button size="sm" variant="outline">
          Últimos 30 dias
        </Button>
        <Button size="sm" variant="outline">
          Comparar
        </Button>
      </>
    ),
  },
})

/** On a phone the links leave the bar and open from the button at the end. */
export const LinksOnAPhone = meta.story({
  args: {
    align: 'start',
    center: <NavbarLinks items={siteLinks} />,
    end: <NavbarLinksMenu items={siteLinks} />,
  },
  globals: { viewport: { isRotated: false, value: 'mobile2' } },
})

/** For a brand that takes the user back to the home page. */
export const BrandAsLink = meta.story({
  args: { start: <NavbarBrand href="#inicio" name="Orbit" /> },
})

/** For a project page people open together: the path, who is there and how to share it. */
export const BreadcrumbWithPeopleAndShare = meta.story({
  render: () => (
    <Navbar {...navbarPtBr}>
      <NavbarStart>
        <NavbarBreadcrumb items={breadcrumbs} />
      </NavbarStart>
      <NavbarEnd>
        <NavbarPeople max={4} people={people} />
        <NavbarMenu>
          <MenuItem>Duplicar projeto</MenuItem>
          <MenuSeparator />
          <MenuItem variant="destructive">Excluir projeto</MenuItem>
        </NavbarMenu>
        <Button size="sm">
          <ShareNetworkIcon aria-hidden="true" />
          <span className="max-sm:sr-only">Compartilhar</span>
        </Button>
      </NavbarEnd>
    </Navbar>
  ),
})

/** For an app where each level of the path is a choice: organization, project and environment. */
export const SwitchersInBreadcrumb = meta.story({
  render: () => (
    <Navbar {...navbarPtBr}>
      <NavbarStart>
        <Breadcrumb aria-label="Contexto">
          <BreadcrumbList>
            <BreadcrumbItem>
              <NavbarSwitcher
                groups={organizationOptions}
                label="Organização: Orbit"
                value="orbit"
              />
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <NavbarSwitcher
                groups={projectOptions}
                label="Projeto: Atlas"
                value="atlas"
              />
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <NavbarSwitcher
                groups={environmentOptions}
                label="Ambiente: Homologação"
                value="staging"
              />
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </NavbarStart>
    </Navbar>
  ),
})

/** For the top of an app with many pages: search first, then what is new and the account. */
export const SearchFieldBetweenBrandAndAccount = meta.story({
  render: () => (
    <Navbar {...navbarPtBr}>
      <NavbarStart>
        <NavbarBrand
          logo={<HexagonIcon className="size-5" weight="fill" />}
          name="Orbit"
        />
      </NavbarStart>
      <NavbarCenter>
        <NavbarSearch groups={searchGroups} variant="field" />
      </NavbarCenter>
      <NavbarEnd>
        <NavbarNotifications notifications={notifications} />
        <NavbarUserMenu user={user} />
      </NavbarEnd>
    </Navbar>
  ),
})

/** For an editor that opens over the app: a way out, the document and its actions. On a phone the test and the history move to the menu. */
export const TitleWithEditorActions = meta.story({
  render: function EditorActions() {
    const isMobile = useIsMobile()

    return (
      <Navbar {...navbarPtBr}>
        <NavbarStart>
          <Button aria-label="Fechar editor" size="icon-sm" variant="ghost">
            <XIcon aria-hidden="true" />
          </Button>
          <NavbarTitle description="Salvo há 2 minutos">
            Fluxo de boas-vindas
          </NavbarTitle>
        </NavbarStart>
        <NavbarEnd>
          <div className="flex items-center gap-2">
            <span className="text-sm" id="navbar-flow-active">
              Ativo
            </span>
            <Switch aria-labelledby="navbar-flow-active" defaultChecked />
          </div>
          {isMobile ? (
            <NavbarMenu>
              <MenuItem>
                <PlayIcon aria-hidden="true" />
                Testar
              </MenuItem>
              <MenuItem>
                <ClockCounterClockwiseIcon aria-hidden="true" />
                Histórico
              </MenuItem>
            </NavbarMenu>
          ) : (
            <>
              <Button size="sm" variant="outline">
                Testar
              </Button>
              <Button aria-label="Histórico" size="icon-sm" variant="ghost">
                <ClockCounterClockwiseIcon aria-hidden="true" />
              </Button>
            </>
          )}
          <Button size="sm">Salvar</Button>
        </NavbarEnd>
      </Navbar>
    )
  },
})

/** For a page that goes live: its status beside the publish button, with the other ways to publish in the menu. */
export const StatusAndPublishAtEnd = meta.story({
  render: () => (
    <Navbar {...navbarPtBr}>
      <NavbarStart>
        <NavbarBreadcrumb items={breadcrumbs} />
      </NavbarStart>
      <NavbarEnd>
        <NavbarPeople max={3} people={people} />
        <Badge variant="secondary">Rascunho</Badge>
        <Group>
          <Button size="sm">Publicar</Button>
          <Menu>
            <MenuTrigger
              aria-label="Mais opções de publicação"
              render={<Button size="icon-sm" />}
            >
              <CaretDownIcon aria-hidden="true" />
            </MenuTrigger>
            <MenuPopup align="end">
              <MenuItem>Agendar publicação</MenuItem>
              <MenuItem variant="destructive">Despublicar</MenuItem>
            </MenuPopup>
          </Menu>
        </Group>
      </NavbarEnd>
    </Navbar>
  ),
})

/** For a board: the filter and the order apply to the whole page, so they sit in the bar. */
export const FilterAndSortAtEnd = meta.story({
  render: () => (
    <Navbar {...navbarPtBr}>
      <NavbarStart>
        <NavbarBreadcrumb items={breadcrumbs} />
      </NavbarStart>
      <NavbarEnd>
        <NavbarPeople max={3} people={people} />
        <Button size="sm" variant="outline">
          <UserPlusIcon aria-hidden="true" />
          <span className="max-sm:sr-only">Convidar</span>
        </Button>
        <Menu>
          <MenuTrigger
            render={
              <Button aria-label="Filtrar" size="icon-sm" variant="ghost" />
            }
          >
            <FunnelSimpleIcon aria-hidden="true" />
          </MenuTrigger>
          <MenuPopup align="end" className="min-w-48">
            <MenuGroup>
              <MenuGroupLabel>Mostrar</MenuGroupLabel>
              <MenuCheckboxItem defaultChecked>
                Atribuídas a mim
              </MenuCheckboxItem>
              <MenuCheckboxItem>Em aberto</MenuCheckboxItem>
            </MenuGroup>
          </MenuPopup>
        </Menu>
        <Menu>
          <MenuTrigger
            render={
              <Button aria-label="Ordenar" size="icon-sm" variant="ghost" />
            }
          >
            <SortAscendingIcon aria-hidden="true" />
          </MenuTrigger>
          <MenuPopup align="end" className="min-w-48">
            <MenuGroup>
              <MenuGroupLabel>Ordenar por</MenuGroupLabel>
              <MenuRadioGroup defaultValue="recent">
                <MenuRadioItem closeOnClick value="recent">
                  Mais recentes
                </MenuRadioItem>
                <MenuRadioItem closeOnClick value="name">
                  Nome
                </MenuRadioItem>
              </MenuRadioGroup>
            </MenuGroup>
          </MenuPopup>
        </Menu>
      </NavbarEnd>
    </Navbar>
  ),
})

/** For a dashboard: the actions of the page on top, and what changes its numbers in the second row. */
export const PeriodAndSearchInSecondRow = meta.story({
  render: function PeriodAndSearch() {
    const [range, setRange] = useState<DateRange | undefined>({
      from: new Date(2026, 10, 1),
      to: new Date(2026, 10, 30),
    })

    return (
      <Navbar {...navbarPtBr}>
        <NavbarStart>
          <NavbarBreadcrumb items={breadcrumbs} />
        </NavbarStart>
        <NavbarEnd>
          <Button aria-label="Atualizar" size="icon-sm" variant="ghost">
            <ArrowsClockwiseIcon aria-hidden="true" />
          </Button>
          <Select defaultValue="off" items={refreshOptions}>
            <SelectTrigger
              aria-label="Intervalo de atualização"
              className="w-32"
              size="sm"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectPopup>
              {refreshOptions.map(({ label, value }) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectPopup>
          </Select>
          <Button size="sm" variant="outline">
            <ShareNetworkIcon aria-hidden="true" />
            <span className="max-sm:sr-only">Compartilhar</span>
          </Button>
        </NavbarEnd>
        <NavbarRow>
          <Popover>
            <PopoverTrigger render={<Button size="sm" variant="outline" />}>
              <CalendarBlankIcon aria-hidden="true" />
              {range?.from && range.to
                ? formatDateRange(
                    calendarDateFromDate(range.from),
                    calendarDateFromDate(range.to),
                    'date',
                    { locale: 'pt-BR' },
                  )
                : 'Escolher período'}
            </PopoverTrigger>
            <PopoverPopup align="start" aria-label="Período">
              <Calendar
                defaultMonth={range?.from}
                locale={ptBR}
                mode="range"
                numberOfMonths={2}
                onSelect={setRange}
                selected={range}
              />
            </PopoverPopup>
          </Popover>
          <Toggle size="sm" variant="outline">
            Comparar
          </Toggle>
          <div className="ms-auto">
            <NavbarSearch groups={searchGroups} />
          </div>
        </NavbarRow>
      </Navbar>
    )
  },
})

/** For a catalog: the category is one choice among a few, always in view. On a phone it moves to the second row. */
export const CategoriesAtCenter = meta.story({
  render: function Categories() {
    const isMobile = useIsMobile()
    const [category, setCategory] = useState('all')
    const categories = (
      <SegmentedControl
        aria-label="Categorias"
        render={
          <RadioGroupPrimitive
            onValueChange={(value) => setCategory(String(value))}
            value={category}
          />
        }
        size="sm"
      >
        <SegmentedControlItem render={<RadioPrimitive.Root value="all" />}>
          Todos
        </SegmentedControlItem>
        <SegmentedControlItem render={<RadioPrimitive.Root value="code" />}>
          Código
        </SegmentedControlItem>
        <SegmentedControlItem render={<RadioPrimitive.Root value="data" />}>
          Dados
        </SegmentedControlItem>
      </SegmentedControl>
    )

    return (
      <Navbar {...navbarPtBr}>
        <NavbarStart>
          <NavbarBrand
            href="#inicio"
            logo={<HexagonIcon className="size-5" weight="fill" />}
            name="Orbit"
          />
        </NavbarStart>
        {isMobile ? null : <NavbarCenter>{categories}</NavbarCenter>}
        <NavbarEnd>
          <Button size="sm">
            <RocketLaunchIcon aria-hidden="true" />
            Implantar
          </Button>
          <NavbarNotifications notifications={notifications} />
          <NavbarUserMenu user={user} />
        </NavbarEnd>
        {isMobile ? <NavbarRow>{categories}</NavbarRow> : null}
      </Navbar>
    )
  },
})

/** For a repository: the brand and the path on one side, the branch or tag in use on the other. */
export const BranchSwitcherAtEnd = meta.story({
  render: () => (
    <Navbar {...navbarPtBr}>
      <NavbarStart>
        <NavbarBrand name="Orbit" />
        <NavbarBreadcrumb items={breadcrumbs} />
      </NavbarStart>
      <NavbarEnd>
        <Button size="sm" variant="ghost">
          <ShareNetworkIcon aria-hidden="true" />
          <span className="max-sm:sr-only">Compartilhar</span>
        </Button>
        <Button size="sm" variant="outline">
          <PlayIcon aria-hidden="true" />
          Executar
        </Button>
        <NavbarSwitcher
          groups={repositoryOptions}
          icon={<GitBranchIcon aria-hidden="true" />}
          label="Trocar de branch, atual: main"
          value="main"
          variant="outline"
        />
      </NavbarEnd>
    </Navbar>
  ),
})

/** For an API console: the request is the main action, so its form takes the center. On a phone it moves to the second row. */
export const RequestFormAtCenter = meta.story({
  render: function RequestForm() {
    const isMobile = useIsMobile()
    const [method, setMethod] = useState('GET')
    const [path, setPath] = useState('/modelos/{id}')
    const request = (
      <form
        aria-label="Requisição"
        className="flex min-w-0 max-w-xl flex-1"
        onSubmit={(event) => event.preventDefault()}
      >
        <Group className="w-full min-w-0">
          <Select
            items={methodOptions}
            onValueChange={(value) => setMethod(value ?? 'GET')}
            value={method}
          >
            <SelectTrigger
              aria-label="Método HTTP"
              className="w-28 min-w-0 shrink-0 font-mono"
              size="sm"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectPopup>
              {methodOptions.map(({ label, value }) => (
                <SelectItem className="font-mono" key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectPopup>
          </Select>
          <Input
            aria-label="Caminho da requisição"
            className="min-w-0 flex-1 font-mono"
            onChange={(event) => setPath(event.target.value)}
            size="sm"
            spellCheck={false}
            value={path}
          />
          <Button size="sm" type="submit">
            Enviar
          </Button>
        </Group>
      </form>
    )

    return (
      <Navbar {...navbarPtBr}>
        <NavbarStart>
          <NavbarBrand
            logo={<HexagonIcon className="size-5" weight="fill" />}
            name="Orbit"
          />
          <Separator className="h-6" orientation="vertical" />
          <NavbarSwitcher
            groups={serviceOptions}
            icon={<CubeIcon aria-hidden="true" />}
            label="Serviço: Modelos"
            value="models"
          />
        </NavbarStart>
        {isMobile ? null : <NavbarCenter align="end">{request}</NavbarCenter>}
        <NavbarEnd>
          <NavbarUserMenu user={user} />
        </NavbarEnd>
        {isMobile ? <NavbarRow>{request}</NavbarRow> : null}
      </Navbar>
    )
  },
})

/** For a product with a few sections: the tabs change the section without leaving the page. On a phone they move to the second row. */
export const TabsAtCenter = meta.story({
  render: function SectionTabs() {
    const isMobile = useIsMobile()
    const [section, setSection] = useState('tokens')
    const sections = (
      <Tabs
        onValueChange={(value) => setSection(String(value))}
        value={section}
      >
        <TabsList aria-label="Seções" size="sm">
          <TabsTab value="patterns">Padrões</TabsTab>
          <TabsTab value="tokens">Tokens</TabsTab>
          <TabsTab value="icons">Ícones</TabsTab>
        </TabsList>
      </Tabs>
    )

    return (
      <Navbar {...navbarPtBr}>
        <NavbarStart>
          <NavbarBrand
            logo={<HexagonIcon className="size-5" weight="fill" />}
            name="Orbit"
          />
          <Badge className="hidden sm:inline-flex" variant="outline">
            v2.4.0
          </Badge>
        </NavbarStart>
        {isMobile ? null : <NavbarCenter>{sections}</NavbarCenter>}
        <NavbarEnd>
          <NavbarSwitcher
            groups={sourceOptions}
            icon={<ArrowsClockwiseIcon aria-hidden="true" />}
            label="Fonte de sincronização: Variáveis do Figma"
            value="figma"
            variant="outline"
          />
          <NavbarUserMenu user={user} />
        </NavbarEnd>
        {isMobile ? (
          <NavbarRow>
            <div className="mx-auto">{sections}</div>
          </NavbarRow>
        ) : null}
      </Navbar>
    )
  },
})

/** For a public site: the menu of links beside the brand and one call to action. On a phone the links open from the button at the end. */
export const SiteMenuWithCallToAction = meta.story({
  render: () => (
    <Navbar {...navbarPtBr}>
      <NavbarStart>
        <NavbarBrand
          href="#inicio"
          logo={<HexagonIcon className="size-5" weight="fill" />}
          name="Orbit"
        />
      </NavbarStart>
      <NavbarCenter align="start">
        <NavbarLinks items={siteMenu} />
      </NavbarCenter>
      <NavbarEnd>
        <Button render={renderAnchor('#cadastro')} size="sm">
          Começar agora
          <ArrowRightIcon aria-hidden="true" />
        </Button>
        <NavbarLinksMenu items={siteMenu} />
      </NavbarEnd>
    </Navbar>
  ),
})
