# Store (Redux)

State is updated only through **reducers**. Side effects (API, storage, navigation) are performed by **thunks** that call the central **IO** layer (`fcRunIO`).

## Global vs local stores

- **Global stores** live in `store/`: cart, auth, products, checkout, wishlist, navigation, payment. Shared across the app.
- **Local stores** live next to their screen or molecule: `screens/home/`, `screens/product-detail/`, `molecules/product-card/`, `molecules/add-to-cart-button/`. Each has the same layout: **reducers**, **actions**, **types**, and optionally a view. `rootReducer` imports from both `store/` and these feature folders.

## Per-feature layout

```
store/
  {feature}-store/
    {feature}-store.reducers.ts  # createSlice – pure reducers only
    {feature}-store.actions.ts   # createAppThunks / createAppAsyncThunk – calls extra.runIO(IOAction)
    {feature}-store.types.ts     # types for state and payloads
    query/                       # co-located GraphQL (optional)
      *.graphql
```

Screens and molecules use the same pattern: `{name}.reducers.ts`, `{name}.actions.ts`, `{name}.types.ts`, `{name}.view.tsx` (screens).

- **Reducers**: `createSlice` with reducers. No side effects; no `fetch`, no `dispatch` of other slices inside reducers.
- **Actions**: `createAppThunks(prefix, { ... })` for no-arg thunks, or `createAppAsyncThunk` for thunks with args. All IO goes through `extra.runIO(action)`.
- **Types**: State shape and action payloads.
- **query/*.graphql**: Operations used by actions; run `yarn gql` to generate types.

## Flow

1. **UI** (screen/molecule) dispatches an **action thunk** (e.g. `addToCartThunk`).
2. Thunk calls **`extra.runIO(IOAction)`** (e.g. `graphQLIOAction({ query, variables })`).
3. **IO layer** (`@truemeds/io`) runs the effect; thunk gets the result.
4. Thunk **dispatches reducer actions** to update state (e.g. `setItemCount`, `addItem`).

Reducers never call IO. Thunks never mutate state directly; they dispatch reducer actions.
