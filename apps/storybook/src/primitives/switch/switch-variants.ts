export type SwitchSizeName = 'default' | 'small'

export const switchSizeClasses: Record<SwitchSizeName, string | undefined> = {
  default: undefined,
  small: '[--thumb-size:--spacing(4)] sm:[--thumb-size:--spacing(3)]',
}
