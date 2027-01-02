/** Whether the style sheets give the element a solid outline in forced colors, where the browser drops the box shadow of a focus ring. A story cannot turn forced colors on. */
export const hasForcedColorsOutline = (element: Element): boolean => {
  const applies = (rule: CSSRule): boolean =>
    !(rule instanceof CSSStyleRule) || element.matches(rule.selectorText)
  const search = (rules: CSSRuleList, forced: boolean): boolean =>
    [...rules].some((rule) => {
      if (!applies(rule)) return false
      const { style } = rule as CSSStyleRule
      if (forced && style?.outlineStyle === 'solid') return true
      const inForced =
        forced ||
        (rule instanceof CSSMediaRule &&
          rule.conditionText.includes('forced-colors: active'))
      return 'cssRules' in rule
        ? search((rule as CSSGroupingRule).cssRules, inForced)
        : false
    })
  return [...document.styleSheets].some((sheet) =>
    search(sheet.cssRules, false),
  )
}
