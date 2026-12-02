---
'@gosite/kapadokya': minor
---

Spacing, rounding, typography, and surface colors now read from `@gosite/design-tokens`. Breaking: the `--sp-*`, `--rounding-*`, and `--bg-*`/`--fg-*`/`--bd-*`/`--sh-*` custom properties on `Box` are now private; set `size-space-*`, `size-radius-*`, and `color-surface-*` instead.
