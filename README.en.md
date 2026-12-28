# Akira-Astro

[繁體中文](./README.md) | English

A static Astro blog theme plugin ported from the Chinese Ghost theme [Akira](https://github.com/zoomyale/akira) (based on [Attila](https://github.com/zutrinken/attila)).

Packaged as an Astro Integration: install it directly from GitHub to inject routes, stylesheets, CJK typography rules ([heti](https://github.com/sivan/heti) + modern [typo.css](https://github.com/sofish/typo.css)), icon fonts, and client scripts automatically—without copying template files into your project or overwriting your existing pages and `src/consts.ts`.

**Live Demo**: [XiangS' Limen](https://xiang-fur.cv)

## Screenshots

| Desktop (Light) | Desktop (Dark) |
| --- | --- |
| ![Desktop Light](.github/screenshots/desktop-light.png) | ![Desktop Dark](.github/screenshots/desktop-dark.png) |

| Mobile (Light) | Mobile (Dark) |
| --- | --- |
| ![Mobile Light](.github/screenshots/mobile-light.png) | ![Mobile Dark](.github/screenshots/mobile-dark.png) |

## Features

* Install and update directly from GitHub as a package without cluttering your project tree
* Combines [heti](https://github.com/sivan/heti) (CJK/Latin spacing and punctuation compression) with modern [typo.css](https://github.com/sofish/typo.css) rules ([src/styles/cjk.scss](src/styles/cjk.scss)), scoped to `.post-content`, skipping code blocks and forms, and falling back to native CSS `text-autospace` when JS is disabled
* Built-in upstream typography tracking: [`.github/dependabot.yml`](.github/dependabot.yml) checks `heti` weekly on npm, and `npm run check:typography` / [`.github/workflows/check-typography.yml`](.github/workflows/check-typography.yml) tracks both `typo.css` and `heti` commits weekly; run `npm run build:typography` to recompile `assets/css/cjk.css`
* Three-state theme switcher: Light / Dark / System (with the original sun/moon icon transition)
* Mobile top drawer menu, reading progress bar, and parallax cover scrolling
* Client-side search modal (`Ctrl/Cmd + K`, backed by build-time `/search.json`)
* Code block line numbers and automatic dual-theme Shiki syntax highlighting (light/dark)
* Header social icons (with `<link rel="me">` tags for Mastodon/IndieWeb verification), native share button, and optional Disqus / Gitalk comments
* Override individual pages by placing them in `src/pages/`, or swap individual components via the `components` option

## Requirements

* **Astro**: `>= 5.0.0` (tested on `7.5.3`). Relies on the Content Layer API (`src/content.config.ts`, `astro/loaders`, `astro/zod`) and `injectRoute(URL)`; Astro 4.x and earlier are not supported.
* **Node.js**: `>= 20.19.0` (`22+` recommended)
* **Optional integrations**: install `@astrojs/mdx` and `@astrojs/sitemap` separately if you need `.mdx` or a sitemap (`@astrojs/rss` is already bundled).

## Installation

This theme is distributed directly via GitHub (no npm registry required).

### 1. Install from GitHub

In the root of your existing Astro project:

```bash
# npm (latest on main)
npm install github:xiang-fur/akira-Astro

# Pin a specific tag or commit (recommended for production)
npm install github:xiang-fur/akira-Astro#v1.0.0
```

With other package managers:

```bash
# pnpm
pnpm add github:xiang-fur/akira-Astro

# yarn
yarn add github:xiang-fur/akira-Astro
```

> **npm 12+ note**: npm 12 defaults `allow-git` to `none` and rejects `github:` dependencies with `EALLOWGIT`. Add this line to `.npmrc` in your project root:
>
> ```ini
> allow-git=root
> ```
>
> Or pass `--allow-git=root` on install (e.g. `npm install github:xiang-fur/akira-Astro#v1.0.0 --allow-git=root`). Putting it in `.npmrc` also keeps `npm ci` working in GitHub Actions and Cloudflare Pages.

> To upgrade later, re-run `npm install github:xiang-fur/akira-Astro` (or bump the tag/commit ref).

### 2. Enable the integration in `astro.config.mjs`

```js
import { defineConfig } from 'astro/config';
import akira from 'akira-astro';

export default defineConfig({
  site: 'https://your-domain.com',
  output: 'static',
  integrations: [
    akira({
      // All options are optional; omitted fields fall back to src/consts.ts or theme defaults
    }),
  ],
});
```

> If `markdown.shikiConfig.themes` is not configured in your project, the integration automatically sets `github-light` / `github-dark` with `wrap: false`.

### 3. Wire up content collections (`src/content.config.ts`)

Create or update `src/content.config.ts` in your project root:

```ts
export { collections } from 'akira-astro/content';
```

If you already have other collections, merge `akiraBlogCollection` instead of replacing the file:

```ts
import { akiraBlogCollection } from 'akira-astro/content';

export const collections = {
  // Keep your existing collections here
  blog: akiraBlogCollection,
};
```

> Posts live in `src/content/blog/` by default. To use another directory, call `createAkiraBlogCollection({ base: './src/posts' })`.

### 4. File conflicts with starter templates

The plugin **does not write or overwrite** any files in your project. Before injecting a route, it checks whether a matching file already exists under `src/pages/`—if so, the local file wins and the built-in route is skipped.

If you started from an Astro template (`minimal` or `--template blog`), remove any sample pages you do not want overriding the theme:

| Local file | Route affected | Recommended action |
| --- | --- | --- |
| `src/pages/index.astro` | `/` (home) | Remove to use the theme homepage |
| `src/pages/blog/index.astro`, `src/pages/blog/[...slug].astro` | `/blog`, `/blog/[...slug]` | Remove to use the theme blog pages |
| `src/pages/rss.xml.js` (blog template default) | `/rss.xml` | Remove to use the built-in RSS 2.0 feed |
| `src/pages/about.astro` | `/about` | Keep and customize with your own bio (example below) |

## Configuration

Values are resolved in the following order (highest priority first):

1. Options passed directly to `akira({ ... })` in `astro.config.mjs`
2. Your existing `src/consts.ts` (`.js` / `.mjs` also supported; compatible with Astro's default `SITE_TITLE`, `SITE_DESCRIPTION`, and a `SITE` object)
3. Built-in theme defaults

You can keep your existing `src/consts.ts` as-is, or configure everything in `astro.config.mjs`:

```js
akira({
  title: 'My Blog',
  description: 'A short tagline',
  author: 'your-name',
  lang: 'zh-Hant',
  colorScheme: 'System',     // 'System' | 'Light' | 'Dark'
  accentColor: '#e05431',    // Light accent (zoomyale.com uses #15171A)
  darkAccentColor: '#ff6633',
  postsPerPage: 8,
  postShare: 'Native',       // 'Native' | 'Default' | 'Disabled'
  socials: [
    { label: 'GitHub', href: 'https://github.com/your-name', slug: 'github' },
  ],
})
```

### Supported social `slug` values

Every URL listed in `socials` also emits `<link rel="me" href="...">` in `<head>` for Mastodon and IndieWeb verification:

`github`, `x` (alias `twitter`), `telegram`, `instagram`, `threads`, `mastodon`, `bluesky`, `tiktok`, `youtube`, `globe`, `mail`, `facebook`, `linkedin`, `stackoverflow`, `tumblr`, `dribbble`, `behance`, `slack`, `steam`, `reddit`, `gitlab`, `podcast`, `wechat`, `weibo`, `douban`, `xiaohongshu` (or `xhs` / `rednote`).

### Comments

When `comments` is configured, post pages display a "show comments" button that lazy-loads the comment script on click:

* **Disqus**: `comments: { disqusShortname: 'your-shortname' }`
* **Gitalk**: `comments: { gitalk: { clientID, clientSecret, repo, owner, admin, language } }`

If both are configured, Disqus takes precedence.

## Custom Pages & Component Overrides

### Custom page (example: `/about`)

Create `src/pages/about.astro` and the integration will skip its built-in `/about` route while letting you reuse the theme layout:

```astro
---
import BaseLayout from 'akira-astro/layouts/BaseLayout.astro';
import { SITE } from 'akira-astro/consts';
---

<BaseLayout title="About" description={`About ${SITE.title}`} bodyClass="page-template">
  <header class="post-header">
    <div class="inner">
      <h1 class="post-title">About</h1>
    </div>
  </header>
  <main class="content" role="main">
    <article class="post">
      <div class="inner">
        <section class="post-content">
          <p>Write your bio here.</p>
        </section>
      </div>
    </article>
  </main>
</BaseLayout>
```

### Component overrides

Override `BaseHead`, `Header`, `Footer`, `PostCard`, `Pagination`, or `SearchModal` via `components`:

```js
akira({
  components: {
    Footer: './src/components/MyFooter.astro',
  },
})
```

### Disable specific built-in routes

```js
akira({
  routes: {
    rss: false,      // disable built-in /rss.xml
    search: false,   // disable built-in /search.json
  },
})
```

Available keys: `home`, `notFound`, `about`, `archive`, `blog`, `blogPost`, `page`, `tags`, `tag`, `rss`, `search`.

## Post Frontmatter

Place posts under `src/content/blog/` (`.md` / `.mdx`):

```markdown
---
title: Post Title
pubDate: 2026-12-25
updatedDate: 2026-12-26 # optional
description: Summary (optional)
# heroImage: ../../assets/cover.jpg # optional; enables parallax cover header
tags:
  - essay
featured: false # optional; shows a star indicator on post lists
draft: false    # optional; excluded from build when true
---
```

## Known Caveats / When Things May Break

* **Astro < 5.0 or legacy `src/content/config.ts`**: the Content Layer API and `injectRoute(URL)` require Astro 5+.
* **Missing `src/content.config.ts` or collection not named `blog`**: theme routes query `getCollection('blog')`.
* **Default `src/pages/index.astro` left in place**: the integration yields to local files, so Astro's starter homepage will keep rendering.
* **npm 12+ `EALLOWGIT` error**: add `allow-git=root` to `.npmrc` (npm 12 blocks `github:` dependencies by default).
* **No `git` binary in CI/build environment**: installing from `github:` requires `git` (preinstalled on GitHub Actions and Cloudflare Pages).
* **SSR mode (`output: 'server'`)**: `/rss.xml`, `/search.json`, and static routes assume static prerendering.
* **Non-root `base` path (e.g. `/blog`)**: internal links, `/_akira/*` assets, and `/search.json` assume the site is served at `/`.
* **Missing `site` option**: sitemap generation will be skipped and RSS / canonical URLs will fall back to placeholder URLs.
* **Invalid frontmatter**: missing `title`/`pubDate`, unparseable dates, or a missing `heroImage` path will fail the build.
* **Custom `shikiConfig` disabling dual themes or enabling `wrap: true`**: dark-mode highlighting depends on `--shiki-dark`, and line wrapping misaligns `.lines` gutters.
* **Global CSS resets altering root `font-size`**: Akira relies on `html { font-size: 62.5%; }` for `rem` scaling; pairing it with frameworks like Tailwind Preflight will distort sizing and spacing.
* **Strict CSP or disabled JS**: blocking inline scripts/styles affects anti-FOUC theming and accent colors; with JS disabled, reading and native CSS `text-autospace` still work, while menu, theme switcher, progress bar, line numbers, search, lazy comments, and `heti-addon.js` punctuation compression are disabled.

## Credits

Thanks to the authors of the original themes and typography projects:

* [Yale Ling](https://github.com/zoomyale) — Ghost theme [Akira](https://github.com/zoomyale/akira)
* [Peter Amende](https://github.com/zutrinken) — Ghost theme [Attila](https://github.com/zutrinken/attila)
* [Sivan](https://github.com/sivan) — [heti](https://github.com/sivan/heti)
* [Sofish](https://github.com/sofish) — [typo.css](https://github.com/sofish/typo.css)

## License

[MIT License with No-Claude Clause](./LICENSE)
