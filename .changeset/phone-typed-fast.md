---
"@tc96/ui": patch
---

`PhoneInput`, `PhoneProperty` and the `phone` kind of the record schemas keep every digit of a number typed fast. Two keys with no pause between them could lose a digit and keep the field rendering without end.
