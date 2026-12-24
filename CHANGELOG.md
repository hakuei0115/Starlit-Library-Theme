# Changelog

All notable changes to this theme are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

Versions follow [Semantic Versioning](https://semver.org/). Before 1.0, a minor release (`0.x.0`) adds features or may require changes to your settings or content, and a patch release (`0.x.y`) only fixes bugs.

## [Unreleased]

## [0.8.3] - 2026-12-24

### Fixed

- Raised the indirect dependency `css-select` (used at build time by Astro through SVGO) to 7.0.0. It brings in `domutils` 4.1.2, which fixes six security advisories: [GHSA-42h4-gpjh-8xhf](https://github.com/advisories/GHSA-42h4-gpjh-8xhf), [GHSA-qx47-vpjg-465w](https://github.com/advisories/GHSA-qx47-vpjg-465w), [GHSA-f3vc-4w2g-4762](https://github.com/advisories/GHSA-f3vc-4w2g-4762), [GHSA-5pwf-qwq7-cwxj](https://github.com/advisories/GHSA-5pwf-qwq7-cwxj), [GHSA-pvqx-4ghw-x6gp](https://github.com/advisories/GHSA-pvqx-4ghw-x6gp) and [GHSA-67qx-9g9r-35qr](https://github.com/advisories/GHSA-67qx-9g9r-35qr). It is pinned with an `overrides` entry in `package.json` until SVGO accepts the new version itself.

### Changed

- Updated `astro` to 7.5.1, `@astrojs/markdown-remark` to 7.4.0, `@astrojs/mdx` to 8.2.0, `@astrojs/sitemap` to 3.7.8 and `@types/node` to 22.20.8.

### Upgrading

- Run `npm install` after updating. If `package.json` or `package-lock.json` conflicts, keep your own dependencies and add the `css-select` line under `overrides`, next to the `css-what` one.

## [0.8.2] - 2026-12-16

### Fixed

- Raised the indirect dependency `css-what` (used at build time by Astro through SVGO) to 8.1.0, which fixes three moderate security advisories: [GHSA-4x64-245j-54h4](https://github.com/advisories/GHSA-4x64-245j-54h4), [GHSA-2xp8-p559-r942](https://github.com/advisories/GHSA-2xp8-p559-r942) and [GHSA-9j36-46c5-8qff](https://github.com/advisories/GHSA-9j36-46c5-8qff). It is pinned with an `overrides` entry in `package.json` until SVGO accepts the new version itself.

### Changed

- Updated `astro` to 7.4.14, `@astrojs/sitemap` to 3.7.7 and `@types/node` to 22.20.7.

### Upgrading

- Run `npm install` after updating. If `package.json` or `package-lock.json` conflicts, keep your own dependencies and add the `css-what` line under `overrides`.

## [0.8.1] - 2026-12-03

### Fixed

- The "nothing found" picture in the search box now uses `art.mascotEmpty`, like the other empty states, instead of always showing the main portrait.

## [0.8.0] - 2026-12-03

### Added

- With `mascot.cornerCrop` on, the reading companion beside and after each article looks like the home corner card: the upper-body portrait stands on the bottom edge of the card with the quote in a speech bubble. In the narrow sidebar the bubble sits above the portrait; at the end of the article the portrait is on the left. With it off, the compact card with a small portrait is unchanged.
- Leave `mascot.signature` empty to hide the signature line under the corner card message.

### Changed

- The favicon is now a gold four-pointed star on indigo instead of the Astro logo. It comes as `favicon.svg`, a multi-size `favicon.ico` and an `apple-touch-icon.png`, and the layout links the touch icon. Replace the files in `public/` to use your own.
- With `mascot.cornerCrop` on, the portrait in the home corner card is larger and stands on the bottom edge of the card, clipped by it, as in the design mockup. The fade at its lower edge from 0.7.0 is gone in the corner card.

### Upgrading

- Nothing is required. If you use your own favicon, keep your files in `public/` when you merge, and keep your own touch icon link if you changed the icon links in `BaseLayout.astro`. If you edited `MascotCorner.astro`, `ArticleCompanion.astro` or `BaseLayout.astro`, expect small conflicts there.

## [0.7.0] - 2026-12-03

### Added

- The mascot portrait can show only the upper body. Set `mascot.cornerCrop: true` in `site.config.ts` and the home page corner card frames the head and shoulders, zoomed in, with the lower edge fading out instead of ending in a straight line. It works best with artwork that has a transparent background, which also removes the need for a separate dark-theme image. Off by default, so nothing changes until you turn it on.
- Separate artwork for the 404 page and for empty states such as a list with no articles. Set `art.mascotNotFound` and `art.mascotEmpty` in `site.config.ts`; when they are left out, both use `art.mascot` as before.

### Upgrading

- Nothing is required. If you edited `MascotPortrait.astro`, `MascotCorner.astro`, `ArticleList.astro` or `404.astro`, expect small conflicts there. The cropped frame is only used when the portrait has no speech message under it.

## [0.6.1] - 2026-12-02

### Fixed

- Search no longer lists articles that only match a stray letter. A made-up word such as `zzqxkj` used to return an article because it contained an `x`; now the search says nothing was found. Searches that find real words, including Chinese and typos of longer words, give the same results as before.

## [0.6.0] - 2026-12-02

### Added

- Callout boxes. Start a quote with `[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]` or `[!CAUTION]` and it becomes a box with an icon and a title, in light and dark mode. This is the syntax GitHub uses, so the file still reads as a quote elsewhere. Text after the marker on the same line replaces the default title. Quotes without a marker look as before.
- The table of contents marks the section you are reading. On desktop the current item is highlighted and the list scrolls to keep it in view; on mobile it is highlighted when you open the list.

### Upgrading

- The table of contents needs nothing. Callouts need a small change in `astro.config.mjs`: add `import { t } from './src/i18n/ui.ts';` and `import rehypeCallouts from './integrations/rehype-callouts.mjs';`, then put `[rehypeCallouts, { labels: t.callout }]` first in `rehypePlugins`. If you edited `TableOfContents.astro`, expect a conflict there. The default titles are in `src/i18n/ui.ts` and the colours are the `--callout-*` tokens in `src/styles/tokens.css`.

## [0.5.0] - 2026-12-02

### Added

- The author is shown in each article's byline, with a small portrait when you set one. After the article there is an author card with a short bio and links, which only appears when you set a bio. Set `author` in `site.config.ts` to an object such as `{ name, avatar, bio, links }`; a plain name still works, so you do not have to change anything.
- Search results open the article at the section with the most matches. The result shows that section's title and passage; when the matches are mostly in the introduction, the article opens from the top.

### Fixed

- The header search button's name includes the shortcut it shows (Ctrl K or ⌘ K), so voice control users who say the visible text can reach it.

### Upgrading

- Nothing is required. If you edited `ArticleHeader.astro`, `ArticleFooter.astro` or `SearchDialog.astro`, expect small conflicts there.

## [0.4.1] - 2026-12-02

### Fixed

- The search field is announced as "Search keywords" by screen readers. The clear button had become part of its name.
- Screen readers no longer announce an empty list when a search has no results.

### Changed

- The build leaves out the ready-made search interface that Pagefind writes next to the index. The theme never loaded it, and the output is about 0.5 MB smaller.

## [0.4.0] - 2026-12-02

### Added

- Article search. A button in the header (or Ctrl / ⌘ + K) opens a search box that finds articles by title and text, including Chinese. Results show the category and the matching passage, and the arrow keys, Enter and Esc work as expected. The index is built by [Pagefind](https://pagefind.app) at the end of `npm run build`, so it works on any host that runs the normal build command. It is not available in `npm run dev`: use `npm run build` and `npm run preview`. Set `search.enabled` to `false` in `site.config.ts` to remove it.

### Upgrading

- Run `npm install` after merging: Pagefind is a new dependency.
- Add the new `search` setting to your `src/site.config.ts`, or the site will not build.
- `astro.config.mjs` now lists the new `integrations/pagefind.mjs` integration. If you edited the `integrations` line, keep both changes.
- If you edited `SiteHeader.astro`, `ArticleHeader.astro` or `BlogPostLayout.astro`, expect small conflicts there.

## [0.3.0] - 2026-12-01

### Added

- Dark theme. It follows the system setting, and a System / Light / Dark switch in the header (a button beside the menu button on narrow screens) lets readers choose; the choice is remembered. Set `appearance.darkMode` to `false` to keep the site light. Printing always uses the light colors.
- A dark version of the mascot placeholder, set with `art.mascotDark`. If you replaced `art.mascot` with your own artwork, set `mascotDark` to your dark version or to `undefined`.

## [0.2.4] - 2026-12-01

### Fixed

- Long Latest Notes titles on narrow screens show up to four lines instead of being cut off after two.
- Printed articles wrap long code lines instead of cutting them off, keep the code background, and leave out the copy button.
- The speech bubble under the mascot wraps Chinese between words and no longer leaves a few characters alone on its last line.
- Latest Notes no longer shows a stray separator dot when the date wraps to a new line.

## [0.2.3] - 2026-12-01

### Fixed

- Chinese post titles on the home page, article lists and article pages wrap between words instead of in the middle of them. The word boundaries are found at build time, so some technical terms may still be split.

## [0.2.2] - 2026-11-30

### Fixed

- The mobile menu has its own close button. The old one was covered by the menu and could not be reached with VoiceOver.
- The decorative star before article headings is no longer read by screen readers.

### Changed

- The article body and sidebar moved from `BlogPostLayout.astro` into `ArticleBody.astro` and `ArticleSidebar.astro`. Pages look the same. If you edited their styles or the sidebar script, apply your changes in the new files when upgrading.

## [0.2.1] - 2026-11-29

### Fixed

- Text contrast below WCAG AA in the mobile menu (current and hovered items) and in the header when dark content scrolls beneath it.
- Article tag lists not announced with their name, and two decorative symbols read by screen readers.

## [0.2.0] - 2026-11-29

`v0.1.0` was an early snapshot of the layouts. This release turns it into a configurable, publicly reusable theme.

### Upgrading from 0.1.0

Start from a fresh copy and move your content over, as described in [UPGRADING.md](UPGRADING.md#from-010).

- **Node.js 22.23.4 or later** is required (previously 22.16.0). See `.nvmrc`.
- **Install dependencies again** with `npm install`.
- **Site settings moved to `src/site.config.ts`.** Name, navigation, footer, links, home page copy, mascot text and artwork are set there instead of inside components.
- **Set your production URL** with the `SITE_URL` environment variable, or `site` in `astro.config.mjs`. The sitemap is only generated when it is set.
- **Artwork is now neutral placeholders** in `src/assets/brand/`. Replace those files, or point the settings at your own images.
- **The About page is written in Markdown** at `src/content/pages/about.md`.
- **Category covers are mapped by category name** in `covers.byCategory`. The sample categories include `Software Engineering` and `Dev Notes`; unlisted categories use the default cover.
- **Check the language and time zone** settings, `lang` (default `zh-TW`) and `timeZone` (default `Asia/Taipei`).
- **If you edited components**, redo those edits by hand: several were renamed, moved or replaced, including `Layout.astro`, `Welcome.astro`, `HeroBanner.astro` and the article list page.

### Added

- Site configuration file, `src/site.config.ts`.
- Traditional Chinese and English interface text, selected by `lang`, with per-label overrides through `ui`.
- Tag pages at `/tags/` and `/tags/<tag>/`.
- Category pages at `/articles/category/<name>/`, and pagination for article lists (10 posts per page by default).
- MDX posts.
- Math formulas rendered at build time with KaTeX.
- Copy button on code blocks.
- Sitemap and `robots.txt`.
- Article structured data and a JPG social sharing image.
- Mobile swipe carousel for featured posts.
- Starry sky backdrop, which can be turned off with `appearance.starrySky`.
- Wider layout for screens 2200px and up, with the home banner and its text side by side.
- Optional mascot with a switch to remove it.
- Time zone setting for displayed dates.
- A build warning when no site URL is set.
- English and Traditional Chinese READMEs with screenshots and a live demo link.
- Upgrade guide in English and Traditional Chinese.
- MIT license, contributing guide, issue and pull request templates.
- CI that type checks and builds the site, and Dependabot updates.

### Changed

- Redesigned home page with a full-width banner, separate featured and latest posts, and responsive images.
- Featured posts show three equal columns from 1280px, and one lead card with two compact cards from 768px to 1279px.
- Category filtering uses its own URLs instead of buttons on the article list. Old `?category=` links are redirected.
- The theme is named Starlit Library Theme, with neutral default names and sample text.
- Redrawn placeholder artwork to match the starry sky.
- Markdown is processed with the unified (remark and rehype) pipeline, and code blocks use a high-contrast syntax theme.
- Updated Astro to 7.4.13.

### Fixed

- Bold and italic text next to Chinese, Japanese and Korean punctuation.
- Mobile menu clipped to the height of the header.
- Wide tables squeezed on narrow screens.
- Article sidebar position and behavior when it does not fit the window.
- Accessibility problems with contrast, reduced motion, keyboard focus and scrolling, enlarged text, touch target size, landmarks, headings and link names.
- Tag links in the article footer.
- Dates changing with the build machine's time zone.
- Site title repeated in the home page `<title>`.
- A lone character on the last line of article titles.
- Inaccuracies in the sample posts.

[0.8.3]: https://github.com/hakuei0115/Starlit-Library-Theme/compare/v0.8.2...v0.8.3
[0.8.2]: https://github.com/hakuei0115/Starlit-Library-Theme/compare/v0.8.1...v0.8.2
[0.8.1]: https://github.com/hakuei0115/Starlit-Library-Theme/compare/v0.8.0...v0.8.1
[0.8.0]: https://github.com/hakuei0115/Starlit-Library-Theme/compare/v0.7.0...v0.8.0
[0.7.0]: https://github.com/hakuei0115/Starlit-Library-Theme/compare/v0.6.1...v0.7.0
[0.6.1]: https://github.com/hakuei0115/Starlit-Library-Theme/compare/v0.6.0...v0.6.1
[0.6.0]: https://github.com/hakuei0115/Starlit-Library-Theme/compare/v0.5.0...v0.6.0
[0.5.0]: https://github.com/hakuei0115/Starlit-Library-Theme/compare/v0.4.1...v0.5.0
[0.4.1]: https://github.com/hakuei0115/Starlit-Library-Theme/compare/v0.4.0...v0.4.1
[0.4.0]: https://github.com/hakuei0115/Starlit-Library-Theme/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/hakuei0115/Starlit-Library-Theme/compare/v0.2.4...v0.3.0
[0.2.4]: https://github.com/hakuei0115/Starlit-Library-Theme/compare/v0.2.3...v0.2.4
[0.2.3]: https://github.com/hakuei0115/Starlit-Library-Theme/compare/v0.2.2...v0.2.3
[0.2.2]: https://github.com/hakuei0115/Starlit-Library-Theme/compare/v0.2.1...v0.2.2
[0.2.1]: https://github.com/hakuei0115/Starlit-Library-Theme/compare/v0.2.0...v0.2.1
[0.2.0]: https://github.com/hakuei0115/Starlit-Library-Theme/compare/v0.1.0...v0.2.0
