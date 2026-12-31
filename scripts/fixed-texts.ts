import ts from 'typescript'

const textAttribute =
  /^(?:alt|description|heading|label|placeholder|title|aria-(?:description|label|roledescription|valuetext)|\w+(?:Description|Label|Text|Title))$/

const defaultedName = /[Dd]escription|[Ll]abel|[Pp]laceholder|[Tt]ext|[Tt]itle/

/** Printed on the keyboard, or a unit: the same in every language. */
const sameInEveryLanguage = new Set(['Esc', 'Shift', 'XP'])

const isText = (value: string) =>
  /\p{L}{2,}/u.test(value) &&
  /^\p{Lu}|\s/u.test(value.trim()) &&
  !sameInEveryLanguage.has(value.trim())

const nameOf = (node: ts.Node) => node.getText().replaceAll(/['"]/g, '')

/** The texts a component writes by itself, which no language can replace. */
export function fixedTextsOf(sourceFile: ts.SourceFile) {
  const found: { node: ts.Node; text: string }[] = []
  const readValue = (node: ts.Expression): void => {
    if (ts.isStringLiteralLike(node)) {
      if (isText(node.text)) found.push({ node, text: node.text })
    } else if (ts.isTemplateExpression(node)) {
      const words = [
        node.head.text,
        ...node.templateSpans.map(({ literal }) => literal.text),
      ]
      if (words.some((word) => /\p{L}{2,}/u.test(word)))
        found.push({ node, text: node.getText() })
    } else if (ts.isConditionalExpression(node)) {
      readValue(node.whenTrue)
      readValue(node.whenFalse)
    } else if (ts.isBinaryExpression(node)) {
      readValue(node.left)
      readValue(node.right)
    } else if (ts.isParenthesizedExpression(node)) readValue(node.expression)
  }
  const visit = (node: ts.Node) => {
    if (ts.isJsxText(node)) {
      const text = node.text.trim()
      if (/\p{L}{2,}/u.test(text) && !sameInEveryLanguage.has(text))
        found.push({ node, text })
    } else if (
      ts.isJsxAttribute(node) &&
      textAttribute.test(nameOf(node.name))
    ) {
      const value = node.initializer
      if (value && ts.isStringLiteral(value)) readValue(value)
      else if (value && ts.isJsxExpression(value) && value.expression)
        readValue(value.expression)
    } else if (
      ts.isJsxExpression(node) &&
      node.expression &&
      (ts.isJsxElement(node.parent) || ts.isJsxFragment(node.parent))
    )
      readValue(node.expression)
    else if (
      (ts.isBindingElement(node) || ts.isParameter(node)) &&
      node.initializer &&
      defaultedName.test(
        nameOf((ts.isBindingElement(node) && node.propertyName) || node.name),
      )
    )
      readValue(node.initializer)
    else if (
      ts.isPropertyAssignment(node) &&
      textAttribute.test(nameOf(node.name))
    )
      readValue(node.initializer)
    ts.forEachChild(node, visit)
  }
  visit(sourceFile)
  return found
}
