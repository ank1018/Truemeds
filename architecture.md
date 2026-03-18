Architecture
Command-Query separation: Pure state updates (update) vs side effects (command) are clearly separated
Action-based IO: Centralized IO layer with typed action handlers
Feature/flow-based screens: Screens registered to named flows (e.g., FlowState.PAYMENT, FlowState.PRODUCT_DETAIL)
Slice-based state: Redux slices per domain with reducer + action files
Keep IO (API, storage, analytics) in a dedicated package so it's testable and swappable
Use Redux Toolkit: createSlice for pure reducers, createAsyncThunk for side effects
Co-locate reducer logic and async thunks; optional separate *.thunks.ts for complex effects

Folder structure
Monorepo Structure (Yarn Workspaces)
Use a Yarn Workspaces monorepo to enforce separation of concerns, enable independent testing, and support shared code across features.
ecommerce-app/
├── packages/
│   ├── app/                  	# Main app: screens, stores, navigation
│   ├── io/                   	# IO layer: API, storage, analytics, payments
│   ├── ui-components/         # Shared UI primitives (Button, Input, Card, etc.)
│   ├── design-system/         # Design tokens (colors, typography, spacing)
│   ├── icons/                	# SVG icon library
│   ├── utils/                	# Pure utility functions
│   ├── env/                  	# Environment configuration
│   ├── ci-cd/                	# Custom CI/CD GitHub Actions
│   └── tools/                	# CLI scaffolding and codegen
├── android/
├── ios/
├── mock-client/              	# MirageJS GraphQL mock server
├── e2e/                      	# Detox E2E tests
├── scripts/
├── index.js
├── package.json              	# workspaces: ["packages/*"]
├── tsconfig.json
├── babel.config.js
├── metro.config.js
└── .github/workflows/
The app package depends on io, ui-components, design-system, etc. -- never the reverse. io is the boundary between business logic and external systems.
Per-Feature Store Structure
store/{feature}-store/
├── {feature}-store.slice.ts       # createSlice with reducers
├── {feature}-store.thunks.ts    # createAsyncThunk for API/effects (optional)
├── {feature}-store.types.ts      # types
└── query/                       	    # GraphQL queries/mutations (co-located)
    └── add-to-cart-mutation.graphql
State Management
Use Redux and Redux Toolkit (@reduxjs/toolkit) with RTK Query for server state.
- RTK Query: Server data (products, posts). Custom baseQuery delegates to runIO so all API calls go through the IO layer. Hooks: useGetPostsQuery, useGetProductQuery, etc.
- Slices: cart, auth, products, checkout, wishlist for client state. Thunks for commands (storage, navigation, analytics).
Side Effect & IO Handling
side-effect management system that treats all side effects (API calls, navigation, storage, analytics, etc.) as first-class citizens.
Central IO Layer
const availableIO = (props) => ({
  ...RequestGQLIO(props),
  ...StorageIO,
  ...NavigatorIO,
  ...AnalyticsIO,
  ...FirebaseIO,
  // ...
})

// match(noop, availableIO(props))(action) maps action type → IO handler
Handled subscription IOs:
TIMER, TIMEOUT, GRAPHQL, NAVIGATION, EVENT_BUS, CONTEXT_IO, APPEARANCE

Advantages:
Separation of concerns
Actions describe what to do
IO handlers perform async work (API, storage, etc.)
Reducers update state only
Composability: IO handlers can call other handlers (network, cache, auth, etc.)
GQL IO → HTTP IO → Network layer
GQL IO → Storage IO → Cache layer
Testability
Actions return plain objects
Handlers are easy to mock
No side effects inside components


Centralized execution
All side effects go through one function (fcRunIO) for error handling, logging, and performance control
Centralized side effects
Developers don’t write async logic in multiple places. Everything follows one consistent pattern
Event bus for cross-screen updates (e.g., cart badge, login/logout)
GraphQL subscriptions for order status, inventory
Timer/subscription for session expiry, offer countdown
GraphQL IO
APQ (Automatic Persisted Queries) with fallback
Cache layer with max-age headers
Token refresh and 403 retry logic
Use graphql-request or Apollo Client with typed codegen; centralize token + error handling in a thin IO wrapper.
4. API / GraphQL Layer
Codegen Setup
Schema: Introspect from endpoint or use graphql.schema.json
Documents: ./src/**/*.graphql co-located with features
Preset: near-operation-file for generated types next to each query
Custom plugins: Add operationName, sha256Hash, intVariableKeys for APQ and validation
Scripts:
yarn gql – generate types and operations
yarn gql-update – fetch schema, then generate
5. Design System
Token Pipeline
Colors: global-tokens.ts → theme-tokens.ts → theme-palette.ts
Typography: theme-font.ts with FontFamily, FontWeight, FontSize
Figma sync: update-color.js, update-typography.js via Figma API
Theming
useThemePalette() / getColors(theme) for theme-aware colors
Semantic styles: header, title, subTitle, headline1
Stylesheet factory: FcStylesheetCreate / FanUIStylesheet for theme-aware styles
Define tokens for brand colors, product states (sale, out-of-stock), feedback (success, error), typography scale.
6. GitHub Workflows
We will add workflows for various purposes like Build & sign APK/AAB, Build & sign IPA,  Bundle size regression checks, AI code review etc.
7. Environment & Configuration
Use .env.staging, .env.deploy and switch via ENVFILE= for builds.
8. AI Usage
CI / Code Review
AI review workflow on PRs (e.g., Gemini 2.5 Pro via custom GitHub Action like FanCode ai-review.yml)
Automated feedback on code quality, security issues, and best practices
Development Workflow (.md, .skills, coding)
.cursor/rules/ – Project-specific rules (e.g., RULE.md) so AI follows our architecture, naming conventions, and patterns
AGENTS.md – Define AI agent roles, context, and constraints for pair programming
Agent Skills (.cursor/skills-cursor/ or .skills) – Reusable SKILL.md files for common tasks (e.g., create-component, add-redux-slice, run-tests)
In-editor AI (Cursor, GitHub Copilot) – Code completion, refactoring, test generation. Keep rules and docs updated so AI stays aligned
In-App AI
Product recommendations, search suggestions, chatbots (via backend/API integration)
Image enhancement – Use small on-device models (Core ML, TensorFlow Lite) for thumbnail upscaling, denoising, background removal. Reduces bandwidth and improves perceived quality (POC already done in FanCode)
9. Navigation & Flow Registry
Flow-State Map
Enum FlowState for each screen (e.g., FlowState.PAYMENT, FlowState.PRODUCT_DETAIL)
componentRegistry maps FlowState → component
Navigation actions use FlowState + NavigationType.PUSH / REPLACE / POP
