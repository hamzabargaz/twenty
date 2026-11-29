# Twenty as the Tailo demo host

This fork (`hamzabargaz/twenty`, branch `tailo-demo`, based on `twenty/v2.65.0`) is the host app for Tailo milestones M1–M3.
Twenty is AGPL-3.0: keep its code here, never copy it into the Tailo monorepo.

## Toolchain

Twenty needs Node 26.13.1 and Yarn 4.18.1. They live in `~/.n` so the global Node (Homebrew) is untouched.
Prefix every command below with:

```sh
N_PREFIX=$HOME/.n n exec 26.13.1 <command>
```

One-time install, already done on this machine:

```sh
N_PREFIX=$HOME/.n n install 26.13.1
N_PREFIX=$HOME/.n n exec 26.13.1 npm install -g corepack
N_PREFIX=$HOME/.n n exec 26.13.1 corepack enable
```

Docker Desktop must be running: Postgres 16 and Redis 7 run as containers.

## First run

```sh
yarn install                                      # ~13 min, 4 GB; build-script warnings are expected (.yarnrc.yml disables scripts)
bash packages/twenty-utils/setup-dev-env.sh        # Postgres + Redis containers, databases, .env files, schema
cd packages/twenty-server && npx nx command-no-deps -- workspace:seed:dev && cd ../..   # demo data
yarn start                                         # front :3001, server :3000, worker
```

The seed creates two workspaces, Apple and YCombinator. Sign in at http://localhost:3001 as `tim@apple.dev` / `tim@apple.dev` (the form is prefilled).

## Day to day

```sh
yarn start                                              # everything
bash packages/twenty-utils/setup-dev-env.sh --down      # stop Postgres + Redis
bash packages/twenty-utils/setup-dev-env.sh --reset     # wipe data, then re-run the seed command
```

**Gotcha, first start:** Vite can show `[plugin:wyw-in-js] ENOENT ... twenty-ui/dist/theme-*.js` even though the file exists. Linaria cached a read made while `twenty-ui` was being rebuilt. Restart only the frontend: stop Vite, then `cd packages/twenty-front && npx vite`.

`GET :3000/healthz` can answer while NestJS watch mode is still restarting the server. Treat the server as up once `POST :3000/graphql` answers (an `UNAUTHENTICATED` error counts).

## Notes for M1 (#2, #3, #6)

- **Landing page.** `/` redirects to the first sidebar item, which is `/objects/companies` in the seeded workspace. There is no dedicated home page, but Twenty has dashboards (react-grid-layout widgets), and the seed includes some.
- **Candidate slots:**
  - main content above the record table: `twenty-front/src/modules/object-record/record-index/components/RecordIndexContainerGater.tsx`
  - nav drawer sections: `twenty-front/src/modules/navigation/components/AppNavigationDrawer.tsx`
  - Twenty's own dashboard widget grid: `WidgetContentRenderer.tsx`. Decide whether to overlay it or hook into it.
- **Provider.** `twenty-front/src/modules/app/components/App.tsx` holds the top-level providers. Any slot that reads data must sit below `ApolloCoreProvider`.
- **React 19.2.** The repo's CLAUDE.md still says React 18; `package.json` is the source of truth.
- **RTL (verified):**
  - `ar-SA` is a built-in locale, and switching it sets `<html dir="rtl">`.
  - The user's saved locale loads after `?locale=ar-SA` and switches the app back to English LTR. A Tailo RTL flip has to update the workspace member's locale or stop Twenty from re-applying it.
  - Most twenty-front styles use physical left/right properties, so expect spacing glitches in RTL.
- **Open deals.** These are `opportunity` records whose `stage` is not `CUSTOMER` (stages: NEW, SCREENING, MEETING, PROPOSAL, CUSTOMER). Fetch them with `useFindManyRecords` / `useAggregateRecords`.

## Tailo integration (#6)

Twenty compiles the Tailo SDK from source. Clone `hamzajfr/tailo` next to this repo (`../tailo`), or point `TAILO_REPO` at another checkout:

```sh
TAILO_REPO=/path/to/tailo yarn start
```

`vite.config.ts` aliases `@tailo/react`, `@tailo/sdk-core` and `@tailo/spec` to that checkout's `src/`, and dedupes `react`, `react-dom` and `zod` so there is only one copy of each. `tsconfig.json` maps the same names for the typecheck. Those paths assume `../tailo`. Run `pnpm install` once in the tailo checkout.

The demo uses the A2UI widget shape from hamzajfr/tailo#58. Until that is merged, check out `3-a2ui-widgets` in the tailo checkout.

**What is wired up:**

- **Provider.** `TailoDemoProvider` (`src/modules/tailo/components/`) wraps the workspace routes in `WorkspaceAppProviders.tsx`.
- **Slots:**

  | Slot | Default content | Where |
  |---|---|---|
  | `nav.sections` | opened records, getting started, favorites, workspace | `MainNavigationDrawerScrollableItems.tsx` (main tab only) |
  | `records.header` | the record list header | `RecordIndexContainerGater.tsx` |
  | `records.main` | the record table or board | `RecordIndexContainerGater.tsx` |

- **Components** (`constants/TailoComponents.ts`): `NavOpenedRecords`, `NavGettingStarted`, `NavFavorites`, `NavWorkspace`, `RecordIndexHeader`, `RecordIndexTable` and `Callout` (`{ title?, text }`). `RecordIndexHeader` and `RecordIndexTable` only work in `records.*` slots. Anywhere else they throw, and the entry is skipped.
- **Capabilities** (`constants/TailoCapabilities.ts`): `companies.count`, `people.count` and `opportunities.count` (`{ stage? }`), all built on `useFindManyRecords`.
- **Widgets** are A2UI surfaces (see the tailo README). `@tailo/react` renders `Column`, `Row` and `Text`. `TailoKpiWidget` is a stand-in `Kpi` renderer, and the real renderers come in #25.
- **Locale.** A spec with `locale: "ar-SA"` switches Twenty's translations through `dynamicActivate`, and keeps them switched when Twenty re-applies the user's saved locale. Rolling back to a spec without a locale restores the user's own locale.

**Demo panel** (bottom corner, signed-in pages only):

- **Spec buttons.** "Sales home" and "Sales home, Arabic (RTL)" apply the hand-written specs in `constants/TailoDemoSpecs.ts`.
- **History.** "Roll back" pops one version and "Host default" clears the history. The history is kept in `localStorage` (`tailo/demoHistory`) until the demo uses the API versions from #5.
- **JSON editor.** Edit any spec and apply it. It is validated with `LayoutSpec`, and skipped entries are listed under the editor.
