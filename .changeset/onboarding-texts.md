---
'@tc96/ui': minor
---

`Onboarding1` is another screen, with one question at a time, and `Onboarding2` is new.

Change in your code:

- `onboarding1Labels` of `@tc96/ui/locales/pt-BR/blocks/application` loses `errorTitle`, `finish`, `label`, `stepOf`, `steps` and `successDescription`, and `successTitle` is now a function that takes the name of the organization. If your copy of `onboarding-1` imports them, write its texts in your app.
