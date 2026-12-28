import { describe, expect, expectTypeOf, test } from 'bun:test'
import {
  type AlertDialogContractProps,
  type AlertDialogPartName,
  alertDialogPartNames,
} from '@tc96/core/contracts/alert-dialog'
import {
  type BadgeContractProps,
  type BadgeSize,
  type BadgeVariant,
  badgeSizeNames,
  badgeVariantNames,
} from '@tc96/core/contracts/badge'
import {
  type SelectPartName,
  type SelectSize,
  type SelectTriggerContractProps,
  selectPartNames,
} from '@tc96/core/contracts/select'
import type { SwitchContractProps } from '@tc96/core/contracts/switch'
import {
  type TabsContractProps,
  type TabsListContractProps,
  type TabsPartName,
  tabsPartNames,
} from '@tc96/core/contracts/tabs'
import {
  type ToggleGroupContractProps,
  type ToggleGroupPartName,
  toggleGroupPartNames,
} from '@tc96/core/contracts/toggle-group'
import * as alertDialog from '@tc96/primitives/alert-dialog'
import { type BadgeProps, badgeVariants } from '@tc96/primitives/badge'
import * as select from '@tc96/primitives/select'
import { Switch } from '@tc96/primitives/switch'
import * as tabs from '@tc96/primitives/tabs'
import * as toggleGroup from '@tc96/primitives/toggle-group'
import {
  type AlertContractProps,
  type AlertPartName,
  type AlertVariant,
  alertPartNames,
} from '@tc96/core/contracts/alert'
import {
  type ButtonContractProps,
  type ButtonSize,
  type ButtonVariant,
  buttonSizeNames,
  buttonVariantNames,
} from '@tc96/core/contracts/button'
import { type CardPartName, cardPartNames } from '@tc96/core/contracts/card'
import type { CheckboxContractProps } from '@tc96/core/contracts/checkbox'
import {
  type EmptyMediaContractProps,
  type EmptyMediaVariant,
  type EmptyPartName,
  emptyPartNames,
} from '@tc96/core/contracts/empty'
import {
  type FieldContractProps,
  type FieldPartName,
  fieldPartNames,
} from '@tc96/core/contracts/field'
import type { InputContractProps, InputSize } from '@tc96/core/contracts/input'
import {
  type SpinnerContractProps,
  type SpinnerSize,
  spinnerSizeNames,
} from '@tc96/core/contracts/spinner'
import {
  type TextAlign,
  type TextContractProps,
  type TextFamily,
  type TextForeground,
  type TextLeading,
  type TextSizeName,
  type TextTracking,
  type TextWeight,
  textAlignNames,
  textFamilyNames,
  textForegroundNames,
  textLeadingNames,
  textSizeNames,
  textTrackingNames,
  textWeightNames,
} from '@tc96/core/contracts/text'
import {
  Alert,
  AlertAction,
  AlertDescription,
  type AlertProps,
  AlertTitle,
} from '@tc96/primitives/alert'
import { type ButtonProps, buttonVariants } from '@tc96/primitives/button'
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@tc96/primitives/card'
import type { Checkbox } from '@tc96/primitives/checkbox'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  type EmptyMediaProps,
  EmptyTitle,
} from '@tc96/primitives/empty'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@tc96/primitives/field'
import type { InputProps } from '@tc96/primitives/input'
import { type SpinnerProps, spinnerSizes } from '@tc96/primitives/spinner'
import { type TextProps, textSizes, textVariants } from '@tc96/primitives/text'

const unknownName = 'not-in-the-contract'

function expectEveryNameStyled(
  names: readonly string[],
  classNameOf: (name: string) => string,
) {
  const unstyled = classNameOf(unknownName)
  const classNames = names.map(classNameOf)
  for (const className of classNames) expect(className).not.toBe(unstyled)
  expect(new Set(classNames).size).toBe(names.length)
}

describe('Button contract', () => {
  test('the web button styles every contract variant and size', () => {
    expectEveryNameStyled(buttonVariantNames, (variant) =>
      buttonVariants({ variant: variant as ButtonVariant }),
    )
    expectEveryNameStyled(buttonSizeNames, (size) =>
      buttonVariants({ size: size as ButtonSize }),
    )
  })

  test('the web props accept exactly the contract names', () => {
    expectTypeOf<
      NonNullable<ButtonProps['variant']>
    >().toEqualTypeOf<ButtonVariant>()
    expectTypeOf<NonNullable<ButtonProps['size']>>().toEqualTypeOf<ButtonSize>()
    expectTypeOf<ButtonContractProps>().toExtend<ButtonProps>()
  })
})

describe('Text contract', () => {
  test('the web text has the contract type scale', () => {
    expect([...textSizes]).toEqual([...textSizeNames])
  })

  test('the web text styles every contract name', () => {
    const groups = {
      align: textAlignNames,
      family: textFamilyNames,
      foreground: textForegroundNames,
      leading: textLeadingNames,
      size: textSizeNames,
      tracking: textTrackingNames,
      weight: textWeightNames,
    }
    for (const [group, names] of Object.entries(groups))
      expectEveryNameStyled(names, (name) =>
        textVariants({ [group]: name } as Parameters<typeof textVariants>[0]),
      )
    expect(textVariants({ truncate: true })).toContain('truncate')
  })

  test('the web props accept exactly the contract names', () => {
    expectTypeOf<NonNullable<TextProps['align']>>().toEqualTypeOf<TextAlign>()
    expectTypeOf<NonNullable<TextProps['family']>>().toEqualTypeOf<TextFamily>()
    expectTypeOf<
      NonNullable<TextProps['foreground']>
    >().toEqualTypeOf<TextForeground>()
    expectTypeOf<
      NonNullable<TextProps['leading']>
    >().toEqualTypeOf<TextLeading>()
    expectTypeOf<NonNullable<TextProps['size']>>().toEqualTypeOf<TextSizeName>()
    expectTypeOf<
      NonNullable<TextProps['tracking']>
    >().toEqualTypeOf<TextTracking>()
    expectTypeOf<NonNullable<TextProps['weight']>>().toEqualTypeOf<TextWeight>()
    expectTypeOf<TextContractProps>().toExtend<TextProps>()
  })
})

describe('Input contract', () => {
  test('the web props accept exactly the contract sizes', () => {
    expectTypeOf<
      Exclude<NonNullable<InputProps['size']>, number>
    >().toEqualTypeOf<InputSize>()
    expectTypeOf<InputContractProps>().toExtend<InputProps>()
  })
})

describe('Checkbox contract', () => {
  test('the web props accept the contract props', () => {
    expectTypeOf<CheckboxContractProps>().toExtend<
      Parameters<typeof Checkbox>[0]
    >()
  })
})

describe('Card contract', () => {
  test('the web card exports every contract part', () => {
    const webParts: Record<CardPartName, unknown> = {
      Card,
      CardAction,
      CardDescription,
      CardFooter,
      CardHeader,
      CardPanel,
      CardTitle,
    }
    for (const part of cardPartNames)
      expect(typeof webParts[part]).toBe('function')
  })
})

describe('Alert contract', () => {
  test('the web alert exports every contract part', () => {
    const webParts: Record<AlertPartName, unknown> = {
      Alert,
      AlertAction,
      AlertDescription,
      AlertTitle,
    }
    for (const part of alertPartNames)
      expect(typeof webParts[part]).toBe('function')
  })

  test('the web props accept exactly the contract names', () => {
    expectTypeOf<
      NonNullable<AlertProps['variant']>
    >().toEqualTypeOf<AlertVariant>()
    expectTypeOf<AlertContractProps>().toExtend<AlertProps>()
  })
})

describe('Empty contract', () => {
  test('the web empty exports every contract part', () => {
    const webParts: Record<EmptyPartName, unknown> = {
      Empty,
      EmptyContent,
      EmptyDescription,
      EmptyHeader,
      EmptyMedia,
      EmptyTitle,
    }
    for (const part of emptyPartNames)
      expect(typeof webParts[part]).toBe('function')
  })

  test('the web props accept exactly the contract names', () => {
    expectTypeOf<
      NonNullable<EmptyMediaProps['variant']>
    >().toEqualTypeOf<EmptyMediaVariant>()
    expectTypeOf<EmptyMediaContractProps>().toExtend<EmptyMediaProps>()
  })
})

describe('Field contract', () => {
  test('the web field exports every contract part', () => {
    const webParts: Record<FieldPartName, unknown> = {
      Field,
      FieldDescription,
      FieldError,
      FieldLabel,
    }
    for (const part of fieldPartNames)
      expect(typeof webParts[part]).toBe('function')
  })

  test('the web props accept the contract props', () => {
    expectTypeOf<FieldContractProps>().toExtend<Parameters<typeof Field>[0]>()
  })
})

describe('Spinner contract', () => {
  test('the web spinner has the contract sizes', () => {
    expect([...spinnerSizes]).toEqual([...spinnerSizeNames])
    expectTypeOf<
      NonNullable<SpinnerProps['size']>
    >().toEqualTypeOf<SpinnerSize>()
    expectTypeOf<SpinnerContractProps>().toExtend<SpinnerProps>()
  })
})

describe('Badge contract', () => {
  test('the web badge styles every contract name', () => {
    expectEveryNameStyled(badgeVariantNames, (variant) =>
      badgeVariants({ variant: variant as BadgeVariant }),
    )
    expectEveryNameStyled(badgeSizeNames, (size) =>
      badgeVariants({ size: size as BadgeSize }),
    )
  })

  test('the web props accept exactly the contract names', () => {
    expectTypeOf<
      NonNullable<BadgeProps['variant']>
    >().toEqualTypeOf<BadgeVariant>()
    expectTypeOf<NonNullable<BadgeProps['size']>>().toEqualTypeOf<BadgeSize>()
    expectTypeOf<BadgeContractProps>().toExtend<BadgeProps>()
  })
})

describe('AlertDialog contract', () => {
  test('the web dialog exports every contract part', () => {
    const webParts: Record<AlertDialogPartName, unknown> = alertDialog
    for (const part of alertDialogPartNames)
      expect(typeof webParts[part]).toBe('function')
  })

  test('the web props accept the contract props', () => {
    expectTypeOf<AlertDialogContractProps>().toExtend<
      Parameters<typeof alertDialog.AlertDialog>[0]
    >()
  })
})

describe('Select contract', () => {
  test('the web select exports every contract part', () => {
    const webParts: Record<SelectPartName, unknown> = select
    for (const part of selectPartNames)
      expect(typeof webParts[part]).toBe('function')
  })

  test('the web trigger accepts exactly the contract sizes', () => {
    type TriggerProps = Parameters<typeof select.SelectTrigger>[0]
    expectTypeOf<
      NonNullable<TriggerProps['size']>
    >().toEqualTypeOf<SelectSize>()
    expectTypeOf<SelectTriggerContractProps>().toExtend<TriggerProps>()
  })
})

describe('Tabs contract', () => {
  test('the web tabs export every contract part', () => {
    const webParts: Record<TabsPartName, unknown> = tabs
    for (const part of tabsPartNames)
      expect(typeof webParts[part]).toBe('function')
  })

  test('the web props accept the contract props', () => {
    expectTypeOf<TabsContractProps>().toExtend<
      Parameters<typeof tabs.Tabs>[0]
    >()
    expectTypeOf<TabsListContractProps>().toExtend<tabs.TabsListProps>()
    expectTypeOf<
      Required<TabsListContractProps>['size']
    >().toEqualTypeOf<tabs.TabsSize>()
    expectTypeOf<
      Required<TabsListContractProps>['variant']
    >().toEqualTypeOf<tabs.TabsVariant>()
  })
})

describe('ToggleGroup contract', () => {
  test('the web group exports every contract part', () => {
    const webParts: Record<ToggleGroupPartName, unknown> = toggleGroup
    for (const part of toggleGroupPartNames)
      expect(typeof webParts[part]).toBe('function')
  })

  test('the web props accept the contract props', () => {
    expectTypeOf<ToggleGroupContractProps>().toExtend<toggleGroup.ToggleGroupProps>()
  })
})

describe('Switch contract', () => {
  test('the web props accept the contract props', () => {
    expectTypeOf<SwitchContractProps>().toExtend<Parameters<typeof Switch>[0]>()
  })
})
