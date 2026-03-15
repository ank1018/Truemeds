---
name: add-redux-slice
description: Add a new Redux feature slice in Truemeds app following store/{feature}-store/ layout with createSlice, optional thunks, types, and co-located GraphQL. Use when adding a new domain (e.g. orders, profile) to the store.
---

# Add Redux Slice

## Layout

Create under `packages/app/src/store/{feature}-store/`:

- `{feature}-store.types.ts` – state and payload types
- `{feature}-store.slice.ts` – `createSlice` with reducers only (no side effects)
- `{feature}-store.thunks.ts` – optional `createAsyncThunk` that call `extra.runIO(action)`
- `query/*.graphql` – co-located operations

## Steps

1. Add types in `*-store.types.ts`.
2. Add slice in `*-store.slice.ts`; export reducer and actions.
3. Register reducer in `store/rootReducer.ts`.
4. If async: add thunks that use `extra.runIO` with `IOAction` (e.g. GRAPHQL, STORAGE_GET); add thunk to store extra via `createStore(runIO)` (already wired).
5. Add `.graphql` under `query/` if the feature needs GraphQL; run `yarn gql` to generate types.

## Example

```ts
// cart-store.slice.ts
const cartSlice = createSlice({ name: 'cart', initialState, reducers: { addItem, removeItem } });
// cart-store.thunks.ts
createAsyncThunk('cart/addToCart', async (payload, { dispatch, extra }) => {
  const result = extra.runIO({ type: 'GRAPHQL', payload: { query: '...', variables: payload } });
  // then dispatch slice actions
});
```
