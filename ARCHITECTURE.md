# Architecture

## App Shape

The app uses Next.js App Router under `src/app`.

- `src/app/app/layout.tsx` wraps the workspace routes.
- `src/components/app-shell` owns the HeroUI Pro `AppLayout`, sidebar, and
  command palette wiring.
- `src/components/documents` owns folder and page list surfaces.
- `src/components/editor` owns the Tiptap editor and public read-only page.

## Data Boundary

Mock records live in `src/lib/data/mock-data.ts`.

Repository-style functions live in:

- `src/lib/data/documents.ts`
- `src/lib/data/folders.ts`
- `src/lib/data/workspace.ts`

Future persistence should replace these functions behind the same call sites.
Do not move mock records into UI components.

## Domain Types

`src/lib/types/domain.ts` defines User, Workspace, Space, Document, Share, and
Tiptap JSON types. The simplified MVP intentionally does not model templates,
task dashboards, collections, or AI services in the active code path.

## UI Boundary

HeroUI Pro is the primary design system. Use Pro components first for layout,
navigation, command, empty states, and item cards. Use `@heroui/react` base
components only where Pro expects them, such as Button, Avatar, Chip, and Kbd.
