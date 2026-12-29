# 73rd Allestree Scout Group website

Public site for parents, young people and new members. Next.js 16 App Router, Tailwind 3, pnpm and Turborepo, deployed to Railway with Docker.
Next.js 16 differs from older versions: read the relevant guide in `apps/web/node_modules/next/dist/docs/` before using its APIs.

## Commands
- Dev: `pnpm --dir apps/web dev`
- Lint and typecheck: `pnpm lint` (ESLint for web, `tsc` for ui)
- Tests: `pnpm test`; one file: `pnpm --dir packages/ui exec jest Footer`
- Storybook: `pnpm --dir packages/ui storybook`
- Build: `pnpm --dir apps/web build` (the only typecheck of `apps/web`)

CI runs web lint, the audit and the build. It does not run the tests or lint `packages/ui`, so run those yourself.

## Where things go
- Reusable UI goes in `packages/ui/src/components/<Name>/` with a story and a test that includes a jest-axe check. Export it from `packages/ui/src/index.ts`. If another Scout group could use it, it belongs here.
- `apps/web` holds routes, data and thin wrappers.
- Section and unit data comes from `@73rd/tokens`. Never redefine it in a component.
- There is no CMS. Content lives in code; uniform shop content is in `apps/web/lib/uniform-shop-config.ts`.
- Page, feature and section visibility is set in `apps/web/lib/flags.ts`.
- Components use named exports. Only pages and layouts use default exports.
- Log with `apps/web/lib/logger.ts`, not `console.log`.

## Brand
- Scout Association colours (`scout-*`) and the fleur-de-lis are fixed. Never alter or recolour them.
- 73rd red (`group-*`) is for the nav, footer and group pages. It must never dominate a section page.
- Each section's colour dominates its own pages, so visitors can tell where they are by colour alone.
- Use Tailwind tokens, not hex values. Where a dynamic colour needs an inline style, use the `*Hex` values from `useSectionTheme()`.
- Section pages sit inside `SectionProvider`. Read the theme from `useSectionTheme()`.

## Accessibility: WCAG 2.1 AA
- White text passes on all four section colours. For normal text it fails on every unit accent except Red Squirrels and Cherokees.
- Keep visible focus, real labels and semantic landmarks. Check at 375px.

## Gotchas
- Colours are defined in three places: `apps/web/tailwind.config.ts`, `packages/ui/.storybook/tailwind.config.ts` and `packages/tokens/src/sections.ts`. Change all three.
- Unit `iconPath` values point to icons that don't exist yet.
- Unit routes such as `/beavers/mohawks` redirect to an anchor on the section page.
- Dark mode is class-based, and nothing in the app turns it on.

## Git
- Branch from `staging`; changes are promoted from `staging` to `main`. Flags can differ between the two on purpose, so check `flags.ts` before promoting.
- Conventional Commits, e.g. `fix(header): stop the menu overflowing`.
