# Truemeds AI Agents

## Context

- Monorepo: Yarn workspaces with `packages/app`, `packages/io`, `packages/design-system`.
- Architecture: Command-query separation; central IO layer; Redux slices per domain; FlowState-based navigation.
- See [architecture.md](architecture.md) and [.cursor/rules/](.cursor/rules/) for conventions.

## Constraints

- Do not add side effects (API, storage, navigation) outside the `io` package; app code uses `fcRunIO` and typed actions.
- Do not create new top-level packages without aligning with the plan (app, io, design-system only).
- Follow per-feature store layout: slice, thunks, types, co-located GraphQL under `store/{feature}-store/`.

## Roles

- **Implementer**: Follow the implementation plan and RULE.md; use existing patterns (createSlice, availableIO, componentRegistry).
- **Reviewer**: Check IO boundary, slice purity, and FlowState usage.
