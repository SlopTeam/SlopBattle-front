# Graph Report - SlopBattle-front  (2026-12-10)

## Corpus Check
- 98 files · ~138,462 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 55 file(s) not represented in the graph (top: .scss 22, (none) 18, .graphql 8)

## Summary
- 554 nodes · 959 edges · 49 communities (37 shown, 12 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- api/client.ts
- AGENTS.md
- layout/HeaderComponent.vue
- composables/useCardsPage.ts
- collection/CatalogueView.vue
- generated/graphql.ts
- collection/CardBrowser.vue
- generated/graphql.ts (2)
- tsconfig.app.json
- ui/FilterSelect.vue
- composables/useCardFilters.ts
- auth/RegisterView.vue
- package.json
- package.json (2)
- router/index.ts
- auth/AuthCallbackView.vue
- package.json (3)
- card/CardContent.vue
- auth/GoogleButton.vue
- package.json (4)
- auth/ChooseUsernameView.vue
- workflows/ci.yml
- auth/LoginView.vue
- package.json (5)
- workflows/ci.yml (2)
- __tests__/useCardsPage.spec.ts
- workflows/ci.yml (3)
- workflows/ci.yml (4)
- .oxlintrc.json
- api/auth.ts
- workflows/ci.yml (5)
- workflows/ci.yml (6)
- api/categories.ts
- .prettierrc.json
- package.json (6)
- e2e/tsconfig.json
- env.d.ts
- workflows/ci.yml (7)
- tsconfig.json
- package.json (7)
- package.json (8)
- package.json (9)
- codegen.ts
- index.html
- .mcp.json
- package.json (10)
- package.json (11)
- package.json (12)
- package.json (13)

## God Nodes (most connected - your core abstractions)
1. `vue` - 25 edges
2. `useAuthStore` - 22 edges
3. `AGENTS.md (SlopBattle front agent rules)` - 22 edges
4. `gql()` - 21 edges
5. `router` - 16 edges
6. `scripts` - 13 edges
7. `vue-router` - 13 edges
8. `with` - 12 edges
9. `UI guide: components, styles, tokens, rarities` - 12 edges
10. `Rarity` - 10 edges

## Surprising Connections (you probably didn't know these)
- `Copilot instructions` --semantically_similar_to--> `AGENTS.md (SlopBattle front agent rules)`  [INFERRED] [semantically similar]
  SlopBattle-front/.github/copilot-instructions.md → SlopBattle-front/AGENTS.md
- `A5: Front only, back problems become requests` --semantically_similar_to--> `Decide or ask policy / Ask-first boundaries`  [INFERRED] [semantically similar]
  SlopBattle-front/docs/agents/decisions.md → SlopBattle-front/AGENTS.md
- `categories` --indirect_call--> `getCategories()`  [INFERRED]
  SlopBattle-front/src/views/collection/CatalogueView.vue → SlopBattle-front/src/api/categories.ts
- `CSS custom property design tokens` --conceptually_related_to--> `Vue SFC conventions (script setup ts, scoped scss, BEM, multi-word names)`  [INFERRED]
  SlopBattle-front/docs/agents/ui.md → SlopBattle-front/AGENTS.md
- `gql()` --calls--> `getToken()`  [EXTRACTED]
  SlopBattle-front/src/api/client.ts → SlopBattle-front/src/api/token.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Agent documentation set** — slopbattle_front_agents_agents_md, slopbattle_front_docs_agents_api_api_guide, slopbattle_front_docs_agents_ui_ui_guide, slopbattle_front_docs_agents_recipes_recipes_guide, slopbattle_front_docs_agents_decisions_decisions_guide [EXTRACTED 1.00]
- **Back-end call flow (gql client, token, errors, unauthorized handler)** — slopbattle_front_docs_agents_api_gql_client, slopbattle_front_docs_agents_api_token_storage, slopbattle_front_docs_agents_api_apierror, slopbattle_front_docs_agents_api_unauthorized_handler [EXTRACTED 1.00]
- **API to UI card shape pipeline** — slopbattle_front_docs_agents_decisions_a6_api_ui_shapes_adapters, slopbattle_front_agents_two_card_types, slopbattle_front_docs_agents_recipes_show_backend_data_recipe, slopbattle_front_agents_rarity_dev_codes [INFERRED 0.85]

## Communities (49 total, 12 thin omitted)

### Community 0 - "api/client.ts"
Cohesion: 0.07
Nodes (34): axios, pinia, dependencies, axios@^1.20.0, pinia@^4.0.3, vue@^3.5.42, vue-router@^5.3.1, API_URL (+26 more)

### Community 1 - "AGENTS.md"
Cohesion: 0.08
Nodes (35): Copilot instructions, Pull request template, AGENTS.md (SlopBattle front agent rules), Definition of done checks (oxlint, eslint, type-check, vitest run, build-only, prettier --check), Generic error message "Une erreur est survenue, réessayez.", Git conventions (gitmoji commits, SCRUM-<n> branches, PRs to develop), Rarity dev codes and RARITY_LABELS, SlopBattle-back (NestJS GraphQL back repo) (+27 more)

### Community 2 - "layout/HeaderComponent.vue"
Cohesion: 0.09
Nodes (18): close(), dialog, onDialogClick(), open, auth, menuOpen, profileMenu, route (+10 more)

### Community 3 - "composables/useCardsPage.ts"
Cohesion: 0.21
Nodes (15): toCard(), toRarity(), Card, GetRaritiesQuery, ApiRarity, getRarities(), rarities, { gql } (+7 more)

### Community 4 - "collection/CatalogueView.vue"
Cohesion: 0.14
Nodes (14): CardType, getCardTypes(), GetCardTypesQuery, { gql }, useApi(), categories, categoryFilter, collator (+6 more)

### Community 5 - "generated/graphql.ts"
Cohesion: 0.15
Nodes (17): CardsFilterInput, Exact, GetCardTypesQueryVariables, GetCategoriesQueryVariables, GetMyProfileQuery, GetMyProfileQueryVariables, GetRaritiesQueryVariables, Incremental (+9 more)

### Community 6 - "collection/CardBrowser.vue"
Cohesion: 0.11
Nodes (11): columns, filters, numberFormat, page, pageSize, props, range, sort (+3 more)

### Community 7 - "generated/graphql.ts (2)"
Cohesion: 0.18
Nodes (16): CardsFilter, CardsPageParams, getCard(), getCards(), getCardsPage(), toFilterInput(), gql(), CardFieldsFragment (+8 more)

### Community 8 - "tsconfig.app.json"
Cohesion: 0.12
Nodes (15): @vue/tsconfig/tsconfig.dom.json, compilerOptions, noUncheckedIndexedAccess, paths, tsBuildInfoFile, exclude, extends, include (+7 more)

### Community 9 - "ui/FilterSelect.vue"
Cohesion: 0.16
Nodes (12): GroupFilter, model, props, selectedLabel, SelectOption, catalogueCards, collectionCards, OWNED_IDS (+4 more)

### Community 10 - "composables/useCardFilters.ts"
Cohesion: 0.17
Nodes (10): cards, CardFilters, CardSort, collator, comparators, normalize(), uniqueSorted(), useCardFilters() (+2 more)

### Community 11 - "auth/RegisterView.vue"
Cohesion: 0.16
Nodes (14): PASSWORD_MIN_LENGTH, USERNAME_MIN_LENGTH, auth, confirmation, email, errors, formError, password (+6 more)

### Community 12 - "package.json"
Cohesion: 0.13
Nodes (14): eslint, eslint-config-prettier, eslint-plugin-oxlint, eslint-plugin-playwright, eslint-plugin-vue, @vitest/eslint-plugin, @vue/eslint-config-typescript, eslint@^10.10.0 (+6 more)

### Community 13 - "package.json (2)"
Cohesion: 0.13
Nodes (14): jiti, @tsconfig/node24, vue-tsc, jiti@^2.7.0, @tsconfig/node24@^24.0.5, typescript@~6.0.0, vue-tsc@^3.3.11, engines (+6 more)

### Community 14 - "router/index.ts"
Cohesion: 0.23
Nodes (6): vue, app, redirectOnSessionExpiry(), router, vue-router, RouteMeta

### Community 15 - "auth/AuthCallbackView.vue"
Cohesion: 0.20
Nodes (12): @vue/test-utils, takeRememberedRedirect(), toInternalPath(), useAuthRedirect(), AuthError, auth, error, redirectAfterAuth (+4 more)

### Community 16 - "package.json (3)"
Cohesion: 0.14
Nodes (14): @graphql-codegen/typescript-operations, npm-run-all2, @vue/tsconfig, devDependencies, graphql@^17.1.0, @graphql-codegen/typescript-operations@^7.0.1, jsdom@^30.0.1, npm-run-all2@^9.0.3 (+6 more)

### Community 17 - "card/CardContent.vue"
Cohesion: 0.23
Nodes (7): dateFormat, formattedDate, props, props, icons, Rarity, RARITY_LABELS

### Community 18 - "auth/GoogleButton.vue"
Cohesion: 0.22
Nodes (7): vue-router, apiUrl(), emit, route, signIn(), clickGoogle(), rememberRedirect()

### Community 19 - "package.json (4)"
Cohesion: 0.15
Nodes (13): scripts, build, build-only, codegen, dev, format, lint, lint:eslint (+5 more)

### Community 20 - "auth/ChooseUsernameView.vue"
Cohesion: 0.17
Nodes (10): id, model, auth, error, formError, pending, redirectAfterAuth, router (+2 more)

### Community 21 - "workflows/ci.yml"
Cohesion: 0.18
Nodes (11): with, cache, cache-from, cache-to, context, node-version, password, push (+3 more)

### Community 22 - "auth/LoginView.vue"
Cohesion: 0.22
Nodes (10): auth, email, errors, formError, password, pending, redirectAfterAuth, route (+2 more)

### Community 23 - "package.json (5)"
Cohesion: 0.20
Nodes (7): vite, vite-plugin-vue-devtools, @vitejs/plugin-vue, vite@^8.2.2, vite-plugin-vue-devtools@^8.2.1, @vitejs/plugin-vue@^6.0.8, LEGACY_ENV

### Community 24 - "workflows/ci.yml (2)"
Cohesion: 0.22
Nodes (8): name, runs-on, jobs, ci, name, on, pull_request, push

### Community 25 - "__tests__/useCardsPage.spec.ts"
Cohesion: 0.25
Nodes (4): apiCard, { getCardsPage, getRarities }, rarities, SEARCH_DELAY

### Community 26 - "workflows/ci.yml (3)"
Cohesion: 0.33
Nodes (7): steps, steps, steps, if, name, run, uses

### Community 27 - "workflows/ci.yml (4)"
Cohesion: 0.29
Nodes (7): CHANNEL, PUBLISH, env, name, needs, runs-on, image

### Community 28 - ".oxlintrc.json"
Cohesion: 0.29
Nodes (6): categories, correctness, env, browser, plugins, $schema

### Community 29 - "api/auth.ts"
Cohesion: 0.29
Nodes (6): fetchMyProfile(), login(), register(), updateMyProfile(), credentials, { gql }

### Community 30 - "workflows/ci.yml (5)"
Cohesion: 0.33
Nodes (6): concurrency, if, name, needs, runs-on, deploy

### Community 31 - "workflows/ci.yml (6)"
Cohesion: 0.33
Nodes (6): CF_ACCESS_CLIENT_ID, CF_ACCESS_CLIENT_SECRET, PORTAINER_API_KEY, PORTAINER_URL, STACK_ID, env

### Community 32 - "api/categories.ts"
Cohesion: 0.40
Nodes (4): Category, getCategories(), GetCategoriesQuery, { gql }

### Community 33 - ".prettierrc.json"
Cohesion: 0.40
Nodes (4): printWidth, $schema, semi, singleQuote

### Community 35 - "e2e/tsconfig.json"
Cohesion: 0.50
Nodes (3): @tsconfig/node24/tsconfig.json, extends, include

### Community 36 - "env.d.ts"
Cohesion: 0.50
Nodes (3): ImportMeta, ImportMetaEnv, ViteTypeOptions

### Community 37 - "workflows/ci.yml (7)"
Cohesion: 0.50
Nodes (4): permissions, permissions, contents, packages

## Knowledge Gaps
- **7 isolated node(s):** `@vue/tsconfig/tsconfig.dom.json`, `BaseButton`, `@tsconfig/node24/tsconfig.json`, `BaseTag`, `index.html app shell` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 234 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vue` connect `router/index.ts` to `api/client.ts`, `layout/HeaderComponent.vue`, `composables/useCardsPage.ts`, `collection/CatalogueView.vue`, `collection/CardBrowser.vue`, `ui/FilterSelect.vue`, `composables/useCardFilters.ts`, `auth/RegisterView.vue`, `package.json (2)`, `auth/AuthCallbackView.vue`, `card/CardContent.vue`, `auth/ChooseUsernameView.vue`, `auth/LoginView.vue`, `__tests__/useCardsPage.spec.ts`?**
  _High betweenness centrality (0.218) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `gql()` (e.g. with `api/__tests__/auth.spec.ts` and `cards.spec.ts`) actually correct?**
  _`gql()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@vue/tsconfig/tsconfig.dom.json`, `BaseButton`, `@tsconfig/node24/tsconfig.json` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `api/client.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06857142857142857 - nodes in this community are weakly interconnected._
- **Why does `devDependencies` connect `package.json (3)` to `package.json (6)`, `package.json (7)`, `package.json (8)`, `package.json (9)`, `package.json`, `package.json (10)`, `package.json (2)`, `package.json (11)`, `package.json (12)`, `package.json (13)`, `package.json (5)`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Should `AGENTS.md` be split into smaller, more focused modules?**
  _Cohesion score 0.07624113475177305 - nodes in this community are weakly interconnected._
- **Why does `vue-router` connect `auth/GoogleButton.vue` to `api/client.ts`, `layout/HeaderComponent.vue`, `auth/RegisterView.vue`, `package.json (2)`, `router/index.ts`, `auth/AuthCallbackView.vue`, `auth/ChooseUsernameView.vue`, `auth/LoginView.vue`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._