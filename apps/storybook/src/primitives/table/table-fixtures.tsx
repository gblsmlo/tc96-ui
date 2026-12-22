import { CardFrame } from '@tc96/primitives/card'
import { Checkbox } from '@tc96/primitives/checkbox'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  type TableProps,
  TableRow,
} from '@tc96/primitives/table'
import type { ComponentType } from 'react'

export const caption = 'Projects this quarter.'

export const projects = [
  { budget: '$12,400', name: 'Website', status: 'Active', team: 'Design' },
  { budget: '$8,750', name: 'Mobile app', status: 'Paused', team: 'Product' },
  { budget: '$5,200', name: 'Billing API', status: 'Active', team: 'Platform' },
  { budget: '$2,900', name: 'Help center', status: 'Done', team: 'Support' },
]

export const columns = ['Project', 'Status', 'Team', 'Budget']

export const TableCanvas = (Story: ComponentType) => (
  <div className="w-xl max-w-full">
    <Story />
  </div>
)

type ProjectsTableProps = TableProps & {
  empty?: boolean
  footer?: boolean
  selectedRow?: boolean
  selection?: boolean
}

export const ProjectsTable = ({
  empty = false,
  footer = false,
  selectedRow = false,
  selection = false,
  ...props
}: ProjectsTableProps) => {
  const columnCount = columns.length + (selection ? 1 : 0)
  return (
    <Table {...props}>
      <TableCaption>{caption}</TableCaption>
      <TableHeader>
        <TableRow>
          {selection ? (
            <TableHead>
              <Checkbox
                aria-label="Select all rows"
                indeterminate={selectedRow}
              />
            </TableHead>
          ) : null}
          <TableHead>Project</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Team</TableHead>
          <TableHead className="text-right">Budget</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {empty ? (
          <TableRow>
            <TableCell className="h-24 text-center" colSpan={columnCount}>
              No results.
            </TableCell>
          </TableRow>
        ) : (
          projects.map((project, index) => {
            const selected = selectedRow && index === 1
            return (
              <TableRow
                data-state={selected ? 'selected' : undefined}
                key={project.name}
              >
                {selection ? (
                  <TableCell>
                    <Checkbox
                      aria-label={`Select ${project.name}`}
                      defaultChecked={selected}
                    />
                  </TableCell>
                ) : null}
                <TableCell>{project.name}</TableCell>
                <TableCell>{project.status}</TableCell>
                <TableCell>{project.team}</TableCell>
                <TableCell className="text-right">{project.budget}</TableCell>
              </TableRow>
            )
          })
        )}
      </TableBody>
      {footer ? (
        <TableFooter>
          <TableRow>
            <TableCell colSpan={columnCount - 1}>Total</TableCell>
            <TableCell className="text-right">$29,250</TableCell>
          </TableRow>
        </TableFooter>
      ) : null}
    </Table>
  )
}

export const ProjectsInCardFrame = (props: ProjectsTableProps) => (
  <CardFrame>
    <ProjectsTable {...props} variant="card" />
  </CardFrame>
)

export const RowHeaderTable = () => (
  <Table>
    <TableCaption>{caption}</TableCaption>
    <TableBody>
      {projects.map((project) => (
        <TableRow key={project.name}>
          <TableHead scope="row">{project.name}</TableHead>
          <TableCell>{project.status}</TableCell>
          <TableCell className="text-right">{project.budget}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
)

export const NarrowScrollRegion = (props: TableProps) => (
  <div aria-label="Sidebar" className="w-56" role="group">
    <ProjectsTable
      {...props}
      render={
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- a container that scrolls must be reachable by keyboard (axe scrollable-region-focusable)
        <section aria-label="Projects" tabIndex={0} />
      }
    />
  </div>
)
