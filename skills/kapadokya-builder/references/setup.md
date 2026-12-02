# Consumer setup

Read this for package installation, import resolution, missing CSS or framework integration.

## Install and import

Add `@gosite/kapadokya` using the application's package manager. Respect the React and React DOM peer-dependency ranges declared by the package being installed.

```tsx
import { Button, Flex, Text } from '@gosite/kapadokya';
// Public subpaths allow focused component JS/CSS imports:
import { Button } from '@gosite/kapadokya/Button';
import { Flex } from '@gosite/kapadokya/Layout';
```

Subpaths follow component families rather than every exported name: charts come from `@gosite/kapadokya/Chart`, structural parts from `@gosite/kapadokya/Structure`, RangeCalendar from `Calendar`, and both date-picker families from `DatePicker`. Confirm the public export map before constructing an import path.

The root barrel loads CSS custom properties as a side effect; component subpaths ship CSS through their JS chunks. Use the bundler's CSS pipeline. Do not add guessed stylesheet paths or copy library source. Ordinary rendering needs no Kapadokya provider.

Date constructors and helpers are available separately from `@gosite/kapadokya/date`, which re-exports `@internationalized/date`. They are intentionally absent from the root barrel. Import component props/types from the same public path as the component.

## Framework integration

- **Vite SPA:** standard CSS import handling is sufficient.
- **Next.js:** add `@gosite/kapadokya` to the existing `transpilePackages` array for package CSS.
- **Remix/Vite SSR:** add `@gosite/kapadokya` to the existing `ssr.noExternal` array.
- **Other bundlers:** confirm that CSS imports from `node_modules` are processed.

```js
// Merge into the existing Next.js configuration.
const nextConfig = {
  transpilePackages: ['@gosite/kapadokya']
};
```

```ts
// Merge into the existing Vite SSR configuration.
import { defineConfig } from 'vite';

export default defineConfig({
  ssr: { noExternal: ['@gosite/kapadokya'] }
});
```

Preserve unrelated configuration entries. In Next.js App Router, put `"use client"` on the boundary that owns hooks, event handlers or browser APIs. Inspect the actual import/rendering path when diagnosing server/client errors.

For date and number formatting, use the application's locale setup. If an explicit React Aria `I18nProvider` is needed, import it from an explicitly declared dependency rather than assuming Kapadokya exports it.
