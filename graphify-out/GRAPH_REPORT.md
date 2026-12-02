# Graph Report - asd-san-domenico-savio  (2026-12-02)

## Corpus Check
- 322 files · ~67,903 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: .css 3, (none) 2, .ico 1)

## Summary
- 1041 nodes · 2171 edges · 76 communities (56 shown, 20 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 7 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2c897a3b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- hero-media.tsx
- ui/index.ts
- course-row.tsx
- carousel-context.tsx
- @base-ui/react
- Button
- navigation-menu/index.ts
- sheet/index.ts
- field.types.ts
- react
- label.tsx
- main.astro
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
- reel-card.tsx
- Tailwind CSS and Tailwind Variants
- astro-react.md
- pnpm-workspace.yaml
- README.md
- Migration Guide
- Cross-Import Resolution Patterns
- Authentication
- State management: TanStack Query (React Query)
- @fullcalendar/list
- embla-carousel-fade
- How to keep entities clean
- Asset Handling
- node-ical
- tailwind-variants
- @types/react-dom@^19.3.0
- Skill evaluation cases
- Growth Walkthrough
- photos.ts
- reels.tsx
- lightbox.astro
- Container
- Sito società di pattinaggio artistico
- staff-member/index.ts
- competitive.tsx
- photo-placeholder.tsx
- react-dom@^19.3.1
- gallery-item.tsx
- events.tsx
- separator.tsx
- banner.tsx
- carousel/carousel.tsx
- page-header.tsx
- PhotoFrame
- header.tsx

## God Nodes (most connected - your core abstractions)
1. `tailwind-variants` - 70 edges
2. `@base-ui/react` - 55 edges
3. `react` - 42 edges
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
- `MobileNavigation()` --calls--> `isActivePath()`  [EXTRACTED]
  src/features/main-navigation/ui/mobile-navigation.tsx → src/features/main-navigation/lib/is-active-path.ts
- `MenuToggle()` --calls--> `Button()`  [EXTRACTED]
  src/features/main-navigation/ui/menu-toggle.tsx → src/shared/ui/button/button.tsx

## Import Cycles
- None detected.

## Communities (76 total, 20 thin omitted)

### Community 0 - "hero-media.tsx"
Cohesion: 0.14
Nodes (20): getServerSnapshot(), getSnapshot(), subscribe(), usePrefersReducedMotion(), useSlideshow(), HeroAction, HeroActions(), HeroActionsProps (+12 more)

### Community 1 - "ui/index.ts"
Cohesion: 0.20
Nodes (10): FooterBottom(), FooterBottomProps, FooterColumn(), FooterColumnItem, FooterColumnProps, Footer(), FooterProps, siteFooterStyles (+2 more)

### Community 2 - "course-row.tsx"
Cohesion: 0.22
Nodes (9): getCourses(), Course, Badge(), badgeVariants, BadgeProps, CourseRow(), courseRowStyles, Courses() (+1 more)

### Community 3 - "carousel-context.tsx"
Cohesion: 0.10
Nodes (29): embla-carousel, useBasicCarousel(), useCarousel(), useCarouselActions(), useOGLCarousel(), fragment, vertex, CarouselContext (+21 more)

### Community 4 - "@base-ui/react"
Cohesion: 0.13
Nodes (28): @base-ui/react, lucide-react, Checkbox(), CheckboxIndicator(), checkboxStyles, CheckboxIndicatorProps, CheckboxProps, SelectContent() (+20 more)

### Community 5 - "Button"
Cohesion: 0.10
Nodes (31): applyTheme(), getServerSnapshot(), getSnapshot(), subscribe(), ThemeSwitcher(), toggleTheme(), Button(), buttonVariants (+23 more)

### Community 6 - "navigation-menu/index.ts"
Cohesion: 0.15
Nodes (25): isActivePath(), normalize(), MainNavigation(), MainNavigationProps, navigationLinkStyle, navigationListStyle, navigationStyle, NavigationMenuContent() (+17 more)

### Community 7 - "sheet/index.ts"
Cohesion: 0.10
Nodes (33): BrandMark(), BrandMarkProps, Logo(), groupStyles, MenuToggleIcon(), MenuToggle(), MenuToggleProps, MobileNavigation() (+25 more)

### Community 8 - "field.types.ts"
Cohesion: 0.16
Nodes (22): FieldContent(), FieldDescription(), FieldError(), Field(), FieldGroup(), FieldLabel(), FieldLegend(), FieldSeparator() (+14 more)

### Community 9 - "react"
Cohesion: 0.17
Nodes (12): react, CardAction(), Card(), CardContent(), CardDescription(), CardFooter(), CardHeader(), cardStyles (+4 more)

### Community 10 - "label.tsx"
Cohesion: 0.57
Nodes (3): Label(), labelStyles, LabelProps

### Community 11 - "main.astro"
Cohesion: 0.06
Nodes (23): astro@^7.4.5, astro, collections, getClub(), clubCollection, Club, SocialLink, courseCollection (+15 more)

### Community 12 - "avatar/index.ts"
Cohesion: 0.31
Nodes (13): Avatar(), AvatarBadge(), AvatarFallback(), AvatarGroup(), AvatarGroupCount(), AvatarImage(), avatarStyles, AvatarBadgeProps (+5 more)

### Community 13 - "events.tsx"
Cohesion: 0.13
Nodes (17): CALENDAR_CATEGORIES, dateFormat, getCalendarEvents(), isoDate(), Occurrence, text(), timeFormat, getEvents() (+9 more)

### Community 14 - "contact.tsx"
Cohesion: 0.18
Nodes (11): ContactRequestForm(), fields, contactRequestFormStyles, Input(), inputStyles, InputProps, Contact(), contactStyles (+3 more)

### Community 15 - "package.json"
Cohesion: 0.14
Nodes (18): devDependencies, @astrojs/compiler-rs@^0.5.2, oxfmt@^0.76.0, oxlint@^1.91.0, tailwindcss@^4.3.5, tw-animate-css@^1.4.0, @types/node@^26.6.6, engines (+10 more)

### Community 16 - "dependencies"
Cohesion: 0.10
Nodes (20): dependencies, @base-ui/react@^1.9.0, embla-carousel@^8.6.0, embla-carousel-autoplay@^8.6.0, embla-carousel-react@^8.6.0, @fullcalendar/core@6.1.19, @fullcalendar/react@6.1.19, lucide-react@^1.73.0 (+12 more)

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
Cohesion: 0.38
Nodes (7): PhotoPlaceholder(), Moment, MomentItem(), momentItemStyles, Moments(), MomentsProps, momentsStyles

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

### Community 32 - "reel-card.tsx"
Cohesion: 0.24
Nodes (9): getReels(), Reel, ReelCard(), reelCardStyles, ReelPlayBadge(), reelPlayBadgeStyles, ReelTrackProps, ReelTrail() (+1 more)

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

### Community 51 - "How to keep entities clean"
Cohesion: 0.15
Nodes (12): 0. Consider having no entities layer, 1. Avoid preemptive slicing, 2. Avoid unnecessary entities, 3. Exclude CRUD operations from entities, 4. Store authentication data in shared, 5. Minimize cross-imports, Anti-patterns, Decision tree for AI agents (+4 more)

### Community 52 - "Asset Handling"
Cohesion: 0.18
Nodes (10): Anti-patterns, Asset Handling, Decision tree, Global assets, Non-UI assets, Public folder, See also, Shared assets (+2 more)

### Community 54 - "tailwind-variants"
Cohesion: 0.23
Nodes (9): tailwind-variants, Portrait(), PortraitProps, portraitStyles, StaffList(), staffListStyles, Staff(), StaffProps (+1 more)

### Community 56 - "Skill evaluation cases"
Cohesion: 0.29
Nodes (6): Adding a case, By hand, Running the cases, Skill evaluation cases, Why this exists, With a harness

### Community 57 - "Growth Walkthrough"
Cohesion: 0.29
Nodes (6): Growth Walkthrough, Snapshot 0: two pages, three layers, Snapshot 1: a third page reuses product data, no layer appears, Snapshot 2: a rule diverges, `entities/product` appears, Snapshot 3: an action is reused, `features/add-to-cart` appears, What the walkthrough shows

### Community 59 - "reels.tsx"
Cohesion: 0.24
Nodes (8): SectionHeading(), SectionHeadingProps, sectionHeadingStyles, ReelsHeader(), ReelsHeaderProps, Reels(), ReelsProps, reelsStyles

### Community 60 - "lightbox.astro"
Cohesion: 0.39
Nodes (6): animate(), big, close(), dialog, morphTarget(), open()

### Community 62 - "Container"
Cohesion: 0.35
Nodes (6): PageContent(), PageContentProps, pageContentStyle, Container(), ContainerProps, containerStyles

### Community 63 - "Sito società di pattinaggio artistico"
Cohesion: 0.20
Nodes (9): Contenuto della cartella, Cosa NON fare, Da fare / non definito, Decisioni di design prese, Ordine di lavoro suggerito, Regole di sviluppo, Sito società di pattinaggio artistico, Stack e metodologia (+1 more)

### Community 64 - "staff-member/index.ts"
Cohesion: 0.33
Nodes (5): getStaffMembers(), staffMemberCollection, staffRoles, StaffMember, StaffRole

### Community 65 - "competitive.tsx"
Cohesion: 0.31
Nodes (6): BandSection(), BandSectionProps, bandSectionStyles, Competitive(), CompetitiveProps, competitiveStyles

### Community 66 - "photo-placeholder.tsx"
Cohesion: 0.31
Nodes (6): PhotoCaption(), PhotoCaptionProps, photoCaptionStyles, PhotoPlaceholderProps, PhotoShape, photoPlaceholderStyles

### Community 68 - "gallery-item.tsx"
Cohesion: 0.50
Nodes (5): GalleryPhoto, Gallery(), galleryStyles, GalleryItem(), galleryItemStyles

### Community 69 - "events.tsx"
Cohesion: 0.43
Nodes (5): EventItem(), eventItemStyles, Events(), EventsProps, eventsStyles

### Community 70 - "separator.tsx"
Cohesion: 0.57
Nodes (3): Separator(), separatorStyles, SeparatorProps

### Community 71 - "banner.tsx"
Cohesion: 0.47
Nodes (3): Banner(), BannerProps, bannerStyle

### Community 72 - "carousel/carousel.tsx"
Cohesion: 0.47
Nodes (4): Carousel(), CarouselProps, carouselStyles, ReelTrack()

### Community 73 - "page-header.tsx"
Cohesion: 0.60
Nodes (3): PageHeader(), PageHeaderProps, pageHeaderStyle

### Community 74 - "PhotoFrame"
Cohesion: 0.60
Nodes (3): PhotoFrame(), PhotoFrameProps, photoFrameStyles

## Knowledge Gaps
- **1 isolated node(s):** `astro/tsconfigs/strict`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 316 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `tailwind-variants` connect `tailwind-variants` to `hero-media.tsx`, `ui/index.ts`, `course-row.tsx`, `carousel-context.tsx`, `@base-ui/react`, `Button`, `navigation-menu/index.ts`, `sheet/index.ts`, `field.types.ts`, `react`, `label.tsx`, `main.astro`, `avatar/index.ts`, `events.tsx`, `contact.tsx`, `package.json`, `dependencies`, `PhotoPlaceholder`, `reel-card.tsx`, `reels.tsx`, `Container`, `competitive.tsx`, `photo-placeholder.tsx`, `gallery-item.tsx`, `events.tsx`, `separator.tsx`, `banner.tsx`, `carousel/carousel.tsx`, `page-header.tsx`, `PhotoFrame`, `header.tsx`?**
  _High betweenness centrality (0.209) - this node is a cross-community bridge._
- **What connects `astro/tsconfigs/strict` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `hero-media.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14039408866995073 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `hero-media.tsx`, `carousel-context.tsx`, `@base-ui/react`, `Button`, `navigation-menu/index.ts`, `sheet/index.ts`, `field.types.ts`, `label.tsx`, `avatar/index.ts`, `events.tsx`, `contact.tsx`, `package.json`, `dependencies`, `reel-card.tsx`, `reels.tsx`, `Container`, `competitive.tsx`, `photo-placeholder.tsx`, `carousel/carousel.tsx`, `page-header.tsx`, `PhotoFrame`, `header.tsx`?**
  _High betweenness centrality (0.123) - this node is a cross-community bridge._
- **Should `carousel-context.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10460992907801418 - nodes in this community are weakly interconnected._
- **Why does `@base-ui/react` connect `@base-ui/react` to `course-row.tsx`, `Button`, `navigation-menu/index.ts`, `separator.tsx`, `sheet/index.ts`, `avatar/index.ts`, `contact.tsx`, `package.json`, `dependencies`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Should `@base-ui/react` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._