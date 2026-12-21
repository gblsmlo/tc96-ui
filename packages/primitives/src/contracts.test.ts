import { describe, expect, expectTypeOf, test } from 'bun:test'
import {
  type ButtonContractProps,
  type ButtonSize,
  type ButtonVariant,
  buttonSizeNames,
  buttonVariantNames,
} from '@tc96/core/contracts/button'
import { type CardPartName, cardPartNames } from '@tc96/core/contracts/card'
import type { CheckboxContractProps } from '@tc96/core/contracts/checkbox'
import type { InputContractProps, InputSize } from '@tc96/core/contracts/input'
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
import type { InputProps } from '@tc96/primitives/input'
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
