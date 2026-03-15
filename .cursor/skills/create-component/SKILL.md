---
name: create-component
description: Add a UI component in Truemeds app under src/ui-components or src/screens, using design-system and icons. Use when creating buttons, cards, or new screens.
---

# Create Component

## Location

- **Primitives** (reusable, no app state): `packages/app/src/ui-components/ComponentName.tsx`; export from `ui-components/index.ts`.
- **Screens** (flow-specific): `packages/app/src/screens/ScreenName.tsx`; register in `navigation/componentRegistry.tsx` and add FlowState if new.

## Dependencies

- Use `@truemeds/design-system` for theme: `useThemePalette()`, `createStylesheet`, tokens.
- Use `../icons` for icons (or `src/icons`).
- Do not import store or io directly in `ui-components`; only in screens.

## Steps

1. Create component file; use functional component and StyleSheet or theme-aware styles.
2. Export from `ui-components/index.ts` or add to componentRegistry and FlowState if it is a screen.
