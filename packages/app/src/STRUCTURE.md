# App structure

## UI layers

| Layer      | Folder       | State              | Role |
|-----------|--------------|--------------------|------|
| **Screen**   | `screens/`   | Yes (Redux + local) | Top-level route UI; uses `useSelector` / `useDispatch`; composes molecules and atoms. |
| **Molecule** | `molecules/` | Yes (Redux or local) | Composite components with state; dispatch thunks for side effects (IO). |
| **Atom**     | `atoms/`     | No (dumb)          | Presentational only; all data and callbacks via props. |

- **State updates**: Only through Redux **reducers** (slice actions).
- **Side effects**: Only through **thunks** that call `extra.runIO(IOAction)` (API, storage, navigation, etc.).

## Other folders

- **store/** – **Global** Redux stores only (cart, auth, products, checkout, wishlist, navigation, payment). Each has `{feature}-store.slice.ts`, `*.thunks.ts`, `*.types.ts`, `query/*.graphql`. See [store/README.md](store/README.md).
- **screens/{feature}/** – Screen + **local** store: `{feature}-store.slice.ts`, `*.thunks.ts`, `*.types.ts`, `query/*.graphql`, `{feature}.view.tsx` (e.g. `screens/home/`, `screens/product-detail/`).
- **molecules/{feature}/** – Molecule + **local** store: same pattern (e.g. `molecules/product-card/`, `molecules/add-to-cart-button/`).
- **navigation/** – FlowState, componentRegistry.
- **config/** – Env and app config.
- **utils/** – Pure helpers.
- **icons/** – Icon set.
- **ui-components/** – Shared primitives (re-exported from **atoms** where applicable).

## Dependency direction

Screens → molecules → atoms.  
Screens and molecules may import store (useSelector, useDispatch, thunks).  
Atoms do not import store or IO.
