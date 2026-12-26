# Design System: Corpora UI

**Project** · `exegia/corpora-ui`

**Component targets** · React (TypeScript or JavaScript) · GPUI (Rust) · React Native (TypeScript or JavaScript) · SwiftUI (Swift) · WinUI 3 (.NET, C# and XAML)

All five targets share the color contract in section 2. React and GPUI supply the component references in this repository. For React Native, SwiftUI, and WinUI, this guide maps the same design roles to each toolkit. The published site demonstrates the web components and has its own presentation theme.

**Visual references** · [Published component site](https://corpora-ui-pi.vercel.app/) · [Native gallery and component equivalents](gpui/README.md)

## 1. Visual Theme & Atmosphere

Corpora UI puts a passage, an annotation, or a research answer at the center of the screen. The passage reads as a continuous column. Chapter references sit just above its baseline, notes open beside their source, and navigation occupies its own rail. Compact controls and quiet separators leave room for text. A filled action, the active location, and a validation error each have a distinct visual treatment.

| Surface | What a screen using it looks like | Where the design lives |
| --- | --- | --- |
| Web application | White or near-black workspace, rounded panels, compact controls, indigo primary actions. Passage text, navigation labels, and source metadata have distinct type treatments. | React components in TSX compose semantic HTML and Base UI primitives. Tailwind utilities read CSS custom properties. TypeScript and JavaScript consumers share the components and the `@exegia/corpora-ui/index.css` stylesheet. [Web architecture](react/ARCHITECTURE.md) |
| Component documentation | A centered introduction gives way to galleries of working controls. Component pages put a live preview, prop controls, and usage examples alongside navigation. Amber identifies actions in the surrounding site. | Fumapress renders Markdown and MDX with React stories. The site has its own stylesheet and layout. [Site configuration](react/press.config.tsx) · [Home page](react/content/index.mdx) |
| GPUI desktop application | The same vocabulary of rails, reading panels, source chips, and action rows appears in a window. Interface text uses Allo, standalone cards have a fine raised edge, and icon-only buttons can be circular. | Rust components compose GPUI Kit controls. `corpora_ui::init(cx)` installs the theme. Standard controls read `cx.theme()`, and Corpora-specific roles are available from `cx.palette()`. [Native foundations](gpui/crates/corpora-ui/src/foundations) · [Crate guide](gpui/crates/corpora-ui/README.md) |

The reusable layers are **atoms**, **composed components**, and **blocks**. A reference chip is an atom. A research answer composes prose, provenance, and actions. A chat or reading workspace arranges several such components and owns their layout. When building a component, start with its content, action, and states. Choose its color and type roles, then use the control and layout conventions of the target platform. A component name such as “primary button” describes its emphasis across platforms even when the default button style differs.

## 2. Color Palette & Roles

**One source for all five platforms.** `theme.toml` owns each semantic role’s light and dark values, foreground pairings, opacity, and gradient stops. It references the raw color scales in its companion `palette.toml`. Change a role in the shared theme once. Platform resources consume that definition directly or are generated from the same revision. A component binds to a role such as `primary` and its matching `primary-foreground`. The hex values below are visual references, rounded to eight-bit sRGB after channel clipping. [Shared theme](gpui/crates/corpora-ui/src/foundations/theme.toml) · [Referenced color scales](gpui/crates/corpora-ui/src/foundations/palette.toml)

| Target | How a component consumes the shared theme |
| --- | --- |
| React | Generate the light and dark CSS custom properties and Tailwind bindings from the TOML files. Components use roles such as `bg-primary` and `text-primary-foreground`. The npm package includes the compiled stylesheet. |
| GPUI | Resolve the same TOML files in Rust and read the active roles through `cx.theme()` or `cx.palette()`. |
| React Native | Derive light and dark TypeScript or JavaScript color objects from the theme. Select the appearance once and pass role values to component styles. |
| SwiftUI | Derive named asset colors or Swift theme values with light and dark variants. Use the same semantic names for fills, text, and gradient stops. |
| WinUI 3 | Derive light and dark XAML theme brushes and bind them through `{ThemeResource}`. In a Windows contrast theme, preserve the roles and allow user-selected system brushes to supply their values. |

Keep the semantic name across toolkits. The TOML role `bubble-sender-foreground` is CSS `--bubble-sender-foreground`, Tailwind `text-bubble-sender-foreground`, and Rust `bubble_sender_foreground`. A palette step such as `indigo.500` maps to `--color-indigo-500`. Ordered groups use one-based CSS names such as `--chart-1` and `--brand-exegia-2`. The `shadow` color is exposed as `--corpora-shadow` because Tailwind reserves `--shadow` for box-shadow geometry. Older chat names such as `--semantic-danger` alias the corresponding shared role, `destructive` in this case. [GPUI color resolver](gpui/crates/corpora-ui/src/foundations/color.rs) · [React token integration in PR #224](https://github.com/exegia/corpora-ui/pull/224)

With the React integration in PR #224, development startup and both production builds regenerate the CSS. After a TOML edit, run `bun run colors` from `react/` and include the regenerated stylesheet. Run `bun test scripts/generate-colors.test.ts` there to catch drift. When checking a platform binding, compare each role in both appearances, including opacity and the order of gradient stops. The docs site uses its own amber navigation and focus tokens, while component previews use the shared roles. [Site styles](react/src/app.css)

### Surfaces and boundaries

| Role | Light | Dark | Use |
| --- | --- | --- | --- |
| Background / foreground | Paper white `#FFFFFF` / ink `#0A0A0A` | Ink `#0A0A0A` / chalk `#FAFAFA` | Canvas, passage text, ordinary labels, and icons. |
| Card / popover | White `#FFFFFF` | Charcoal `#171717` | Cards collect related content. Popovers lift choices or details above it. Both take the corresponding foreground role. |
| Sidebar | Chalk `#FAFAFA` | Charcoal `#171717` | A slight surface change locates navigation beside the working area. |
| Muted / muted foreground | Mist `#F5F5F5` / gray `#737373` | Graphite `#262626` / silver `#A1A1A1` | Wells and subdued regions use the fill. Descriptions, captions, and metadata use the ink. |
| Accent / accent foreground | Mist `#F5F5F5` / charcoal `#171717` | Graphite `#262626` / chalk `#FAFAFA` | Neutral hover or selection, including a ghost button under the pointer. |
| Border / input | Hairline gray `#E5E5E5` for both | White `#FFFFFF` at 10% / 15% | Separators and control boundaries. The stronger dark input edge helps trace a field. |
| Ring | Silver `#A1A1A1` | Gray `#737373` | Keyboard-focus color for components. Docs navigation uses its own amber focus role. |
| Overlay | Black `#000000` at 5% | Black `#000000` at 20% | Scrim behind a dialog, drawer, or sheet. |
| Inverted surface / ink | Deep zinc `#18181B` / chalk `#FAFAFA` | Zinc `#3F3F46` / chalk `#FAFAFA` | High-emphasis badges and inverted surfaces. |

### Actions, identity, and status

| Role | Light appearance | Dark appearance |
| --- | --- | --- |
| Primary action · `primary` / `primary-foreground` | Deep indigo `#432DD7` with pale lavender `#EEF2FF` ink | Bright indigo `#615FFF` with pale lavender `#EEF2FF` ink |
| Secondary action · `secondary` / `secondary-foreground` | Pale zinc `#F4F4F5` with deep zinc `#18181B` ink | Dark zinc `#27272A` with chalk `#FAFAFA` ink |
| Active sidebar action · `sidebar-primary` / `sidebar-primary-foreground` | Vivid indigo `#4F39F6` with pale lavender `#EEF2FF` ink | Bright indigo `#615FFF` with pale lavender `#EEF2FF` ink |

**Logo mark.** The Corpora mark is a clay tablet with three wedge strokes cut out of it. Draw it in gold `#CA8900` on light surfaces and in bright gold `#FFB71E` on dark surfaces such as `#191919`. The strokes are holes, so the surface shows through them. Its tilt is part of the drawing. Keep it unrotated and in one flat color.

**Wordmark and docs badge.** The wordmark is lowercase “corpora”, black on light surfaces and white on dark ones. It ships as outlined paths, so no screen loads a font for it. Documentation sites use the badge version, which stacks the wordmark over “docs” in a rounded badge. The badge is black with white letters on light surfaces, and white with `#191919` letters on dark ones. [Light badge](react/public/logo-light.svg) · [Dark badge](react/public/logo-dark.svg)

**Brand accents.** The `brand-corpora` fill is ochre yellow (`#E8B124`) with near-black `brand-corpora-foreground` ink. The `brand-exegia` gradient runs from violet (`#2700B1`) to aubergine (`#270050`) with near-white `brand-exegia-foreground` ink. These pairings are shared across appearances and platforms. [Brand roles and gradient](gpui/crates/corpora-ui/src/foundations/theme.toml)

| Meaning | Solid fill, light / dark | Text on a tinted or outlined surface, light / dark |
| --- | --- | --- |
| Error or destructive action | Signal red `#E7000B` / coral red `#FF6467` | Deep red `#C10007` / coral red `#FF6467` |
| Information | Clear blue `#2B7FFF` in both modes | Cobalt `#1447E6` / sky blue `#51A2FF` |
| Success | Emerald `#00BC7D` in both modes | Deep emerald `#007A55` / mint `#00D492` |
| Warning | Amber `#FE9A00` in both modes | Burnt amber `#BB4D00` / golden yellow `#FFB900` |

Solid status badges pair the hue with the shared `on-status` ink (white `#FFFFFF`). Soft badges use a tint and a visible label. Outlined badges carry the meaning in their text. Charts have a separate five-step violet series progressing from pale lilac to deep violet (`#C4B4FF`, `#8E51FF`, `#7F22FE`, `#7008E7`, `#5D0EC0`). [Badge variants](react/src/components/ui/badge.tsx) · [Chart and status tokens](gpui/crates/corpora-ui/src/foundations/theme.toml)

## 3. Typography Rules

| Role | React and the documentation site | Rust / GPUI |
| --- | --- | --- |
| Interface text | The library declares **Inter Variable** for sans text and **Figtree Variable** for the heading role, with sans-serif fallbacks. The docs load those faces and also declare **Geist** as a default. The published home page resolves to Inter for its body and headline. Consumers supply the font files through their host stylesheet. | Bundled **Allo** serves interface text and headings. Weight separates a control label from a section heading. The theme font provides a fallback. |
| Titles and supporting text | A card title is 18 px semibold Figtree with tight leading. A frame title is 14 px semibold, and its description is 14 px regular in muted ink. The general text sizes are 14, 16, and 18 px at a 16 px root. | The heading role is semibold at the 2xl size. Paragraphs use a 1.75 rem line height. Captions and subscripts use the small, muted end of the scale. |
| Passage text | The chapter reader uses the **corpus** family, defined as **Noto Sans Variable** by the site. Its 16 px text sits on 24 px lines. Chapter references and note markers are smaller than the passage. The article takes its direction from the translation. | The reading family is bundled **Caudex**. A passage can opt into it through `Text::serif()`. Allo remains available for nearby controls and metadata. |
| Documentation and code | The header uses the outlined docs badge from section 2. The home headline is bold, closely tracked (−0.04 em), and set on 1.02 line height. The docs declare **JetBrains Mono** for monospace. | The gallery presents the native text roles and controls. Source snippets use the code-block component. |

The distinction between application chrome and passage text also survives a host theme. The included reading-room consumer uses a system sans for controls and Georgia for passages. [Web type and motion tokens](react/src/assets/css/theme.css) · [Site fonts](react/src/app.css) · [Chapter reader](react/src/components/blocks/reader/variant2.tsx) · [Native fonts](gpui/crates/corpora-ui/src/foundations/typography.rs) · [Consumer theme](react/examples/consumer/src/style.css)

### Type on mobile and Windows

| Target | Interface, reading, and scaling |
| --- | --- |
| React Native | Define text styles for label, title, passage, and caption. Use the platform font or a bundled family with coverage for the corpus script. Keep font scaling enabled and let controls grow when text wraps. Express measurements in React Native layout units. [Text](https://reactnative.dev/docs/text) |
| SwiftUI | Map the passage to a body text style, a section title to a headline, and provenance to a caption. A custom reading face can scale relative to the body style. Use points for geometry and `@ScaledMetric` for dimensions that should grow with the text. [ScaledMetric](https://developer.apple.com/documentation/swiftui/scaledmetric) |
| WinUI 3 | Use XAML text styles for headings, body text, and captions. A reading style can override the font family while retaining text scaling, wrapping, and the passage’s reading direction. Express control geometry in effective pixels. [Windows typography](https://learn.microsoft.com/en-us/windows/apps/design/style/typography) |

## 4. Component Stylings

### Controls, cards, and overlays

| Component | Appearance and behavior |
| --- | --- |
| Button | On the web, the default is a filled primary action. The ordinary labeled button is 36 px high, becoming 32 px from the 40 rem breakpoint. A 2 px focus ring sits 1 px outside it. Coarse pointers get at least a 44 × 44 px target. Loading preserves a text label and adds an inline spinner, or replaces the icon in an icon-only action. In GPUI the default is **outline**. Select `.primary()` for the filled action. A medium button is 32 px high at base scale. Labeled GPUI buttons have a rounded rectangle, and icon-only commands have a circular face. [Web button](react/src/components/ui/button.tsx) · [Native button](gpui/crates/corpora-ui/src/atoms/button.rs) |
| Field | A fine input-colored stroke encloses a single field. Placeholder text is muted. A focused web field gets a stronger edge and a 3 px translucent ring. Invalid state changes the border toward red. A field label, help text, and error message establish the meaning in words. Keep these aligned with the entry edge. [Web input](react/src/components/ui/input.tsx) · [Web field](react/src/components/ui/field.tsx) · [Native field](gpui/crates/corpora-ui/src/atoms/field.rs) |
| Card and frame | A standalone card has a fine border, a faint edge highlight, and a shallow shadow. The title and description stack at the leading edge, with room for a trailing action. The web card starts with 24 px padding and a 6 px gap between header lines. A frame groups several panels behind one outer boundary and removes the repeated lift of the inner cards. [Web card](react/src/components/ui/card.tsx) · [Native card](gpui/crates/corpora-ui/src/atoms/card.rs) |
| Overlay | An anchored popover keeps a short explanation or choice near its trigger. A web dialog uses a larger radius, popover surface, and a soft shadow over a blurred backdrop. Its mobile sheet treatment meets the bottom edge. Menus, tooltips, and dialogs have distinct components with their own focus behavior. [Web dialogs](react/src/components/ui/dialog) · [Overlay compositions](react/src/components/ui/overlays.ts) |

**Geometry and depth.** React and GPUI start with a 14 px large radius at the default scale. Small, medium, large, extra-large, and 2xl correspond to 8.4, 11.2, 14, 19.6, and 25.2 px. Web buttons and standalone cards use medium corners. GPUI labeled buttons and standalone cards use large corners. A pill has fully rounded ends. Keep nested curves concentric where panels meet a frame. Raised controls catch a fine highlight on their upper edge and shade the opposite edge. A pressed control loses lift or takes an inset edge. These differences remain visible on an otherwise nearly flat page. [Web radii](react/src/assets/css/theme.css) · [Web shadows](react/src/assets/css/shadows.css) · [Native radii](gpui/crates/corpora-ui/src/foundations/radius.rs) · [Native shadows](gpui/crates/corpora-ui/src/foundations/shadow.rs)

**Glass.** Source chips and floating actions are examples where the surface below can show through. The web offers clear, frosted, subtle, liquid, and refractive finishes with different tint, blur, and edge lighting. The default Rust crate paints a translucent surface. The full backdrop blur and refraction use the patched macOS Metal renderer and the `glass` feature. The text label or glyph stays in the foreground in either treatment. [Web glass finishes](react/src/lib/glass-variants.ts) · [Native rendering support](gpui/crates/corpora-ui/README.md)

**Icons.** A glyph inside a labeled web button is typically 18 px on a narrow screen and 16 px from the 40 rem breakpoint. It follows the label color at reduced opacity. The reference chip is more specific, using a 14 px angled link in amber. GPUI controls can draw from the bundled Reicon assets and GPUI Kit icons. An icon-only action keeps an accessible name that describes the action, such as “Close” or “Search.” [Web button](react/src/components/ui/button.tsx) · [Reference chip](react/src/components/atoms/reference.tsx) · [Native assets](gpui/README.md)

### Building a component on each platform

| Target | Actions and fields | Theme, states, and accessibility |
| --- | --- | --- |
| **React** · web · TSX / JSX | Compose the library’s `Button`, `Input`, and `Card`. Use a button for an action and an anchor for a destination so keyboard activation and browser link behavior follow the action. | Resolve colors through CSS custom properties. Apply keyboard focus, pressed, disabled, loading, and invalid states where relevant. Give an icon-only control an accessible name. [Button](react/src/components/ui/button.tsx) · [Field](react/src/components/ui/field.tsx) |
| **GPUI** · desktop · Rust | Compose the existing atoms with GPUI Kit controls. `Button::new(id).primary()` identifies the main action. Keep each interactive element’s identity stable across renders. | Read the active theme and palette at render time. Use the stock control’s keyboard activation and focus behavior, then apply Corpora’s fill, rounded edge, or emboss. [Button](gpui/crates/corpora-ui/src/atoms/button.rs) · [Theme](gpui/crates/corpora-ui/src/foundations/theme.rs) |
| **React Native** · iOS and Android · TSX / JSX | Use `Pressable` for a styled action, `TextInput` for entry, and `View` and `Text` for a card. A small chip can have a larger touch target through padding or `hitSlop` within its parent’s bounds. | Use `useColorScheme` or the host’s appearance setting to select the shared theme’s role pairs. Give the action a role and label, expose disabled or busy state to assistive technology, and provide pressed feedback. Respect reduced motion when animating a change. [Pressable](https://reactnative.dev/docs/pressable) · [Appearance](https://reactnative.dev/docs/usecolorscheme) · [Accessibility](https://reactnative.dev/docs/accessibility) · [Motion preferences](https://reactnative.dev/docs/accessibilityinfo) |
| **SwiftUI** · iOS, iPadOS, and macOS · Swift | Use `Button` and `TextField` for their native activation and editing behavior. Apply a `ButtonStyle` for Corpora fill, label, corners, and pressed feedback. A card can group its heading, passage, and actions in a leading-aligned stack. | Resolve named colors for light and dark appearances. Keep the control label available to VoiceOver when displaying only an icon. Honor Dynamic Type and Reduce Motion. Preserve keyboard focus on macOS and with a hardware keyboard. [ButtonStyle](https://developer.apple.com/documentation/swiftui/buttonstyle) · [Reduce Motion](https://developer.apple.com/documentation/swiftui/environmentvalues/accessibilityreducemotion) |
| **WinUI 3** · Windows desktop · C# / XAML | Use `Button` for a command, `TextBox` for entry, and a `Border` around a layout panel for a card. Bind the command and enabled state in XAML. | Resolve paired brushes with `{ThemeResource}` and theme dictionaries. Keep pointer-over, pressed, disabled, and keyboard-focus feedback. Supply an automation name for icon-only commands. In a Windows contrast theme, map fills and text to paired system brushes so the user’s selected colors take effect. [XAML theme resources](https://learn.microsoft.com/en-us/windows/apps/develop/platform/xaml/xaml-theme-resources) · [Contrast themes](https://learn.microsoft.com/en-us/windows/apps/design/accessibility/high-contrast-themes) |

### Reading, research, and conversation

| Pattern | How to render it |
| --- | --- |
| Passage with annotations | Lead the line with a small superscript chapter reference. A dotted underline identifies an annotated span. A note marker sits close to the word. On the web, Enter or Space opens an interactive span or note, and the chapter link retains normal link activation. One anchored popover presents the active detail. [Verse story](https://corpora-ui-pi.vercel.app/composed/verse) · [Web verse](react/src/components/composed/verse/verse.tsx) · [Native verse](gpui/crates/corpora-ui/src/composed/verse.rs) |
| Source and research answer | Set the answer in normal foreground, followed by labeled source, date, and author rows when supplied. Put citation and sharing actions after the evidence. A reference chip combines a short source name with an amber link glyph. Its optional preview repeats the source label and sets the excerpt beside a narrow amber rule. [Research answer](react/content/composed/research-answer.mdx) · [Web reference](react/src/components/atoms/reference.tsx) · [Native reference](gpui/crates/corpora-ui/src/atoms/reference.rs) |
| Conversation | Human messages sit in compact bubbles on opposing sides. The sender uses indigo in light mode and a near-white fill in dark mode. The recipient uses a neutral surface. The last bubble in a run has a tighter corner on the speaker’s side. Agent output flows as prose, with room for references, recommendations, and actions below. [Web bubble treatments](react/src/components/atoms/bubble/utils.ts) · [Native bubbles](gpui/crates/corpora-ui/src/atoms/bubble.rs) |
| Navigation tree | Indentation and disclosure chevrons convey hierarchy. The current row retains its selection as the pointer moves. In a folded rail, icon labels remain accessible. File-row actions can appear on hover or keyboard focus. A breadcrumb keeps the current path readable above the passage. [Tree variants](react/content/composed/tree.mdx) · [Native tree](gpui/crates/corpora-ui/src/composed/tree.rs) |

**Motion.** The React and GPUI foundations define 40 ms between staggered items, 80 ms for the smallest transitions, 150 ms for quick feedback, and 250, 350, 400, and 500 ms for longer changes. The standard smooth-out curve is `(0.22, 1, 0.36, 1)`. The web button presses to 99% and suppresses that scale change under reduced motion. The documentation hero also suppresses its repeating vertical drift under reduced motion. GPUI motion durations stay fixed as the interface zoom changes, while travel distances scale with the UI. [Web button](react/src/components/ui/button.tsx) · [Docs hero](react/src/components/docs/hero.tsx) · [Native motion](gpui/crates/corpora-ui/src/foundations/motion.rs)

## 5. Layout Principles

**Reading column.** Let the workspace fill its available width and bound the passage inside it. The web chapter reader centers a column up to 48 rem wide, with 24 px above and below. Chapter titles sit centered above the text. Controls, translation choices, and supporting context can occupy neighboring panels, so they can open and close independently of the passage. [Chapter layout](react/src/components/blocks/reader/variant2.tsx) · [Working reader story](react/src/components/stories/corpus-navigation.story.tsx)

**Application shell.** Reserve room for the central content first. As the component narrows, the expanded left rail shrinks to its minimum, folds to icons, then disappears when even that would crowd the body. An optional inspector occupies the trailing side when space permits. The React shell measures its container, including inside an embedded preview, and retains the requested rail width for when space returns. The GPUI shell starts with an 8 px gutter, 256 px sidebar, 180 px sidebar minimum, 56 px icon rail, 360 px body floor, and 320 px secondary panel at base scale. Its desktop variant also reserves 48 px for the title bar. [Web shell](react/content/blocks/shell.mdx) · [Web fit rules](react/src/components/blocks/shell/shell-metrics.ts) · [Native shell](gpui/crates/corpora-ui/src/blocks/shell.rs)

**Multi-panel workspace.** Scaffold places an icon rail on a soft backdrop, with a canvas of closable panels, a floating action group, and an inspector that can slide over the canvas. The GPUI corpus navigator uses a side-by-side picker from 1100 px of available component width and an in-place disclosure below it. Select the layout by the room a component actually has, including a narrow panel in a wide window. [Web scaffold](react/content/blocks/scaffold.mdx) · [Native scaffold](gpui/crates/corpora-ui/src/blocks/scaffold.rs) · [Native navigator](gpui/crates/corpora-ui/src/blocks/corpus_navigator.rs)

**Documentation on wide and narrow screens.** The home headline moves from 48 to 72 px at 48 rem. On wide screens, small examples of verses, search, and research answers surround the centered introduction. On narrow screens those examples disappear and the primary and outlined actions stay with the text. Gallery tiles move from one column to a four-column grid with varied spans. Inside a component page, the desktop sidebar, live preview, and table of contents support browsing. The narrow layout exposes navigation from the header. [Published home](https://corpora-ui-pi.vercel.app/) · [Button page](https://corpora-ui-pi.vercel.app/atoms/button) · [Gallery layout](react/src/components/docs/atoms-gallery.tsx) · [Docs navigation](react/src/components/docs/sidebar.tsx)

### Worked component · source reference chip

A reference chip identifies the passage behind a claim. Give it a short source label, a leading link glyph, a quiet rounded surface, and a visible activation state. A reference with a destination opens that destination. A reference with an excerpt can reveal the excerpt in context. Keep the citation and underlying reading position intact after dismissal. The web reference supplies the visual specimen. [Reference chip](react/src/components/atoms/reference.tsx)

| Target | Presenting an excerpt from the chip |
| --- | --- |
| React | Use the existing reference and preview-card composition. Preserve the real anchor when the reference has a URL. Let pointer and keyboard users reach the preview. |
| GPUI | Start with the existing reference atom. Use its compact label and glyph in the source row, and connect activation to the host’s source detail. [GPUI reference](gpui/crates/corpora-ui/src/atoms/reference.rs) |
| React Native | Give the chip a press action with an accessible label such as “View source, John 1:1.” Present the excerpt in a dismissible sheet or modal on a phone. Use the containing view’s available width when choosing an adjacent detail pane on a tablet. |
| SwiftUI | Present a popover from the source button when space permits, or a sheet in a compact presentation. Let the excerpt grow with Dynamic Type. Keep the same source label available when the reader returns to the passage. |
| WinUI 3 | Anchor a `Flyout` containing the source and excerpt to the chip’s button. Keep the keyboard focus indicator visible, support dismissal with Escape, and return focus to the source button. A persistent inspector can show the same content in a wider reading workspace. [Windows flyouts](https://learn.microsoft.com/en-us/windows/apps/design/controls/dialogs-and-flyouts/flyouts) |

**Component review.** In each target, inspect the chip in light and dark appearances, enlarge the text, open it with the primary input method and assistive technology, then dismiss it. The source label should remain identifiable, the excerpt readable, and the reader’s place preserved. For a WinUI control, repeat the check with a Windows contrast theme.
