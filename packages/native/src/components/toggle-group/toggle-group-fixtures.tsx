import {
  ToggleGroup,
  ToggleGroupItem,
  type ToggleGroupProps,
} from './toggle-group'

export interface SpeedGroupProps extends ToggleGroupProps {
  disabledItem?: string
}

export const SpeedGroup = ({ disabledItem, ...props }: SpeedGroupProps) => (
  <ToggleGroup aria-label="Speed" defaultValue={['1']} {...props}>
    {['0.5', '0.75', '1', '1.25'].map((speed) => (
      <ToggleGroupItem
        disabled={speed === disabledItem}
        key={speed}
        value={speed}
      >
        {`${speed}×`}
      </ToggleGroupItem>
    ))}
  </ToggleGroup>
)
