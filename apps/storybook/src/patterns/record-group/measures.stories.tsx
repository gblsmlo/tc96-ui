import {
  Checklist,
  RecordGroup,
  RecordGroupDivider,
  RecordGroupLink,
  RecordGroupRow,
  RecordGroupSubgroup,
  RecordGroupView,
  SelectProperty,
} from '@tc96/patterns'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { checklistPtBr } from '../../vocabulary/pt-br/patterns/checklist.ts'
import {
  ContractRows,
  contractMetricsSchema,
  contractMetricsValue,
  longInstallmentTitle,
  RecordGroupCanvas,
  recordGroupArgs,
  recordGroupVariants,
  SelectItemsGroup,
  StatusBadgesGroup,
  signatureSchema,
  signatureValue,
  stageOptions,
} from './record-group-fixtures'

const meta = preview.meta({
  args: {
    ...recordGroupArgs,
    add: { ...recordGroupArgs.add, onClick: fn() },
  },
  component: RecordGroup,
  decorators: [RecordGroupCanvas],
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/RecordGroup/Measures',
})

const longTitle =
  'Service agreement, compliance review and contract renewal details'

const longLabel =
  'Expected delivery date agreed with the customer after the second review'

const longValue =
  'Mariana de Souza Albuquerque Figueiredo e Silva, Customer Success Department'

const box = (element: Element) => element.getBoundingClientRect()

const isCut = (element: Element) => element.scrollWidth > element.clientWidth

const titleOf = (canvas: {
  getByRole: (role: 'button', options: { name: string }) => HTMLElement
}) => canvas.getByRole('button', { name: 'Contract' })

export const EmptyTextStartsUnderTheTitle = meta.story({
  args: {
    children: undefined,
    empty: true,
    emptyLabel: 'No properties yet',
    open: true,
  },
  play: async ({ canvas }) => {
    const message = canvas.getByText('No properties yet')

    await expect(
      Math.abs(box(message).left - box(titleOf(canvas)).left),
    ).toBeLessThan(1)
  },
})

export const NotCollapsibleRowsStartUnderTheTitle = meta.story({
  args: { collapsible: false },
  play: async ({ canvas }) => {
    const [firstLabel] = canvas.getAllByRole('term') as [HTMLElement]

    await expect(box(firstLabel).left).toBeCloseTo(
      box(canvas.getByRole('heading', { name: 'Contract' })).left,
      0,
    )
  },
})

export const ChevronSitsAfterTheTitle = meta.story({
  play: async ({ canvas }) => {
    const chevron = titleOf(canvas).querySelector('svg') as SVGElement

    await expect(box(chevron).left).toBeGreaterThanOrEqual(
      box(canvas.getByText('Contract')).right,
    )
  },
})

export const ActionsSitAtTheEndOfTheHeader = meta.story({
  play: async ({ canvas }) => {
    const add = box(canvas.getByRole('button', { name: 'Add property' }))
    const region = box(canvas.getByRole('region', { name: 'Contract' }))

    await expect(region.right - add.right).toBeLessThan(
      add.left - box(titleOf(canvas)).right,
    )
  },
})

export const StartActionsSitBesideTheTitle = meta.story({
  args: { actionsAlign: 'start' },
  play: async ({ canvas }) => {
    const add = box(canvas.getByRole('button', { name: 'Add property' }))
    const region = box(canvas.getByRole('region', { name: 'Contract' }))

    await expect(add.left - box(titleOf(canvas)).right).toBeLessThan(
      region.right - add.right,
    )
  },
})

export const FooterSitsBelowTheRows = meta.story({
  play: async ({ canvas }) => {
    const lastRow = canvas.getAllByRole('definition').at(-1) as HTMLElement

    await expect(
      box(canvas.getByRole('button', { name: 'View history' })).top,
    ).toBeGreaterThanOrEqual(box(lastRow).bottom)
  },
})

export const LabelsShareOneColumn = meta.story({
  play: async ({ canvas }) => {
    const widths = canvas.getAllByRole('term').map((term) => box(term).width)

    await expect(widths).toHaveLength(4)
    await expect(new Set(widths).size).toBe(1)
  },
})

export const ShortLabelsReadWhole = meta.story({
  play: async ({ canvas }) => {
    for (const label of ['Amount', 'Paid', 'Installments', 'Next due'])
      await expect(isCut(canvas.getByText(label))).toBe(false)
  },
})

export const EndValuesReachTheRowEnd = meta.story({
  args: { children: <ContractRows align="between" /> },
  play: async ({ canvas }) => {
    const { right } = box(canvas.getByRole('region', { name: 'Contract' }))

    for (const value of canvas.getAllByRole('definition'))
      await expect(Math.abs(box(value).right - right)).toBeLessThan(1)
  },
})

export const StatusBadgeKeepsOneHeightInEveryVariant = meta.story({
  render: () => (
    <div className="flex flex-col gap-6">
      {recordGroupVariants.map((variant) => (
        <StatusBadgesGroup key={variant} variant={variant} />
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const badges = canvas.getAllByText(/^(Paid|Scheduled)$/)

    await expect(badges).toHaveLength(6)
    await expect(new Set(badges.map((badge) => box(badge).height)).size).toBe(1)
  },
})

export const DividerSitsBetweenTheSubgroups = meta.story({
  args: {
    children: (
      <>
        <RecordGroupSubgroup title="Fees" />
        <RecordGroupDivider />
        <RecordGroupSubgroup title="Expenses" />
      </>
    ),
  },
  play: async ({ canvas }) => {
    const divider = box(canvas.getByRole('separator'))

    await expect(divider.top).toBeGreaterThanOrEqual(
      box(canvas.getByRole('button', { name: 'Fees' })).bottom,
    )
    await expect(divider.bottom).toBeLessThanOrEqual(
      box(canvas.getByRole('button', { name: 'Expenses' })).top,
    )
  },
})

export const SubgroupCountSitsBesideItsTitle = meta.story({
  render: () => <RecordGroupSubgroup count={4} meta="Draft" title="Fees" />,
  play: async ({ canvas }) => {
    const count = box(canvas.getByText('4'))

    await expect(count.left - box(canvas.getByText('Fees')).right).toBeLessThan(
      box(canvas.getByText('Draft')).left - count.right,
    )
  },
})

export const SubgroupChevronSitsAtTheEnd = meta.story({
  render: () => <RecordGroupSubgroup meta="Draft" title="Fees" />,
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole('button', { name: 'Fees Draft' })
    const chevron = box(trigger.querySelector('svg') as SVGElement)

    await expect(chevron.left).toBeGreaterThan(
      box(canvas.getByText('Draft')).right,
    )
    await expect(chevron.right).toBeCloseTo(box(trigger).right, 0)
  },
})

export const NotCollapsibleSubgroupRowsStartUnderItsTitle = meta.story({
  render: () => (
    <RecordGroupSubgroup collapsible={false} title="Fees">
      <ContractRows />
    </RecordGroupSubgroup>
  ),
  play: async ({ canvas }) => {
    const [firstLabel] = canvas.getAllByRole('term') as [HTMLElement]

    await expect(box(firstLabel).left).toBeCloseTo(
      box(canvas.getByText('Fees')).left,
      0,
    )
  },
})

export const MetricsSitSideBySideAtOneHeight = meta.story({
  render: () => (
    <RecordGroupView
      schema={contractMetricsSchema}
      value={contractMetricsValue}
    />
  ),
  play: async ({ canvas }) => {
    const [amount, paid] = ['Amount', 'Paid'].map((label) =>
      box(canvas.getByText(label).closest('dl') as HTMLElement),
    ) as [DOMRect, DOMRect]

    await expect(paid.left).toBeGreaterThanOrEqual(amount.right)
    await expect(paid.top).toBe(amount.top)
    await expect(paid.height).toBe(amount.height)
  },
})

export const BadgeSitsBeforeItsText = meta.story({
  render: () => (
    <RecordGroupView schema={signatureSchema} value={signatureValue} />
  ),
  play: async ({ canvas }) => {
    await expect(box(canvas.getByText('On track')).right).toBeLessThanOrEqual(
      box(canvas.getByText('due in 2 weeks')).left,
    )
  },
})

export const LongTitleWrapsBesideTheAction = meta.story({
  args: { title: longTitle },
  play: async ({ canvas }) => {
    const title = canvas.getByText(longTitle)
    const add = canvas.getByRole('button', { name: 'Add property' })

    await expect(isCut(title)).toBe(false)
    await expect(box(title).height).toBeGreaterThan(box(add).height)
    await expect(box(title).right).toBeLessThanOrEqual(box(add).left)
    await expect(box(add).right).toBeLessThanOrEqual(
      box(canvas.getByRole('region', { name: longTitle })).right + 0.5,
    )
  },
})

export const LongLabelIsCutBeforeItsValue = meta.story({
  args: {
    children: (
      <>
        <RecordGroupRow label={longLabel}>Oct 21</RecordGroupRow>
        <RecordGroupRow align="between" label={longLabel}>
          Oct 21
        </RecordGroupRow>
      </>
    ),
  },
  play: async ({ canvas }) => {
    const values = canvas.getAllByRole('definition')

    for (const label of canvas.getAllByText(longLabel))
      await expect(isCut(label)).toBe(true)
    for (const [index, term] of canvas.getAllByRole('term').entries())
      await expect(box(term).right).toBeLessThanOrEqual(
        box(values[index] as HTMLElement).left + 0.5,
      )
  },
})

export const LongEndValueLeavesRoomForItsLabel = meta.story({
  args: {
    children: (
      <RecordGroupRow align="between" label="Owner">
        <span className="truncate">{longValue}</span>
      </RecordGroupRow>
    ),
  },
  play: async ({ canvas }) => {
    await expect(isCut(canvas.getByText(longValue))).toBe(true)
    await expect(isCut(canvas.getByText('Owner'))).toBe(false)
  },
})

export const LongItemTitleIsCutBesideItsControl = meta.story({
  render: () => <SelectItemsGroup />,
  play: async ({ canvas }) => {
    const title = canvas.getByText(longInstallmentTitle)
    const control = canvas.getByRole('combobox', {
      name: /^Status of Installment 3/,
    })

    await expect(isCut(title)).toBe(true)
    await expect(box(title).right).toBeLessThanOrEqual(box(control).left)
    await expect(box(control).right).toBeLessThanOrEqual(
      box(canvas.getByRole('region', { name: 'Installments' })).right + 0.5,
    )
  },
})

export const LongLinkNameIsCutBeforeItsMeta = meta.story({
  args: {
    children: (
      <RecordGroupLink href="#/installments/third" meta="Scheduled">
        {longInstallmentTitle}
      </RecordGroupLink>
    ),
  },
  play: async ({ canvas }) => {
    await expect(isCut(canvas.getByText(longInstallmentTitle))).toBe(true)
    await expect(isCut(canvas.getByText('Scheduled'))).toBe(false)
  },
})

export const RowIconReplacesTheValueIcon = meta.story({
  args: {
    children: (
      <>
        <RecordGroupRow label="Stage">
          <SelectProperty
            ariaLabel="Stage"
            options={stageOptions}
            readOnly
            value="progress"
          />
        </RecordGroupRow>
        <RecordGroupRow label="Stage" leading={<svg aria-hidden="true" />}>
          <SelectProperty
            ariaLabel="Stage"
            options={stageOptions}
            readOnly
            value="progress"
          />
        </RecordGroupRow>
      </>
    ),
  },
  play: async ({ canvas }) => {
    const [plainIcon, replacedIcon] = canvas
      .getAllByRole('definition')
      .map((value) => value.querySelector('[data-slot="property-icon"]'))

    await expect(plainIcon).toBeVisible()
    await expect(replacedIcon).not.toBeVisible()
  },
})

export const ChecklistItemsTakeTheRowHeight = meta.story({
  args: {
    children: (
      <>
        <RecordGroupRow label="Amount">$ 42,000</RecordGroupRow>
        <Checklist
          {...checklistPtBr}
          ariaLabel="Steps"
          items={[{ completed: true, id: 'review', title: 'Review the terms' }]}
          locale="pt-BR"
          newItemTitle=""
          onCreate={() => undefined}
          onItemCompletionChange={() => undefined}
          onItemMove={() => undefined}
          onItemRename={() => undefined}
          onNewItemTitleChange={() => undefined}
          variant="plain"
        />
      </>
    ),
    variant: 'inset',
  },
  play: async ({ canvas }) => {
    const item = canvas
      .getByRole('checkbox', { name: 'Review the terms' })
      .closest('li') as HTMLElement

    await expect(box(item).height).toBe(box(canvas.getByRole('term')).height)
  },
})

export const ButtonLinkIsAsWideAsALink = meta.story({
  args: {
    children: (
      <ul>
        <li>
          <RecordGroupLink href="#/documents/draft">draft.pdf</RecordGroupLink>
        </li>
        <li>
          <RecordGroupLink render={<button type="button" />}>
            signed-agreement.pdf
          </RecordGroupLink>
        </li>
      </ul>
    ),
    variant: 'card',
  },
  play: async ({ canvas }) => {
    const link = box(canvas.getByRole('link', { name: 'draft.pdf' }))
    const button = box(
      canvas.getByRole('button', { name: 'signed-agreement.pdf' }),
    )

    await expect(button.left).toBeCloseTo(link.left, 0)
    await expect(button.right).toBeCloseTo(link.right, 0)
  },
})
