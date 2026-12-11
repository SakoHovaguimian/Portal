# Loadable themes

Portal follows Rune's semantic theme-object pattern. A complete `ThemeDefinition` owns backgrounds, foregrounds, palette, radii, shadows, typography, spacing, borders, selection treatment, and motion. A component consumes roles; it never branches on a theme ID.

Themes style the same screens, content, and actions. Use shared role values for differences in shape, density, control materials, and motion. Keep label visibility, layout variants, and interaction decisions in the shared components and their product callers.

Open **Appearance** to select a theme. The component library uses the same controls and includes local specimens. Selecting a theme loads its signature palette and keeps the current light/dark mode. Each theme owns its complete palette; color is not a separate preference. Reduced motion always takes precedence over a theme's animation.

## Presets

| Theme       | Material And Geometry                                                                   | Type And Density                                  |
| ----------- | --------------------------------------------------------------------------------------- | ------------------------------------------------- |
| Portal      | Familiar Aqua workspace, moderate corners, restrained elevation                         | IBM Plex Sans, comfortable rhythm                 |
| Studio      | Cool cobalt surfaces, larger rounded corners, soft elevation                            | Open spacing and generous controls                |
| Atelier     | Warm paper, small corners, flat ruled surfaces                                          | Serif headings and quiet motion                   |
| Blueprint   | Cool technical surfaces, square corners, flat outlines                                  | Monospace type and compact spacing                |
| Arcade      | Cream/plum surfaces, strong outlines, hard offset shadows                               | Bold headings and expressive presses              |
| Dusk        | Lavender/plum surfaces, rounded panels, tinted elevation                                | Balanced spacing and subdued movement             |
| macOS / iOS | Grouped neutral surfaces, blue actions, green switches, rounded tracks and white thumbs | Apple system font stacks and native-style density |
| Carbon      | Near-black dark surfaces, jade actions, large control and panel corners                 | Instrument Sans, 16px body and controls           |
| Warm Blue   | Warm neutrals, vivid blue actions, pill buttons, subtle bottom elevation                | Instrument Sans, compact controls                 |

Every preset supplies light and dark backgrounds, foregrounds, palette, shadows, borders, and state opacity. Shape, type, rhythm, and motion remain consistent between its modes.

Cupertino and Carbon use the optional typed `controls` extension for slider and progress geometry, switch dimensions, thumb color and elevation, and segmented selection colors. Other presets derive these roles from their semantic values. See [progress and value controls](VALUE_CONTROLS.md) for the API and runtime mapping. Themes never require a component to branch on their ID.

## Ownership

```text
src/themes/presets/*.ts + src/themes/models/*
  → compileTheme(themeObject, mode)
  → src/themes/themePlugin.mts at CSS build time
  → --portal-* values selected by data-theme and data-theme-id
  → src/app/theme.css semantic/Tailwind registrations
  → shared controls, shells, feature pages, and public pages
```

`src/themes/semanticAliases.ts` adapts the existing UI vocabulary and retains supporting primitive scales. Theme-specific appearance values belong in the preset objects, rather than in the adapter. `DESIGN.md` documents the accepted system; it does not generate a separate palette.

| Object Role                             | Runtime Roles                                                                     | Representative Consumers                                    |
| --------------------------------------- | --------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| `backgrounds`, `foregrounds`, `palette` | `--color-bg-*`, `--color-primary`, `--color-accent`, landing/shell aliases        | Pages, cards, text, buttons, notifications, public articles |
| `radius`                                | `--radius-control/card/overlay/chip`, existing `--radius-*` scale                 | Fields, buttons, cards, menus, dialogs, sidebar             |
| `shadow`                                | `--shadow-control/card/overlay`, existing shadow and shell aliases                | Controls, cards, popups, toasts, sidebar                    |
| `border`                                | `--border-width-control`, `--border-style-control`, border/focus/selection colors | Controls, table separators, surfaces, keyboard focus        |
| `typography`                            | `--font-body/display/mono`, `--text-*`, font weights/tracking                     | Body copy, titles, navigation, tables, code                 |
| `spacing`                               | `--spacing`, `--space-page/panel/section/field`, `--control-height-*`             | Tailwind rhythm, page composition, fields, shell            |
| `motion`                                | `--motion-duration-*`, easing and scale roles                                     | Presses, hover, selection, overlays, entrances              |
| `selection`                             | `--selection-*-opacity` → `--color-selection-*`                                   | Navigation, chips, tiles, listboxes, selected rows          |

True circular geometry such as radio marks, avatars, spinners, and unread dots remains circular. A functional disabled state or embedded table may deliberately suppress elevation. Those are component semantics, not alternate theme definitions.

## Load a registered theme

The provider uses the client-container preference service. Import the hook from the existing provider; do not create another preference store.

```tsx
const appearance = useThemePreference();

await appearance.setThemeId('blueprint');
await appearance.setPreference({ mode: 'dark' });
```

`setPreference` accepts a patch and preserves other properties. `setThemeId` applies the complete preset and preserves the current mode. Theme IDs are technical identifiers; all names, descriptions, and visible labels remain in `src/strings.ts`.

## Author a theme object

Start from a complete existing preset, give the new theme its own file, and use `satisfies ThemeDefinition` so missing roles fail TypeScript. Independent role types live in separate files under `src/themes/models`.

1. Add the ID to `src/models/themeId.ts`.
2. Create a complete object under `src/themes/presets/` and register it in `src/themes/catalog.ts`.
3. Add the name and description to `strings.designSystem.themeStudio.themes` in `src/strings.ts`.
4. Register any new self-hosted font family in `src/themes/fonts.ts`. Presets can reuse loaded fonts or system stacks directly.
5. Add the ID to `scripts/initializer/configuration.mjs` if it should also be available as an initializer default.
6. Select it in Appearance. The picker, bootstrap, provider, and component library derive their options from the registry.
7. Run the project checks/build and inspect real pages, popups, keyboard focus, and narrow layouts in both modes. Use local demo data.

Responsive breakpoints remain build-time CSS constants because media queries cannot resolve runtime variables. The class-merging helper recognizes the registered `border-control` width and named radius roles, preserving strokes alongside border-color utilities.

No theme-specific stylesheet or screen variants are needed. Existing role values can change without touching `theme.css`. When introducing a genuinely new semantic role, add it to the role model, compiler, and `theme.css` utility registrations, then migrate its shared consumer.

The compiler also accepts a complete object directly for scoped previews or product-owned composition:

```tsx
import { compileTheme, getTheme, themeVariablesToStyle } from '@/themes';

const base = getTheme('studio');
const previewTheme = {
  ...base,
  radius: { ...base.radius, control: '0.25rem', card: '0.5rem' },
};
const previewStyle = themeVariablesToStyle(compileTheme(previewTheme, 'light'));
```

Use `getThemePreviewStyle(id, mode)` for registered previews. These helpers repeat the semantic aliases inside the preview scope, so a preview's background, border, type, and shadow resolve against its own values. The optional third argument lists the roles needed by a small preview. The compiler includes their nested variable references automatically. Keep [previewRoles](../src/modules/settings/components/ThemePreview.tsx) in sync with the specimen styles in [ThemeStudio.module.css](../src/modules/settings/components/ThemeStudio.module.css) to avoid embedding the entire theme in each server-rendered choice.

## Persistence and startup

Appearance stays in the existing `semantic-web-theme` storage key as `{themeId, mode}`. The root layout sets the project default attributes for the server-rendered page. Before first paint, the nonce-bearing ThemeScript validates stored IDs and modes and restores the attributes, dark class and motion preference. Invalid data falls back to the configured project default. The provider updates the same attributes on saved changes and cross-tab events. Storage write failures leave the applied preference unchanged and produce the existing inline save error.

The [Tailwind plugin](../src/themes/themePlugin.mts) runs the existing compiler for every preset and mode. The first light preset supplies the common declarations. Mode and preset rules contain the differences. Next serves these rules in the versioned global stylesheet so a theme change needs no network request or inline property loop. Scoped preview cards still use the same compiler directly. The default Portal heading and body share the IBM Plex Sans variable font. Monospace and alternate families load when used.

The shell's toggle icon follows the document mode at first paint. The appearance picker reserves its layout while the provider restores the saved preference before showing the selected theme and mode.

Old `{mode, accent}` records load as Portal and preserve light/dark mode. Obsolete accent overrides are ignored; the selected theme owns its colors. Changes synchronize across browser tabs through the existing storage event.

The Next font variables use `--font-portal-*` on the document root. Theme-owned `--font-body/display/mono` can therefore change without a font-loader class on the body overriding them. Browser theme switching makes no font-service, backend, Firebase, analytics, or notification calls.

## Avatar And Switch Shapes

`ThemeDefinition.radius.avatar` owns avatar corners, including image clipping and group overflow controls. `compileTheme` maps it through the prefixed runtime adapter to `--radius-avatar` / `rounded-avatar`. Every preset supplies this role; Blueprint uses zero, while Cupertino explicitly keeps circular avatars. Presence markers retain their circular semantic shape.

Optional `radius.button` and `radius.sidebarItem` use `radius.control` by default. Carbon supplies capsules for both. The top bar's labeled Back action uses the shared button geometry in every theme.

`spacing.buttonInlinePadding` controls the shared button's horizontal inset. It defaults to four spacing units. Icon buttons use their own square geometry.

Optional `controls.switchTrackRadius` and `controls.switchThumbRadius` fall back to the theme's control and small radii. The compiler maps them to `--radius-switch-track` and `--radius-switch-thumb` through `theme.css`. Switch frames, checkbox input geometry, thumb, and interaction halo use the same roles. Cupertino supplies explicit pill/circle values. Avoid screen-local theme ID checks or hardcoded rounding.

`controls.colors[mode].switchThumbOn` optionally gives the checked thumb a contrasting color against the active track. Carbon uses the same action fill and foreground for checked switches and selected segments. Other presets inherit the standard thumb color unless they supply an override.

## Overlay Motion Profiles

`ThemeMotion.overlays` optionally defines `modal`, `alert`, `sheet`, `menu`, and `toast`. Each partial profile accepts `duration` and `exitDuration` in milliseconds, `scale`, `travel` in pixels, and a CSS `easing` value. Every bundled preset supplies all five profiles; no component branches on its theme ID. Older objects omit the extension and derive defaults from their existing `enter`, `fast`, `enterScale`, and `ease` roles through `resolveThemeOverlayMotion`.

For example, a theme can give sheets a longer settle and keep dialog motion compact:

```ts
motion: {
  ...base.motion,
  overlays: {
    ...base.motion.overlays,
    modal: { duration: 320, exitDuration: 180, scale: 0.96, travel: 12 },
    sheet: { duration: 420, exitDuration: 240, scale: 1, travel: 40,
      easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
  },
},
```

`compileTheme` emits `--motion-{surface}-{duration/exit-duration/scale/travel/ease}` → `--portal-*` application values → semantic registrations in `theme.css`. Scoped theme previews receive the same unprefixed roles. `usePresentationMotion` resolves the same canonical function for JavaScript duration snapshots and optional `--presentation-{surface}-*` overrides. Generic Modal uses `modal`; AlertModal uses `alert`; SheetPanel uses `sheet`; mobile navigation and authored popovers use `menu`; ToastStack uses `toast`. Tooltips retain the lightweight feedback timings.

Priority: saved/device Reduced Motion → per-request override → scoped preview → saved browser override → individual theme profile → inherited theme fallback. `PresentationMotionConfig` supports separate `modalDurationMs`, `alertDurationMs`, `sheetDurationMs`, `menuDurationMs`, and `toastDurationMs`, plus a shared optional `exitDurationMs`, scale, travel, and easing. Existing saved records remain valid. Appearance’s duration sliders deliberately override all surfaces; **Use Theme Defaults** removes overrides rather than freezing a copy of the current values. The displayed defaults summarize the alert profile.

Shipped entrance/exit timings (ms):

| Theme       | Modal   | Alert   | Sheet   | Menu    | Toast   |
| ----------- | ------- | ------- | ------- | ------- | ------- |
| Portal      | 260/160 | 280/160 | 340/200 | 300/180 | 380/180 |
| Studio      | 320/180 | 320/180 | 400/220 | 360/200 | 420/200 |
| Atelier     | 280/160 | 280/160 | 340/180 | 300/160 | 360/160 |
| Blueprint   | 160/80  | 160/80  | 220/120 | 200/100 | 260/120 |
| Arcade      | 240/120 | 240/120 | 300/160 | 260/140 | 340/160 |
| Dusk        | 340/180 | 340/180 | 400/220 | 360/200 | 420/200 |
| macOS / iOS | 320/180 | 320/180 | 420/240 | 380/220 | 440/200 |
| Carbon      | 280/155 | 250/145 | 360/200 | 240/140 | 320/170 |

Dialog travel is a small displacement. Sheet/menu/toast travel extends their edge runway; their own dimensions supply the offscreen starting position. Authored popovers use a quarter of the menu travel with its scale/easing and actual trigger origin. List reflow uses the shared theme entrance role on wrappers, independently of toast arrival. Bottom-sheet settling resolves its own entrance duration/easing. A duration of zero is supported, and reduced motion suppresses existing JavaScript movement as well as subsequent transitions.
