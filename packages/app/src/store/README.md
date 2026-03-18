# Store (Redux)

State is updated only through **reducers**. Side effects go through the central **IO** layer (`fcRunIO`).

- **Server state (queries/mutations)**: Use **RTK Query** via `useGetPostsQuery`, `useGetProductQuery`, etc. A custom `baseQuery` delegates to `runIO`, so all API calls still flow through the IO layer.
- **Commands (storage, navigation, analytics)**: Use **thunks** that call `extra.runIO(IOAction)`.

## Global vs local stores

- **Global stores** live in `store/`: cart, auth, products, checkout, wishlist, navigation, payment. Shared across the app.
- **Local stores** live next to their screen or molecule: `screens/home/`, `screens/product-detail/`, `molecules/product-card/`, `molecules/add-to-cart-button/`. Each has the same layout: **reducers**, **actions**, **types**, and optionally a view. `rootReducer` imports from both `store/` and these feature folders.

## Per-feature layout

```
store/
  api/
    baseApi.ts                   # createApi, baseQuery, tagTypes (empty endpoints)
    createIOBaseQuery.ts         # baseQuery that delegates to runIO
  products-store/
    products.api.ts              # injectEndpoints: getProduct, getHomeProducts
  {feature}-store/
    {feature}-store.reducers.ts
    {feature}-store.actions.ts
    ...
screens/home/
  home.api.ts                    # injectEndpoints: getPosts, getComments
  home.reducers.ts
  home.actions.ts
  ...
```

Screens and molecules use the same pattern: `{name}.reducers.ts`, `{name}.actions.ts`, `{name}.types.ts`, `{name}.view.tsx` (screens).

- **Reducers**: `createSlice` with reducers. No side effects; no `fetch`, no `dispatch` of other slices inside reducers.
- **Actions**: For commands (storage, navigation, analytics) use `createAppThunks` or `createAppAsyncThunk`; all IO goes through `extra.runIO(action)`. For server data, use RTK Query hooks (`useGetXQuery`, `useXMutation`).
- **Types**: State shape and action payloads.
- **query/*.graphql**: Operations used by actions; run `yarn gql` to generate types.

## Flow

**RTK Query (server data)**:
1. Component uses `useGetPostsQuery()` or `useGetProductQuery(id)`.
2. RTK Query’s custom `baseQuery` calls `runIO(graphQLIOAction(...))` or `runIO({ type: 'REST', ... })`.
3. IO layer executes the request; data is cached in the `api` slice.

**Thunks (commands)**:
1. UI dispatches a thunk (e.g. `addToCartThunk`, `testStorageThunk`).
2. Thunk calls `extra.runIO(IOAction)`.
3. IO layer runs the effect; thunk dispatches reducer actions to update state.

Reducers never call IO. Thunks never mutate state directly.
