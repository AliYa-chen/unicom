# Liquid Glass adoption

The app uses React 19 and Tailwind CSS v4 with [Liquid Glass UI](https://liquidglass.onemorethink.dev/docs/introduction.md). The 35 source files in `src/components/liquid-glass/` match the [official registry](https://liquidglass.onemorethink.dev/r/liquid-glass.json) at [v4.0.3, revision 38ed8b9](https://github.com/bilalgursen/liquid-glass/tree/38ed8b9b2792e80cc6878230f395318a9c1d4d61/src/components/liquid-glass). The site includes the [kit’s MIT license](../public/licenses/liquid-glass.txt) and the [notice for its surfaces and motion](../public/licenses/liquid-glass-motion.txt).

Import each component from its source file. Keep upstream files unmodified and apply app-specific settings through props and wrapper classes. The registry still installs UI SDK beta.13. This app pins both `@ui-sdk/core` and `@ui-sdk/react` to `0.1.0-beta.26` ([Apache-2.0](../public/licenses/ui-sdk.txt)). Keep their versions in sync. When updating, compare the registry files with the pinned revision, include all relative imports and test the app against the selected SDK pair. The current Switch and RangeSlider implementations use the kit’s WebGL runtime and include CSS fallbacks.

## Component coverage

| Interaction | Official components |
| --- | --- |
| Main navigation and its three pages | [`GlassTabBar` and `GlassTabBarPanel`](https://liquidglass.onemorethink.dev/docs/tab-bar.md) |
| Theme, login method, shared categories, units and thread presets | `GlassTabs` |
| Usage summary, balances and preferences | `GlassCard`, `Switch` |
| Shared usage per phone number and per package, speed node details and form | [`GlassAccordion`](https://liquidglass.onemorethink.dev/docs/accordion.md) |
| Refresh and screenshot toolbar | [`GlassButtonGroup`](https://liquidglass.onemorethink.dev/docs/button-group.md) |
| Card details and unit selection | [`GlassPopover`](https://liquidglass.onemorethink.dev/docs/popover.md), `GlassTabs` |
| Usage, shared amounts, time, network and speed summaries | [`GlassCounter`](https://liquidglass.onemorethink.dev/docs/tabs.md) |
| Account actions, top-centred notifications and buttons | `GlassMenu`, [`GlassToaster`](https://liquidglass.onemorethink.dev/docs/toast.md), `GlassButton` |
| Login, privacy and speed settings | `GlassDialog`, `GlassDialogClose`, `GlassInput`, `GlassActionButton` |
| Speed node and concurrent downloads | `GlassSelect`, `RangeSlider` |
| Manual theme changes | `sweepPage` |

## Navigation and glass defaults

`GlassTabBar` provides the main tab list and links each tab to its page. The app loads each page on first use and keeps it mounted afterward. Each panel has its own Suspense boundary so loading a page leaves the bar available. The app only positions the bar and reserves safe-area space. Its material, lens, dimensions, selection, icons’ size and motion come from the kit. Hiding the bar with `visibility` while a dialog is open lets the lens finish a press without measuring a zero-height bar.

The kit forwards `className` to the bar, with no prop for arbitrary attributes. The layout ref marks that element with `data-glass-skip` so the bar cannot be drawn into card canvases or exported images. The panels and the grid stay in place.

The default control surface is `hybrid`. Passing `tint`, `blur` or `optics` may switch a control back to `liquid`. Controls, grouped actions, dialogs, notifications and individual package and speed settings tiles use their default surfaces.

## Backdrops and dialogs

Dashboard and settings cards use the official `GlassCard surface="clear"` preset to keep the fine grid visible. The default frosted card blurs the grid. No custom shader parameters or live redraw are needed.

The dashboard keeps the refresh and screenshot group outside the exported area. The toaster uses `align="center"` with the default top placement, duration and safe-area offset. Card buttons and shared tabs get their icons from `usageKinds.js`. Detail panels fit the available viewport, with a scrollable inner surface for long names and short landscape screens. The popover measures the content against its rounded corners during the opening animation. Keeping 12 px of padding on the popover itself lets the content reach full size before the animation ends.

The account button uses `GlassButton asChild` with `GlassAccordionTrigger`. The summary card already provides the background, so the outer shared usage tile is transparent and has no horizontal padding. This keeps the account and status labels aligned with the plan name. The card count is plain text in the button. Rate, QCI and usage amounts still roll.

The `tiles` variant owns the height spring and respects reduced motion. Separate grid rows let the panel bounce closed without pushing the trigger into the card below. Card popovers and package accordions use the kit’s default tempo. Multiple packages can stay open at once. `followGlass` keeps the surrounding cards aligned while they move.

The usage area sets `data-glass-skip` so the backdrop cache cannot reflect earlier numbers into a moving panel. Screenshot capture waits for the selected tab to settle, expanded panels to release their inline height and closing panels to unmount. Export preserves explicit border radii for WebKit’s SVG renderer.

Each `GlassDialog` sets `closeOnOutsidePress={false}` to avoid losing form input. `GlassDialogClose` handles explicit dismissal and the SDK manages initial and return focus. The login dialog uses the SDK’s `container` prop to place it outside the inert page. The layout excludes the inactive page from glass snapshots while a dialog is open. The [upstream dialog fix](https://liquidglass.onemorethink.dev/changelog.md) keeps buttons on separate dialog layers apart. The app no longer changes the engine’s global cohesion settings.

The speed node picker uses [`GlassSelect`](https://liquidglass.onemorethink.dev/docs/select.md) with plain labels, `group`, `search` and a translated `empty` message. The SDK’s `--available-height` keeps the search field visible while the list scrolls in landscape.

The file address and custom node form use independent accordion tiles. In a short dialog the scroll area follows the opening tile until the content fits or its heading reaches the top. Collapsing a form keeps the draft. Saving it restores focus to the trigger.

## Theme and sign-in transitions

`src/components/appearance/themeSweep.js` passes the result of `sweepFrom(control)` to [`sweepPage`](https://liquidglass.onemorethink.dev/docs/sweep.md) with its default wave, palette and timing. The library can decline the animation, including for reduced motion. The selected mode then applies immediately. System updates, cross-tab updates and changes between modes with the same resolved theme also apply directly. The app uses the kit's `glass-measure` event to refresh stationary controls after the backdrop changes.

Both sign-in methods share a `GlassActionButton` with `onAction`, `onActionError`, `resetKey` and `sweep.change`. The SDK handles pending state and prevents a second press. Its page turn runs only after the SMS login API returns credentials or Token mode's usage request succeeds. Rejected or cancelled login stays in the dialog. Token mode reuses the verified usage response for the dashboard’s first render. Account synchronization preserves an in-flight refresh for the same account.

## Motion preferences

Settings → Appearance stores the site switch as `unicom.appearance.reduceMotion`. The switch and the operating system can each disable motion. The effective preference is reflected in `data-reduced-motion` on the document root so that portalled controls follow it too. The app stops the background renderers and removes transitions and CSS animations. Live measurements, progress values and keyboard controls continue to work.

The glass components keep JavaScript media queries for their springs, page turns, controls and number reels. A scoped Vite transform supplies the effective motion preference to those reads in development and production. The browser’s `matchMedia`, other queries and the checked-in upstream sources are unchanged. Run `pnpm test` when updating the kit to verify this integration.

## Rolling numbers

`RollingNumber` passes numeric values and formatting options to the kit’s `GlassCounter`. Values follow the direction of change. Clocks advance through 59 to 00. The kit owns the roll, stagger and settling time. `NumberMotion` switches to the same formatted value as plain text for screenshot capture, hidden pages and reduced motion, including a preference change during a roll.

The dashboard converts the original MB or minute amounts before display. In voice details, the first counter switches between total minutes and whole hours. A second, initially hidden counter holds the remaining minutes. Keeping both mounted lets durations under an hour animate too. Short landscape screens reserve a column per measure, even for large MB values. Counters stay with the same account, allowance and member across refreshes.

The SMS resend countdown follows the remaining seconds. The speed page rolls latency, elapsed time, peak speed and thread counts. The thread input shows typed characters immediately and uses a single counter when the slider or a preset changes. Live speed and downloaded bytes update every 100 ms, faster than one 130 ms digit step. Those values and the selected chart reading display each sample directly.

## Upgrade checks

Run `pnpm check`, then test these flows in a browser with synthetic data.

- Click and drag between pages. Check the arrow keys, Home and End, panel state and a quick switch followed by opening a dialog.
- Open the privacy dialog from sign-in. Check Escape, return focus, retry after a failed sign-in and one initial usage request per successful Token login.
- Check every usage popover, long package names, shared details and screenshot exports with a card behind the bar.
- Toggle minutes and hours repeatedly with 17, 60 and 733 minutes. Switch GB and MB on a short screen. Refresh while shared details are open and capture an image before the numbers stop rolling.
- Search by node or group, select with Enter, adjust threads and verify both the slider and switches with WebGL disabled.
- Repeat on a short landscape screen, in dark mode and with both site and system reduced motion.

## React Bits interactions

[Cursor Grid](https://reactbits.dev/animations/cursor-grid) inspired the local pointer glow and tap wave. The overlay draws just the nearby 11 × 11 cells on a 2D canvas, follows the existing grid spacing and stops after fading. It is skipped by glass snapshots and paused while a modal is open.

The speed chart adapts [Activity Ribbon](https://reactbits.dev/micro/activity-ribbon) to the existing SVG trace. It tracks the selected sample as new measurements arrive. Users can touch, drag, hover or use arrow keys, Home, End and Page Up/Down. Escape clears the selection. The [React Bits license](../public/licenses/react-bits.txt) ships with the site.

## Legacy renderer removal record

The supplied React library and its `RangeSlider` and `Switch` components replaced the app's original WebGL implementation. The five original files are available in [commit b6bb044](https://github.com/AliYa-chen/unicom/tree/b6bb04480d21edfc169fd71b0786137e069733f5/src). Their SHA-256 hashes match the values below.

| Removed legacy file | Original SHA-256 |
| --- | --- |
| `src/vendor/liquid-glass/liquid-glass.js` | `2405ee20ad8c89150d7053fed6b63fe63dc1b23c2f2b95af7b784a8a7b12737f` |
| `src/vendor/liquid-glass/loadLiquidGlass.js` | `ff0778e098576faa01b95702d961288745db92c450d2ee939f0e4d1b04dfa3f1` |
| `src/components/speed/LiquidGlassThreadSlider` (legacy) | `36eb1f3fd6502704d3bf8d6bef2ead2aacfe1572d8ed1dab99ac2f7ff1f91530` |
| `src/components/app/LiquidGlassToggle` (legacy) | `8438bf12b9ed11e084917692c464fdf2466ab158d7a410ee585d94b353c676bc` |
| `src/utils/liquidGlassWallpaper.js` | `b3f135f9542be82616002cc53f54fb055a13a53cb91a60c500e8145bd1279f4b` |
