import { afterEach, expect, mock, test } from 'bun:test'

await import('../test/dom')

const { act, cleanup, fireEvent, render, screen } =
  await import('@testing-library/react')
const {
  Amount,
  ProgressRing,
  StatList,
  TrendIndicator,
  Widget,
  widgetGapClassName,
  WidgetPeriodToggle,
} = await import('./index')

afterEach(cleanup)

test('an amount reads as US dollars until a format is passed', () => {
  const { container, rerender } = render(<Amount value={48250.75} />)
  expect(container.textContent).toBe('$48,250.75')

  rerender(
    <Amount
      dimFraction
      format={{ minimumIntegerDigits: 2, style: 'percent' }}
      value={0.0934}
    />,
  )
  expect(container.textContent).toBe('09.34%')
})

test('an amount takes the size of the main value only with a density', () => {
  const { container, rerender } = render(<Amount value={450} />)
  const amount = () => container.querySelector('[data-slot="amount"]')
  expect(amount()?.className).toBe('tabular-nums')

  rerender(<Amount density="compact" value={450} />)
  expect(amount()?.classList.contains('text-2xl')).toBe(true)
})

test('an amount shows its label after the number', () => {
  const { container } = render(<Amount label="of $600.00" value={450} />)
  const amount = container.querySelector('[data-slot="amount"]')

  expect(amount?.textContent).toBe('$450.00')
  expect(amount?.nextElementSibling?.textContent).toBe('of $600.00')
})

test('the sign of a trend gives its direction and the words before it', () => {
  const { container } = render(
    <>
      <TrendIndicator value={0.0044} />
      <TrendIndicator value={-0.0018} />
      <TrendIndicator value={0} />
      <TrendIndicator lowerIsBetter value={0.02} />
    </>,
  )
  const trends = [
    ...container.querySelectorAll('[data-slot="trend-indicator"]'),
  ]

  expect(trends.map((trend) => trend.textContent)).toEqual([
    'Up 0.44%',
    'Down 0.18%',
    'No change 0.00%',
    'Up 2.00%',
  ])
  expect(trends.map((trend) => trend.getAttribute('data-direction'))).toEqual([
    'up',
    'down',
    'flat',
    'up',
  ])
})

test('a trend takes other words and another format', () => {
  const { container } = render(
    <TrendIndicator
      format={{ maximumFractionDigits: 1, style: 'decimal' }}
      labels={{ down: 'Fell', flat: 'Same', up: 'Rose' }}
      value={-2}
    />,
  )

  expect(container.textContent).toBe('Fell 2')
})

test('a ring with no value yet is not a ring at zero', () => {
  const { container } = render(
    <>
      <ProgressRing ratio={0} />
      <ProgressRing empty ratio={0} />
    </>,
  )
  const [zero, empty] = container.querySelectorAll(
    '[data-slot="progress-ring"]',
  )

  expect(zero?.hasAttribute('data-empty')).toBe(false)
  expect(empty?.getAttribute('data-empty')).toBe('true')
})

test('the active period is pressed and none is without a value', async () => {
  const options = [
    { label: 'Week', value: 'week' },
    { label: 'Month', value: 'month' },
  ]
  const pressed = () =>
    screen
      .getAllByRole('button')
      .map((button) => button.getAttribute('aria-pressed'))
  const { rerender } = render(
    <WidgetPeriodToggle options={options} value="month" />,
  )
  expect(screen.getByRole('group', { name: 'Period' })).toBeTruthy()
  expect(pressed()).toEqual(['false', 'true'])

  await act(async () => rerender(<WidgetPeriodToggle options={options} />))
  expect(pressed()).toEqual(['false', 'false'])
})

test('a widget is a region with the name the caller gives', () => {
  render(<Widget aria-label="Revenue">$10</Widget>)
  const widget = screen.getByRole('region', { name: 'Revenue' })

  expect(widget.tagName).toBe('SECTION')
  expect(widget.getAttribute('data-slot')).toBe('card')
  expect(widget.getAttribute('data-variant')).toBe('card')
  expect(widget.getAttribute('data-tone')).toBe('default')
})

test.each(['card', 'frame'] as const)(
  'a %s widget shows one state at a time: loading, error, empty, content',
  (variant) => {
    const widget = (props: object) => (
      <Widget
        labels={{ errorTitle: 'No deals loaded', loading: 'Loading deals' }}
        skeleton={<span data-slot="shape" />}
        title="Deals"
        variant={variant}
        {...props}
      >
        <p>Content</p>
      </Widget>
    )
    const { container, rerender } = render(
      widget({ empty: 'No deals', error: true, pending: true }),
    )
    expect(
      screen
        .getByRole('status', { name: 'Loading deals' })
        .getAttribute('aria-busy'),
    ).toBe('true')
    expect(container.querySelector('[data-slot="shape"]')).not.toBeNull()
    expect(screen.queryByText('No deals loaded')).toBeNull()

    rerender(widget({ empty: 'No deals', error: true }))
    expect(screen.getByText('No deals loaded')).toBeTruthy()
    expect(screen.queryByText('No deals')).toBeNull()

    rerender(widget({ empty: 'No deals' }))
    expect(screen.getByText('No deals')).toBeTruthy()
    expect(screen.queryByText('Content')).toBeNull()

    rerender(widget({}))
    expect(screen.getByText('Content')).toBeTruthy()
  },
)

test.each(['card', 'frame'] as const)(
  'a pending %s widget keeps the title and the description, and covers its controls',
  (variant) => {
    const widget = (pending: boolean) => (
      <Widget
        action={<input aria-label="Period" />}
        actions={[{ id: 'export', label: 'Export' }]}
        actionsLabel="More actions"
        description="Closed orders"
        onActionSelect={mock()}
        pending={pending}
        title="Sales"
        variant={variant}
      />
    )
    const { container, rerender } = render(widget(false))
    const cover = () =>
      container.querySelector('[data-slot="widget-controls-skeleton"]')
    const period = screen.getByRole('textbox', { name: 'Period' })
    const menu = screen.getByRole('button', { name: 'More actions' })
    fireEvent.change(period, { target: { value: '30d' } })
    expect(period.closest('[inert]')).toBeNull()
    expect(cover()).toBeNull()

    rerender(widget(true))
    expect(screen.getByText('Sales').closest('[inert]')).toBeNull()
    expect(screen.getByText('Closed orders').closest('[inert]')).toBeNull()
    expect(period.closest('[inert]')).not.toBeNull()
    expect(menu.closest('[inert]')).not.toBeNull()
    expect(cover()).not.toBeNull()

    rerender(widget(false))
    expect(screen.getByRole('textbox', { name: 'Period' })).toBe(period)
    expect((period as HTMLInputElement).value).toBe('30d')
    expect(period.closest('[inert]')).toBeNull()
  },
)

test('a widget offers to retry only when it receives onRetry', () => {
  const onRetry = mock()
  const { rerender } = render(<Widget error title="Deals" />)
  expect(screen.queryByRole('button')).toBeNull()

  rerender(<Widget error onRetry={onRetry} title="Deals" />)
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
  expect(onRetry).toHaveBeenCalledTimes(1)
})

test('an empty widget shows a text, or a surface when it receives a title and a description', () => {
  const { container, rerender } = render(
    <Widget empty="No deals" title="Deals" />,
  )
  const surface = () => container.querySelector('[data-kind]')
  expect(screen.getByText('No deals')).toBeTruthy()
  expect(surface()).toBeNull()

  const empty = { description: 'Create the first one.', title: 'No deals yet' }
  rerender(
    <Widget empty={empty} title="Deals">
      Content
    </Widget>,
  )
  expect(surface()?.getAttribute('data-kind')).toBe('empty')
  expect(surface()?.getAttribute('role')).toBe('status')
  expect(screen.getByText('No deals yet')).toBeTruthy()
  expect(screen.getByText('Create the first one.')).toBeTruthy()
  expect(screen.queryByText('Content')).toBeNull()

  rerender(<Widget empty={{ ...empty, kind: 'no-result' }} title="Deals" />)
  expect(surface()?.getAttribute('data-kind')).toBe('no-result')

  rerender(<Widget empty={empty} error title="Deals" />)
  expect(surface()?.getAttribute('data-kind')).toBe('error')
})

test('inlineState draws loading and error in a row, with no surface', () => {
  const onRetry = mock()
  const labels = {
    errorDescription: 'Try later.',
    errorTitle: 'No score loaded',
    loading: 'Loading the score',
  }
  const props = { inlineState: true, labels, onRetry }
  const { container, rerender } = render(
    <Widget {...props} error pending skeleton={<span data-slot="shape" />} />,
  )
  expect(
    screen
      .getByRole('status', { name: 'Loading the score' })
      .getAttribute('aria-busy'),
  ).toBe('true')
  expect(container.querySelector('[data-slot="shape"]')).not.toBeNull()
  expect(screen.queryByRole('alert')).toBeNull()

  rerender(<Widget {...props} error />)
  expect(screen.getByRole('alert').textContent).toBe(
    'No score loadedTry later.',
  )
  expect(container.querySelector('[data-kind]')).toBeNull()
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
  expect(onRetry).toHaveBeenCalledTimes(1)

  rerender(<Widget {...props} error onRetry={undefined} />)
  expect(screen.queryByRole('button')).toBeNull()
})

test('a widget is named by its title, or by the state without one', () => {
  const { rerender } = render(<Widget title="Deals">Content</Widget>)
  expect(screen.getByRole('region', { name: 'Deals' })).toBeTruthy()

  rerender(
    <Widget
      aria-labelledby="contact-name"
      labels={{ loading: 'Loading the contact' }}
      pending
    />,
  )
  expect(
    screen.getByRole('region', { name: 'Loading the contact' }),
  ).toBeTruthy()
})

test('a framed widget puts the title on the frame and the body in a card', () => {
  render(
    <Widget data-widget="delivery" title="Delivery" variant="frame">
      Content
    </Widget>,
  )
  const widget = screen.getByRole('region', { name: 'Delivery' })

  expect(widget.tagName).toBe('SECTION')
  expect(widget.getAttribute('data-slot')).toBe('card-frame')
  expect(widget.getAttribute('data-widget')).toBe('delivery')
  expect(
    widget.querySelector('[data-slot="card-frame-header"]')?.textContent,
  ).toBe('Delivery')
  expect(
    widget.querySelector('[data-slot="card"] [data-slot="card-panel"]')
      ?.textContent,
  ).toBe('Content')
})

test.each(['card', 'frame'] as const)(
  'the density of a %s widget sets its card and row gap',
  (variant) => {
    const { container, rerender } = render(
      <Widget aria-label="Deals" variant={variant} />,
    )
    const check = (density: 'comfortable' | 'compact' | 'medium') => {
      expect(screen.getByRole('region').getAttribute('data-density')).toBe(
        density,
      )
      expect(
        container
          .querySelector('[data-slot="card"]')
          ?.getAttribute('data-density'),
      ).toBe(density)
      expect(
        container.querySelector('[data-slot="card-panel"]')?.classList,
      ).toContain(widgetGapClassName[density])
    }
    check('comfortable')

    for (const density of ['compact', 'medium'] as const) {
      rerender(
        <Widget aria-label="Deals" density={density} variant={variant} />,
      )
      check(density)
    }
  },
)

test('only an inverted widget is wrapped in the dark scope', () => {
  const { container, rerender } = render(<Widget aria-label="Deals" />)
  expect(container.querySelector('.dark')).toBeNull()

  rerender(<Widget aria-label="Deals" tone="inverted" />)
  const widget = screen.getByRole('region', { name: 'Deals' })
  expect(widget.getAttribute('data-tone')).toBe('inverted')
  expect(widget.parentElement?.getAttribute('data-slot')).toBe('widget-scope')
  expect(widget.parentElement?.classList).toContain('dark')
})

test.each(['card', 'frame'] as const)(
  'the actions menu of a %s widget follows the action and reports the choice',
  async (variant) => {
    const onActionSelect = mock()
    const widget = (actions: { id: string; label: string }[]) => (
      <Widget
        action={<button type="button">Year</button>}
        actions={actions}
        actionsLabel="Deal actions"
        onActionSelect={onActionSelect}
        title="Deals"
        variant={variant}
      />
    )
    const { rerender } = render(widget([]))
    expect(screen.queryByRole('button', { name: 'Deal actions' })).toBeNull()

    rerender(widget([{ id: 'export', label: 'Export' }]))
    expect(
      screen
        .getAllByRole('button')
        .map(
          (button) => button.getAttribute('aria-label') ?? button.textContent,
        ),
    ).toEqual(['Year', 'Deal actions'])

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Deal actions' }))
    })
    await act(async () => {
      fireEvent.click(screen.getByRole('menuitem', { name: 'Export' }))
    })
    expect(onActionSelect.mock.calls).toEqual([['export']])
  },
)

test.each(['card', 'frame'] as const)(
  'a %s widget shows its description in the header, never without a title',
  (variant) => {
    const { container, rerender } = render(
      <Widget description="This quarter" title="Sales" variant={variant} />,
    )
    const header = container.querySelector('[data-slot$="header"]')
    expect(header?.textContent).toBe('SalesThis quarter')
    expect(screen.getByRole('region', { name: 'Sales' })).toBeTruthy()

    rerender(
      <Widget
        aria-label="Sales"
        description="This quarter"
        variant={variant}
      />,
    )
    expect(screen.queryByText('This quarter')).toBeNull()
  },
)

test('a widget sets no width of its own, with or without a title', () => {
  const { rerender } = render(<Widget title="Deals" />)
  const widget = () => screen.getByRole('region', { name: 'Deals' })
  const widths = () =>
    [...widget().classList].filter((name) => /^(min-w|max-w|w)-/.test(name))
  expect(widths()).toEqual(['min-w-0'])

  rerender(<Widget aria-label="Deals" />)
  expect(widths()).toEqual(['min-w-0'])

  rerender(<Widget className="min-w-40" title="Deals" variant="frame" />)
  expect(widths()).toEqual(['min-w-40'])
})

test('the period toggle is a segmented control that emits only a new period', async () => {
  const onValueChange = mock()
  const { container } = await act(async () =>
    render(
      <WidgetPeriodToggle
        onValueChange={onValueChange}
        options={[
          { label: 'Week', value: 'week' },
          { label: 'Month', value: 'month' },
        ]}
        value="month"
      />,
    ),
  )
  expect(
    screen.getByRole('group', { name: 'Period' }).getAttribute('data-slot'),
  ).toBe('widget-period-toggle')
  expect(
    container.querySelectorAll('[data-slot="segmented-control-item"]'),
  ).toHaveLength(2)
  expect(
    container.querySelector('[data-slot="segmented-control-indicator"]'),
  ).not.toBeNull()

  fireEvent.click(screen.getByRole('button', { name: 'Month' }))
  expect(onValueChange).not.toHaveBeenCalled()

  fireEvent.click(screen.getByRole('button', { name: 'Week' }))
  expect(onValueChange.mock.calls).toEqual([['week']])
})

test('each stat pairs its label with its value', () => {
  render(
    <StatList
      stats={[
        { id: 'current', label: 'This month', value: '$12,450' },
        { id: 'previous', label: 'Last month', value: '$10,230' },
      ]}
    />,
  )

  expect(
    screen
      .getAllByRole('term')
      .map((term) => [term.textContent, term.nextElementSibling?.textContent]),
  ).toEqual([
    ['This month', '$12,450'],
    ['Last month', '$10,230'],
  ])
})

test('a stat list is plain and starts at the left until asked otherwise', () => {
  const stats = [{ id: 'open', label: 'Open', value: '312' }]
  const { container, rerender } = render(<StatList stats={stats} />)
  const list = () => container.querySelector('[data-slot="stat-list"]')

  expect(list()?.getAttribute('data-variant')).toBe('plain')
  expect(list()?.getAttribute('data-align')).toBe('start')
  expect(list()?.classList).not.toContain('bg-muted')

  rerender(<StatList align="center" stats={stats} variant="muted" />)
  expect(list()?.classList).toContain('bg-muted')
  expect(list()?.classList).toContain('text-center')
})
