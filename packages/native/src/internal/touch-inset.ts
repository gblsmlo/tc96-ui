const minimumTarget = 44

/** The `hitSlop` that makes a control of this height answer touches over 44 points. */
export const touchInset = (height: number) =>
  Math.max(0, (minimumTarget - height) / 2)
