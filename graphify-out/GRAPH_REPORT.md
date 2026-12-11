# Graph Report - haus-makeover  (2026-12-12)

## Corpus Check
- Corpus is ~10,085 words - fits in a single context window. You may not need a graph.

## Summary
- 187 nodes · 334 edges · 18 communities (8 shown, 10 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 6 edges (avg confidence: 0.85)
- Token cost: 71,267 input · 0 output

## Community Hubs (Navigation)
- npm Dependencies
- UI Components & Pages
- Vite & Figma Plugins
- Deploy Workflow Jobs
- TypeScript Config
- App Shell & Layout
- Project Stack Docs
- Deploy Workflow Triggers
- Favicon Brand Mark

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 17 edges
2. `Icon()` - 15 edges
3. `Label()` - 15 edges
4. `react` - 13 edges
5. `Button()` - 11 edges
6. `Home()` - 11 edges
7. `App()` - 10 edges
8. `bookConsultation()` - 9 edges
9. `AboutPage()` - 9 edges
10. `PropertiesPage()` - 9 edges

## Surprising Connections (you probably didn't know these)
- `App()` --calls--> `AboutPage()`  [EXTRACTED]
  src/App.tsx → src/pages/AboutPage.tsx
- `App()` --calls--> `Home()`  [EXTRACTED]
  src/App.tsx → src/pages/Home.tsx
- `App()` --calls--> `PropertiesPage()`  [EXTRACTED]
  src/App.tsx → src/pages/PropertiesPage.tsx
- `App()` --calls--> `ServicesPage()`  [EXTRACTED]
  src/App.tsx → src/pages/ServicesPage.tsx
- `Chat()` --calls--> `Icon()`  [EXTRACTED]
  src/components/layout/Chat.tsx → src/components/ui/Icon.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **App bootstrap flow: index.html script -> src/main.tsx -> #root mount of src/App.tsx with src/index.css** — index_main_module_script, src_main, index_root_element, src_app [INFERRED 0.95]
- **Tailwind v4 styling pipeline via Vite plugin and index.css import** — vite_config, agents_tailwindcss_vite_plugin, agents_tailwind_css_v4 [EXTRACTED 1.00]

## Communities (18 total, 10 thin omitted)

### Community 0 - "npm Dependencies"
Cohesion: 0.08
Nodes (32): dependencies, react@^19.0.0, react-dom@^19.0.0, devDependencies, oxfmt@^0.2.0, tailwindcss@^4.0.0, @tailwindcss/vite@^4.0.0, @types/node@^22.0.0 (+24 more)

### Community 1 - "UI Components & Pages"
Cohesion: 0.30
Nodes (14): react, Faq(), Badge(), Button(), Icon(), Label(), PageHero(), Placeholder() (+6 more)

### Community 2 - "Vite & Figma Plugins"
Cohesion: 0.09
Nodes (8): @ alias for src, Tailwind CSS v4, @tailwindcss/vite plugin, figmaErrorOverlayReplay(), figmaMakeKitPlugin(), figmaReactRefreshBoundaryFallback(), FigmaSiteConfiguration, figmaSiteConfiguration()

### Community 3 - "Deploy Workflow Jobs"
Cohesion: 0.11
Nodes (19): runs-on, steps, environment, needs, runs-on, steps, name, url (+11 more)

### Community 4 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleResolution (+10 more)

### Community 5 - "App Shell & Layout"
Cohesion: 0.26
Nodes (9): App(), Chat(), Footer(), pages, Header(), Logo(), bookConsultation(), contactEmail (+1 more)

### Community 6 - "Project Stack Docs"
Cohesion: 0.12
Nodes (13): Figma Make, figma-make-app (React + Vite + Tailwind project in Figma Make), .mise.toml toolchain (Node.js and pnpm versions), oxfmt (formatter), React 19 and React DOM 19, TypeScript 5.7, Vite 8, Vite Development Server (already running on $PORT, default 8443, hot reload) (+5 more)

### Community 7 - "Deploy Workflow Triggers"
Cohesion: 0.15
Nodes (12): concurrency, cancel-in-progress, group, name, on, push, workflow_dispatch, permissions (+4 more)

## Knowledge Gaps
- **10 isolated node(s):** `Tailwind CSS v4`, `TypeScript 5.7`, `oxfmt (formatter)`, `.mise.toml toolchain (Node.js and pnpm versions)`, `@ alias for src` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 90 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Canonical Project Structure` connect `Project Stack Docs` to `npm Dependencies`, `Vite & Figma Plugins`, `App Shell & Layout`?**
  _High betweenness centrality (0.140) - this node is a cross-community bridge._
- **What connects `Tailwind CSS v4`, `TypeScript 5.7`, `oxfmt (formatter)` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `npm Dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.07954545454545454 - nodes in this community are weakly interconnected._
- **Why does `react` connect `UI Components & Pages` to `npm Dependencies`, `App Shell & Layout`, `Project Stack Docs`?**
  _High betweenness centrality (0.084) - this node is a cross-community bridge._
- **Should `Vite & Figma Plugins` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._
- **Should `Deploy Workflow Jobs` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Should `TypeScript Config` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._