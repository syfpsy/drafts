# Design System

## Direction

nxyz Craft OS is now a simpler HeroUI Pro document workspace: folders in the
sidebar, pages in the main pane, and a focused rich text editor. The interface
should feel calm, sharp, monochrome, and consistent.

## Theme

The app uses the supplied HeroUI Pro monochrome theme in `src/app/globals.css`.
The theme keeps:

- `--background: oklch(97.02% 0 0)`
- `--surface-secondary: oklch(95.24% 0 0)`
- `--surface-tertiary: oklch(93.73% 0 0)`
- `--accent: oklch(0% 0 0)`
- `--radius: 0.125rem`
- `--field-radius: 0.125rem`

Missing foreground, surface, overlay, field, focus, and shadow tokens are filled
in beside the supplied values so HeroUI and HeroUI Pro components render
predictably.

## Components

- App shell: HeroUI Pro `AppLayout`
- Sidebar: HeroUI Pro `Sidebar`
- Command palette: HeroUI Pro `Command`
- Folders and pages: HeroUI Pro `ItemCard`
- Empty states: HeroUI Pro `EmptyState`
- Base components: only use `@heroui/react` where needed for Button, Avatar,
  Chip, Kbd, and similar primitives.

## Rules

- Do not reintroduce large custom radii such as `rounded-2xl`, `rounded-3xl`, or
  `rounded-[2rem]`.
- Use `rounded-[calc(var(--radius)*2)]` for custom surfaces that need a radius.
- Do not add decorative color palettes for folders; keep the product monochrome.
- Use Gravity UI icons from `@gravity-ui/icons`.
- Keep visible app scope to folders, pages, editor, command search, and public
  read-only pages.

## Interaction

- Ctrl/Cmd+K opens the command palette.
- Escape closes the command palette.
- `/` opens the editor slash command menu.
