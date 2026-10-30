---
title: A smaller CSS file
description: Notes on keeping styles local, tokens few, and selectors boring.
published: 2026-09-12
tags:
  - Web
  - Notes
---

## One file of tokens

Color, space, and type live in a single token file. Components only use those names. When a new shade shows up in a mock, it has to earn a token or it does not ship.

That rule has stopped more one-off colors than any linter.

## Scoped by default

Astro scopes component CSS, so I write the class names I would use on a scrap of paper: `.hero`, `.tags`, `.blog-card`. No prefixing scheme, no utility soup for layout that is used once.

Global CSS is for the document: body, headings, links, and the container. If a rule only matters on one page, it stays on that page.
