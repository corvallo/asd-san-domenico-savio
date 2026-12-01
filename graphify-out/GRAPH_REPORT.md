# Graph Report - asd-san-domenico-savio  (2026-12-01)

## Corpus Check
- 320 files · ~67,001 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: .css 3, (none) 2, .ico 1)

## Summary
- 1018 nodes · 2128 edges · 59 communities (45 shown, 14 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 7 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b0e7b533`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- hero-media.tsx
- Container
- reels.tsx
- carousel-context.tsx
- @base-ui/react
- Button
- navigation-menu/index.ts
- sheet/index.ts
- field.types.ts
- react
- checkbox.tsx
- content.config.ts
- avatar/index.ts
- events.tsx
- contact.tsx
- package.json
- dependencies
- aliases
- Next.js
- .oxfmtrc.json
- PhotoPlaceholder
- Feature-Sliced Design (FSD) v2.1
- astro.config.mjs
- .oxlintrc.json
- scripts
- tsconfig.json
- Layer Structure Reference
- Image pipeline and art direction
- Feature-Sliced Design contract
- Visual fidelity contract
- Codex repository contract
- Small-task contract
- textarea.tsx
- Tailwind CSS and Tailwind Variants
- astro-react.md
- pnpm-workspace.yaml
- README.md
- Migration Guide
- Cross-Import Resolution Patterns
- Authentication
- State management: TanStack Query (React Query)
- label.tsx
- node-ical
- How to keep entities clean
- Asset Handling
- tailwind-variants
- Skill evaluation cases
- Growth Walkthrough
- lightbox.astro
- package.json

## God Nodes (most connected - your core abstractions)
1. `tailwind-variants` - 69 edges
2. `@base-ui/react` - 55 edges
3. `react` - 41 edges
4. `Container()` - 27 edges
5. `Button()` - 23 edges
6. `fieldStyles` - 19 edges
7. `PhotoPlaceholder()` - 19 edges
8. `selectStyles` - 19 edges
9. `navigationMenuStyles` - 17 edges
10. `cardStyles` - 15 edges

## Surprising Connections (you probably didn't know these)
- `Da fare / non definito` --references--> `PhotoFrame()`  [INFERRED]
  design-reference/CLAUDE.md → src/shared/ui/photo-frame/photo-frame.tsx
- `Carousel()` --calls--> `usePrefersReducedMotion()`  [EXTRACTED]
  src/features/carousel/ui/carousel.tsx → src/shared/hooks/use-prefers-reduce-motion.tsx
- `ContactRequestForm()` --calls--> `Button()`  [EXTRACTED]
  src/features/contact-request/ui/contact-request-form.tsx → src/shared/ui/button/button.tsx
- `MobileNavigation()` --calls--> `BrandMark()`  [EXTRACTED]
  src/features/main-navigation/ui/mobile-navigation.tsx → src/features/logo/ui/brand-mark.tsx
- `MainNavigation()` --calls--> `isActivePath()`  [EXTRACTED]
  src/features/main-navigation/ui/main-navigation.tsx → src/features/main-navigation/lib/is-active-path.ts

## Import Cycles
- None detected.

## Communities (59 total, 14 thin omitted)

### Community 0 - "hero-media.tsx"
Cohesion: 0.14
Nodes (20): getServerSnapshot(), getSnapshot(), subscribe(), usePrefersReducedMotion(), useSlideshow(), HeroAction, HeroActions(), HeroActionsProps (+12 more)

### Community 1 - "Container"
Cohesion: 0.05
Nodes (30): getClub(), Club, SocialLink, BrandMark(), BrandMarkProps, Logo(), PageContent(), PageContentProps (+22 more)

### Community 2 - "reels.tsx"
Cohesion: 0.16
Nodes (15): getReels(), Reel, ReelCard(), reelCardStyles, ReelPlayBadge(), reelPlayBadgeStyles, ReelTrack(), ReelTrackProps (+7 more)

### Community 3 - "carousel-context.tsx"
Cohesion: 0.10
Nodes (29): embla-carousel, useBasicCarousel(), useCarousel(), useCarouselActions(), useOGLCarousel(), fragment, vertex, CarouselContext (+21 more)

### Community 4 - "@base-ui/react"
Cohesion: 0.16
Nodes (22): lucide-react, SelectContent(), SelectGroup(), SelectItem(), SelectLabel(), SelectScrollDownButton(), SelectScrollUpButton(), Select() (+14 more)

### Community 5 - "Button"
Cohesion: 0.10
Nodes (31): applyTheme(), getServerSnapshot(), getSnapshot(), subscribe(), ThemeSwitcher(), toggleTheme(), Button(), buttonVariants (+23 more)

### Community 6 - "navigation-menu/index.ts"
Cohesion: 0.14
Nodes (27): @base-ui/react, MainNavigation(), MainNavigationProps, navigationLinkStyle, navigationListStyle, navigationStyle, NavigationMenuContent(), NavigationMenuIndicator() (+19 more)

### Community 7 - "sheet/index.ts"
Cohesion: 0.12
Nodes (30): isActivePath(), normalize(), groupStyles, MenuToggleIcon(), MenuToggle(), MenuToggleProps, MobileNavigation(), MobileNavigationProps (+22 more)

### Community 8 - "field.types.ts"
Cohesion: 0.16
Nodes (22): FieldContent(), FieldDescription(), FieldError(), Field(), FieldGroup(), FieldLabel(), FieldLegend(), FieldSeparator() (+14 more)

### Community 9 - "react"
Cohesion: 0.15
Nodes (15): react, CardAction(), Card(), CardContent(), CardDescription(), CardFooter(), CardHeader(), cardStyles (+7 more)

### Community 10 - "checkbox.tsx"
Cohesion: 0.56
Nodes (5): Checkbox(), CheckboxIndicator(), checkboxStyles, CheckboxIndicatorProps, CheckboxProps

### Community 11 - "content.config.ts"
Cohesion: 0.08
Nodes (23): astro@^7.4.5, astro, collections, clubCollection, getCourses(), courseCollection, Course, disciplineCollection (+15 more)

### Community 12 - "avatar/index.ts"
Cohesion: 0.31
Nodes (13): Avatar(), AvatarBadge(), AvatarFallback(), AvatarGroup(), AvatarGroupCount(), AvatarImage(), avatarStyles, AvatarBadgeProps (+5 more)

### Community 13 - "events.tsx"
Cohesion: 0.13
Nodes (17): CALENDAR_ICS_URLS, dateFormat, getCalendarEvents(), Occurrence, text(), timeFormat, getEvents(), ClubEvent (+9 more)

### Community 14 - "contact.tsx"
Cohesion: 0.18
Nodes (11): ContactRequestForm(), fields, contactRequestFormStyles, Input(), inputStyles, InputProps, Contact(), contactStyles (+3 more)

### Community 15 - "package.json"
Cohesion: 0.15
Nodes (13): devDependencies, @astrojs/compiler-rs@^0.5.2, oxfmt@^0.76.0, oxlint@^1.91.0, tailwindcss@^4.3.5, tw-animate-css@^1.4.0, @types/node@^26.6.6, @astrojs/compiler-rs (+5 more)

### Community 16 - "dependencies"
Cohesion: 0.12
Nodes (16): dependencies, @base-ui/react@^1.9.0, embla-carousel@^8.6.0, embla-carousel-fade@^8.6.0, embla-carousel-react@^8.6.0, lucide-react@^1.73.0, react@^19.3.1, tailwind-variants@^4.0.2 (+8 more)

### Community 17 - "aliases"
Cohesion: 0.13
Nodes (14): aliases, components, hooks, lib, ui, utils, rsc, $schema (+6 more)

### Community 18 - "Next.js"
Cohesion: 0.07
Nodes (29): App Router, Astro, Database access, Directory structure, Directory structure, Directory structure, Directory structure, Directory structure (+21 more)

### Community 19 - ".oxfmtrc.json"
Cohesion: 0.18
Nodes (10): astro, ignorePatterns, jsxSingleQuote, printWidth, $schema, semi, singleQuote, sortImports (+2 more)

### Community 20 - "PhotoPlaceholder"
Cohesion: 0.08
Nodes (29): Contenuto della cartella, Cosa NON fare, Da fare / non definito, Decisioni di design prese, Ordine di lavoro suggerito, Regole di sviluppo, Sito società di pattinaggio artistico, Stack e metodologia (+21 more)

### Community 21 - "Feature-Sliced Design (FSD) v2.1"
Cohesion: 0.07
Nodes (29): 10. Conditional references, 1. Core philosophy & layer overview, 2. Decision framework, 3. Quick placement table, 4-1. Import only from lower layers, 4-2. Public API: every slice exports through index.ts, 4-3. No cross-imports between slices on the same layer, 4-4. Domain-based file naming (no desegmentation) (+21 more)

### Community 22 - "astro.config.mjs"
Cohesion: 0.22
Nodes (8): @astrojs/mdx@^8.1.3, @astrojs/partytown@^2.1.9, @astrojs/react@^7.1.2, @tailwindcss/vite@^4.3.5, @astrojs/mdx, @astrojs/partytown, @astrojs/react, @tailwindcss/vite

### Community 23 - ".oxlintrc.json"
Cohesion: 0.22
Nodes (8): categories, correctness, env, browser, node, ignorePatterns, plugins, $schema

### Community 24 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, astro, build, dev, format, format:check, lint, lint:fix (+1 more)

### Community 25 - "tsconfig.json"
Cohesion: 0.22
Nodes (8): astro/tsconfigs/strict, compilerOptions, jsx, jsxImportSource, paths, exclude, extends, include

### Community 26 - "Layer Structure Reference"
Cohesion: 0.09
Nodes (22): Anti-patterns, App layer, Domain-based file naming, Entities layer, Example: grouping payment-related entities, Features layer, Features: use with caution, Group by what it is *for*, not by what it *is* (+14 more)

### Community 27 - "Image pipeline and art direction"
Cohesion: 0.29
Nodes (6): Asset contract, Automation, Image pipeline and art direction, Motion assets, Responsive art direction, Two separate operations

### Community 28 - "Feature-Sliced Design contract"
Cohesion: 0.33
Nodes (5): Astro mapping, Examples, Feature-Sliced Design contract, Layer order and imports, Slice conventions

### Community 29 - "Visual fidelity contract"
Cohesion: 0.33
Nodes (5): Acceptance, Before styling, Do not generate stereotypical AI design, Hierarchy of truth, Visual fidelity contract

### Community 30 - "Codex repository contract"
Cohesion: 0.40
Nodes (4): Codex repository contract, Completion report (max 5 lines), Execution budget, Non-negotiable

### Community 31 - "Small-task contract"
Cohesion: 0.50
Nodes (3): Small-task contract, Suggested task example, Token discipline

### Community 32 - "textarea.tsx"
Cohesion: 0.57
Nodes (3): textareaStyles, Textarea(), TextareaProps

### Community 45 - "Migration Guide"
Cohesion: 0.09
Nodes (21): Before you start, Common pitfalls during migration, Migrating from FSD v1 to v2, Migration Guide, Optional steps, Part 1: FSD v2.0 → v2.1 (non-breaking), Part 2: custom architecture → FSD, Phasing out a small widgets layer (optional) (+13 more)

### Community 46 - "Cross-Import Resolution Patterns"
Cohesion: 0.10
Nodes (19): Anti-patterns, Basic composition (React), Cross-Import Resolution Patterns, Decision flow for AI agents, Entities layer: prefer boundary merge over @x, Features and widgets: four strategies, How @x works (when boundary merge is genuinely impossible), Render props (React) (+11 more)

### Community 47 - "Authentication"
Cohesion: 0.11
Nodes (18): API request handling, Auth data: `shared/auth/` or `shared/api/`, Auth UI: pages (single use) or features (multi-use), Authentication, Authentication, Types, and API Requests, Automatic logout, Basic pattern: API calls in the consuming slice, CRUD helpers in shared (+10 more)

### Community 48 - "State management: TanStack Query (React Query)"
Cohesion: 0.12
Nodes (16): Business-entity slice in entities, Code generation, Custom API client, Infinite scroll, Query factory pattern, QueryProvider in the app layer, Reading mutation state with useMutationState, Registering slices in app (+8 more)

### Community 49 - "label.tsx"
Cohesion: 0.57
Nodes (3): Label(), labelStyles, LabelProps

### Community 51 - "How to keep entities clean"
Cohesion: 0.15
Nodes (12): 0. Consider having no entities layer, 1. Avoid preemptive slicing, 2. Avoid unnecessary entities, 3. Exclude CRUD operations from entities, 4. Store authentication data in shared, 5. Minimize cross-imports, Anti-patterns, Decision tree for AI agents (+4 more)

### Community 52 - "Asset Handling"
Cohesion: 0.18
Nodes (10): Anti-patterns, Asset Handling, Decision tree, Global assets, Non-UI assets, Public folder, See also, Shared assets (+2 more)

### Community 54 - "tailwind-variants"
Cohesion: 0.07
Nodes (31): tailwind-variants, getDisciplines(), Discipline, Banner(), BannerProps, bannerStyle, Portrait(), PortraitProps (+23 more)

### Community 56 - "Skill evaluation cases"
Cohesion: 0.29
Nodes (6): Adding a case, By hand, Running the cases, Skill evaluation cases, Why this exists, With a harness

### Community 57 - "Growth Walkthrough"
Cohesion: 0.29
Nodes (6): Growth Walkthrough, Snapshot 0: two pages, three layers, Snapshot 1: a third page reuses product data, no layer appears, Snapshot 2: a rule diverges, `entities/product` appears, Snapshot 3: an action is reused, `features/add-to-cart` appears, What the walkthrough shows

### Community 60 - "lightbox.astro"
Cohesion: 0.39
Nodes (6): animate(), big, close(), dialog, morphTarget(), open()

### Community 66 - "package.json"
Cohesion: 0.17
Nodes (11): embla-carousel-autoplay@^8.6.0, ogl@^1.0.11, react-dom@^19.3.1, engines, node, name, type, version (+3 more)

## Knowledge Gaps
- **1 isolated node(s):** `astro/tsconfigs/strict`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 311 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `tailwind-variants` connect `tailwind-variants` to `hero-media.tsx`, `Container`, `reels.tsx`, `carousel-context.tsx`, `@base-ui/react`, `Button`, `navigation-menu/index.ts`, `sheet/index.ts`, `field.types.ts`, `react`, `checkbox.tsx`, `content.config.ts`, `avatar/index.ts`, `events.tsx`, `contact.tsx`, `dependencies`, `PhotoPlaceholder`, `textarea.tsx`, `label.tsx`, `package.json`?**
  _High betweenness centrality (0.154) - this node is a cross-community bridge._
- **What connects `astro/tsconfigs/strict` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `hero-media.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13793103448275862 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `hero-media.tsx`, `Container`, `package.json`, `carousel-context.tsx`, `@base-ui/react`, `Button`, `navigation-menu/index.ts`, `sheet/index.ts`, `field.types.ts`, `textarea.tsx`, `reels.tsx`, `avatar/index.ts`, `contact.tsx`, `dependencies`, `label.tsx`, `PhotoPlaceholder`, `tailwind-variants`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **Should `Container` be split into smaller, more focused modules?**
  _Cohesion score 0.052917232021709636 - nodes in this community are weakly interconnected._
- **Why does `@base-ui/react` connect `navigation-menu/index.ts` to `package.json`, `@base-ui/react`, `Button`, `sheet/index.ts`, `checkbox.tsx`, `avatar/index.ts`, `contact.tsx`, `dependencies`, `tailwind-variants`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Should `carousel-context.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10460992907801418 - nodes in this community are weakly interconnected._