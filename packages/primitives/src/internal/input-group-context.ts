'use client'

import { type Context, createContext } from 'react'

/** Whether the surrounding `InputGroup` is disabled. */
export const InputGroupDisabledContext: Context<boolean> = createContext(false)
