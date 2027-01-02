---
name: primitive-test-audit
description: Audits the stories and tests of one component of packages/primitives by breaking the component on purpose, in memory, and seeing which tests notice. Returns keep, fix, remove or create per test and changes nothing. Use when someone says "audit the tests of Button", "do these tests prove anything", "which tests are missing" or "what can we cut". Applies the method of the test-audit skill to one primitive. Not for the component itself (primitive-audit), the tests of the whole project (test-audit) or writing the stories (sb-writer).
---

# Audit the tests of a primitive

The method is the one of the `tc96:test-audit` skill, on one component: first what
cannot break, then the tests, then a fault to prove each answer. A test counts only
when it was seen red (`TEST-AUDIT-03`). Change no file of the repository.

## Steps

1. **List the promises**, from the component alone, before opening a test: each prop,
   each state, what `render` changes, the keyboard, the focus.
2. **Run** `bun run test:primitive <name>`. It has to be green.
3. **Read every test**, one by one: the stories of `apps/storybook/src/primitives/<name>/`
   and the lines on it in `packages/primitives/src/*.test.ts*`. Write which promise each
   one proves, and compare its name with what it asserts.
4. **Break each promise**, one fault at a time, with the config below, and write which
   tests go red.
5. **Decide**, with the table.

| What happened | Decision |
|---|---|
| red for its promise | keep |
| a promise with no red test | create the test, or fix the one whose name promises it |
| red only together with others that prove the same | remove |
| passes, and the component is wrong | report the defect first |

A story with no `play` still proves the render and the accessibility check: it is not
a weak test.

## The fault

Save this as `fault.mts` in a temporary folder. It changes the code only in the memory
of the test, so the file of the component stays as it is.

```ts
import base from '<root>/apps/storybook/vitest.config.ts'

const { FILE = '', FROM = '', TO = '' } = process.env

export default {
  ...base,
  plugins: [
    ...(base.plugins ?? []),
    {
      name: 'fault',
      enforce: 'pre',
      transform(code: string, id: string) {
        if (!id.split('?')[0]?.endsWith(FILE)) return
        if (code.split(FROM).length !== 2) throw new Error('fault not applied')
        console.log('fault applied')
        return { code: code.replace(FROM, () => TO), map: null }
      },
    },
  ],
}
```

From `apps/storybook`:

```sh
FILE=components/button.tsx FROM='<line>' TO='<broken line>' \
  bunx vitest run --config <tmp>/fault.mts --root . --project=storybook --maxWorkers=2 src/primitives/<name>/
```

A run that does not print `fault applied` proves nothing. Nor does a fault with no
effect on the screen of the test: `h-12` changes nothing where `sm:h-7` wins.

## Report

```
Scope: <component> · <n> tests read · <n> faults, <n> caught
Defects: <what is wrong in the component, or none>
| Test | Proves | Decision |
| Fault | Caught by |
Missing: <promise with no test, one line each>
Not checked: <what and why, or nothing>
```
