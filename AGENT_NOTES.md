# Agent Notes

Always take concise notes of what you do, so we have an efficient and reliable code history memory.

## Running Notes

### Date

2026-05-01

### Change Summary

Created the nxyz Craft OS frontend-first MVP as a Next.js App Router project.
Then simplified the visible app surface to folders in the left sidebar and pages
on the right, with HeroUI Pro Sidebar, Command, and ItemCard components plus a
Tiptap rich text editor.

### Files Touched

- `package.json`
- `.gitignore`
- `.env.example`
- `src/app/**`
- `src/components/**`
- `src/lib/**`
- `README.md`
- `PRODUCT_SPEC.md`
- `ARCHITECTURE.md`
- `DESIGN_SYSTEM.md`
- `HEROUI_SETUP.md`
- `AI_MEMORY_PLAN.md`
- `ROADMAP.md`
- `AGENT_NOTES.md`

### Reasoning

HeroUI Pro is installed through `@heroui-pro/react`. The pasted token values were
not written to source or shell commands; package installation did not require
exposing them. Mock data remains centralized behind data-access functions so
Supabase can replace it later.

### Next Steps

- Add real Supabase repositories and auth.
- Replace mock AI service with provider adapters and scoped retrieval.
- Add durable document persistence and autosave.
- Expand editor block controls and upload-ready image storage.

### Verification

- `npm run typecheck` passes.
- `npm run lint` passes.
- `npm run build` passes.
- Dev server started at `http://127.0.0.1:3002/app` because ports 3000 and
  3001 were already in use.

### Date

2026-05-01

### Change Summary

Applied the supplied HeroUI Pro monochrome theme tokens in `src/app/globals.css`
and switched the app font from Geist Sans to Inter through Next font loading.

### Files Touched

- `src/app/globals.css`
- `src/app/layout.tsx`
- `AGENT_NOTES.md`

### Reasoning

The theme should live after `@heroui/styles` and `@heroui-pro/react/css` so it
overrides package defaults while keeping HeroUI token names intact.

### Next Steps

- Review the in-browser spacing after the sharper `0.125rem` radius applies.

### Verification

- `npm run typecheck` passes when run standalone.
- `npm run lint` passes.
- `npm run build` passes.
- `http://127.0.0.1:3002/app/space/space_app_ideas` responds with HTTP 200.

### Date

2026-05-01

### Change Summary

Audited the simplified folders/pages workspace for design stability,
homogeneity, HeroUI Pro alignment, theming consistency, and leftover MVP
surface area.

### Files Touched

- `AGENT_NOTES.md`

### Reasoning

The main design instability comes from mixing the supplied sharp HeroUI theme
with large custom radii, mixing Pro components with base/custom card surfaces,
and retaining older dashboard/editor/share UI patterns after simplifying the
product to folders and pages.

### Next Steps

- Normalize radius and surface tokens before further visual polish.
- Replace mixed card/list treatments with one HeroUI Pro page row/card pattern.
- Remove or quarantine unused AI/templates/tasks/components from the simplified
  product surface.
- Fix misleading mock persistence labels and non-functional create actions.

### Date

2026-05-01

### Change Summary

Normalized the simplified workspace to the supplied sharp HeroUI Pro theme and
removed the older AI/templates/tasks visual surface. The app now uses HeroUI Pro
AppLayout, Sidebar, Command, ItemCard, and EmptyState with Gravity UI icons.

### Files Touched

- `package.json`
- `package-lock.json`
- `src/app/globals.css`
- `src/app/app/page.tsx`
- `src/app/app/doc/[docId]/page.tsx`
- `src/app/app/space/[spaceId]/page.tsx`
- `src/components/app-shell/*`
- `src/components/command/CommandPalette.tsx`
- `src/components/documents/*`
- `src/components/editor/*`
- `src/components/shared/icon-map.tsx`
- `src/lib/data/*`
- `src/lib/state/ui-store.ts`
- `src/lib/types/domain.ts`
- `README.md`
- `ARCHITECTURE.md`
- `DESIGN_SYSTEM.md`
- `PRODUCT_SPEC.md`
- `AGENT_NOTES.md`

### Reasoning

The design needed one visual grammar. The fix keeps the user's monochrome theme
values, fills missing HeroUI tokens, removes large rounded-card overrides,
replaces lucide icons with Gravity UI icons, and removes no-op creation/AI/task
surfaces that made the simplified product feel unstable.

### Next Steps

- Connect real page creation and persistence behind the existing data boundary.
- Re-check the UI in the browser after any future HeroUI Pro upgrade.

### Verification

- `npm run typecheck` passes.
- `npm run lint` passes.
- `npm run build` passes.
- `/app`, `/app/space/space_app_ideas`, `/app/doc/doc_product_brief`, and
  `/share/nxyz-craft-os-product-brief` respond with HTTP 200 on port 3002.
