---
"@tc96/ui": patch
---

`Card` sets its own radius: `--card-radius`, or `--radius-lg` when it is not set. Before, a rule of the theme CSS on `[data-slot="card"]` set it, so a card with another `data-slot` came out rounder than the rest. A card placed directly in a `CardFrame` follows the radius of the frame.
