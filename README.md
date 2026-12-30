# bojanlukic.dev

Source of [bojanlukic.dev](https://bojanlukic.dev), my personal site and blog. It is a static site built with [Astro](https://astro.build).

## Getting started

Requires Node 22.12 or newer.

```sh
npm install
npm run dev
```

The site runs at `localhost:4321`. `npm install` also turns on the Git hook that [dates blog posts](#dates).

| Command                | Action                                     |
| :--------------------- | :----------------------------------------- |
| `npm run dev`          | Start the dev server                       |
| `npm run build`        | Build the site to `./dist/`                |
| `npm run preview`      | Serve the build locally                    |
| `npm run astro check`  | Type-check the project                     |
| `npm run format`       | Format `.ts`, `.tsx` and `.astro` files    |
| `npm run format:check` | Check formatting without changing anything |

## Writing a post

Add a Markdown file to `src/content/blog/`. The file name becomes the URL, so `hello-world.md` is served at `/blog/hello-world`.

```md
---
title: Hello world
description: One sentence for listings, search results and the feed.
tags:
  - Astro
  - Web
---

## Intro
```

`title` and `description` are required. `tags` is optional, and each tag gets its own page under `/tag/`. An optional `imageSrc` sets the image in the post's structured data.

### Dates

Leave the dates out. The [pre-commit hook](.githooks/pre-commit) writes them when you commit:

- **New post:** `published` is set to today, unless you set it yourself.
- **Edited post:** `updated` is set to today, unless you change it yourself in the same commit. It is left alone until the day after `published`.

Any change to a post counts as an edit, including typos and tags. To commit without touching the dates, use `git commit --no-verify`.

The hook does not run for edits made on GitHub's website, and renaming a post does not change `updated`.

Until it is committed, a post without `published` shows today's date in the dev server. `npm run build` fails on it.

## Project structure

```text
.githooks/        Git hooks
public/           Files served as they are
src/
├── assets/       Fonts, images, icons and global styles
├── components/   Astro components
├── content/blog/ Blog posts
├── data/         Site title, navigation and social links
├── layouts/      Page layout
├── pages/        Routes, including the generated files below
├── plugins/      Markdown plugins for external links and heading anchors
└── utils/        Tags, structured data and image helpers
```

## Generated files

| Path                                     | Contents                            |
| :--------------------------------------- | :---------------------------------- |
| `/rss.xml`                               | Full-text feed of all posts         |
| `/sitemap-index.xml`                     | Sitemap                             |
| `/robots.txt`                            | Crawler rules                       |
| `/llms.txt`                              | Site overview for language models   |
| `/schemamap.xml`                         | Index of the structured data files  |
| `/schema/post.json`, `/schema/page.json` | Structured data for posts and pages |
