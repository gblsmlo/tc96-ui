import { cva } from 'class-variance-authority'

export const searchInputVariants = cva('', {
  defaultVariants: { variant: 'default' },
  variants: {
    variant: {
      default: '',
      outline: 'bg-transparent dark:bg-transparent',
    },
  },
})
