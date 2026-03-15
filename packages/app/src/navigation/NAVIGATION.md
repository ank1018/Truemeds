# Navigation & startup optimizations

This doc describes how we keep **time-to-interaction (TTI)** low with 30+ screens and 20+ bottom sheets without registering everything at once, and how **FlowState/registry** relates to **React Navigation v7 and typed routes**.

---

## Why FlowState + registry? (Thin abstraction, not a replacement)

**We still use React Navigation v7 with typed routes underneath.** The FlowState/registry layer does **not** replace React Navigation; it is a **thin abstraction** so that:

1. **Navigation can be triggered via a common action model** – Especially for SDUI (Server-Driven UI): the server sends “go to CART” or “open PRODUCT_DETAIL”, not “call `navigation.navigate('ProductDetail', { id: 'x' })`”.
2. **Decoupling** – SDUI actions, event bus, and the IO layer can trigger navigation by **FlowState** (and optional payload) without importing React Navigation or screen components. They stay agnostic of the actual navigator.
3. **Registry resolves FlowState → screen** – The app owns the mapping: FlowState → screen component (and, when using RN, FlowState → route name + params). So when IO/SDUI says “navigate to CART”, the app decides which React Navigation route and component that means.

So: **React Navigation v7 + typed routes = the real routing engine.** FlowState + registry = the **contract** used by IO, SDUI, and event bus, and the **bridge** that translates that into RN navigation and screen resolution.

---

## How the navigation flow works (with RN v7 underneath)

1. **Trigger** – Something needs to navigate:
   - User tap → component dispatches `navigate({ flowState: 'CART', navType: 'PUSH' })`.
   - SDUI action / event bus / IO layer dispatches the same action (they only know FlowState, not RN or screen imports).

2. **Action** – Redux (or a middleware) receives `navigate({ flowState, navType })`.

3. **Bridge** – The app translates FlowState into React Navigation:
   - FlowState → **typed route name** (e.g. `'Cart'`) and **typed params** (if any).
   - Call `navigationRef.navigate('Cart')` (or the typed equivalent). React Navigation owns the stack/tabs and history.

4. **Screen resolution** – For the active route, the app still uses the **registry** to get the component:
   - Route name (or FlowState derived from current route) → `getScreen(flowState)` → lazy-loaded screen component.
   - So the same registry used by SDUI/IO is used to resolve what to render for each RN route.

5. **Result** – React Navigation handles:
   - Stack/tab state, back stack, deep links, gestures.
   - Typed routes give type-safe params and route names.

FlowState/registry stays the single place that defines “what screen is CART / PRODUCT_DETAIL / etc.” so IO, SDUI, and the UI all stay in sync without coupling those layers to RN or screen imports.

---

## Current implementation note

Right now the app uses a **Redux-driven “stack”** (single `current` + `stack: FlowState[]`) and renders one screen from the registry. That matches the **same abstraction** (FlowState + registry); it just doesn’t use React Navigation yet. When you **migrate to React Navigation v7**:

- Keep: FlowState, registry, lazy loaders, and the `navigate(flowState, navType)` action used by IO/SDUI/event bus.
- Add: `NavigationContainer` + stack/tab navigators with **typed routes**.
- Add: A **bridge** that listens to `navigate(flowState, navType)` and calls `navigation.navigate(routeName, params)` (and optionally syncs RN state back to Redux if needed).
- Screens are still resolved via the registry; they just become the `component` for each React Navigation screen (or you map route → FlowState and then use the registry to get the component).

So the answer is correct for your case: **use React Navigation v7 with typed routes underneath; FlowState/registry is the thin abstraction so navigation can be triggered from SDUI, event bus, and IO without coupling those layers to React Navigation or screen imports.**

---

## Goals (TTI & structure)

- **Lazy screen registration** – Screens load when first navigated to, not at app startup.
- **Navigation split by feature** – No single giant navigation file; each feature owns its loaders.
- **Critical path only at startup** – Splash → Auth → Home → Main tab; rest are lazy.
- **Light root** – Heavy providers only wrap the navigator or screens that need them.

## Current setup

### 1. Lazy component registry

- **`navigation/componentRegistry.tsx`** – Exposes `getScreen(flowState)` and a backward-compatible `componentRegistry` (Proxy) that resolves screens on first access.
- **`navigation/loaders/`** – Feature-based loaders:
  - **`critical.ts`** – Screens needed for first paint (e.g. HOME, AUTH). Imported at app init.
  - **`shop.ts`** – Product, Cart, Checkout, Payment (lazy via `require()`).
  - **`account.ts`** – Wishlist and other account screens (lazy).

Screens that are not in `critical.ts` are required **inside loader functions**. Metro does not execute those `require()` calls until the function runs, so module init is deferred until first navigation to that screen.

### 2. Metro and inline requires

- `require()` inside a function (e.g. `getCartScreen()`) runs only when that function is called.
- That defers parsing and execution of the screen module until the user navigates to that flow.
- For stricter code-splitting, you can enable Metro’s `inlineRequires` (or equivalent) so more modules are loaded on demand; the current pattern already defers execution of non-critical screens.

### 3. Adding new screens (30+ screens / 20+ bottom sheets)

- **New FlowState** – Add the value in `navigation/flow-state.ts` and register the loader.
- **New loader** – Add a loader file under `navigation/loaders/` (e.g. `orders.ts`, `bottom-sheets.ts`) that returns the component via `require('../../screens/...')`.
- **Register** – In `loaders/index.ts`, add the new flow state and its loader to the `loaders` map.
- Keep **critical** set to the minimal set: Splash (if any), Auth, Home, and main-tab shell only.

### 4. Bottom sheets

- Treat bottom sheets as separate flow states (or a dedicated “sheet” registry) and register them in their own loader file (e.g. `loaders/bottom-sheets.ts`).
- Use the same lazy pattern: `require()` inside a getter so the sheet component loads on first open.

### 5. Heavy providers

- Avoid mounting heavy providers (e.g. video, analytics, portals) at the root if they’re only needed in certain flows.
- Wrap only the navigator or the screens that need them so startup stays light.

### 6. Optional: getFlowStateMap()

If you introduce a `getFlowStateMap()` (e.g. for modals/sheets or deeplinks), build it from the same loader map so it stays consistent and doesn’t force eager loading of all screens.

## Summary

| Optimization              | How we do it |
|--------------------------|--------------|
| Lazy screen registration | Loaders in `loaders/`; `require()` inside getters; only critical in `critical.ts`. |
| Split by feature         | One loader file per feature (shop, account, etc.); central `loaders/index.ts` aggregates. |
| Critical path preload   | HOME, AUTH (and later Splash/Main tab) imported in `loaders/critical.ts`. |
| Deferred module init     | Non-critical screens required only when their loader is first called. |
| Light root               | Keep heavy providers out of the root; wrap only the relevant navigator/screens. |

This keeps startup fast on low-end devices while scaling to many screens and bottom sheets.
