---
title: Static where it counts
description: Why this site is a build step, and which parts I still refuse to make dynamic.
published: 2026-03-21
tags:
  - Astro
  - Programming
---

## The page is a file

A post is a markdown file. A tag page is every file that names that tag. Both exist before anyone asks for them. There is no request that has to assemble the article.

That makes the failure mode obvious. If the build passes, the page is there. If a tag is misspelled, the archive is simply missing that post, and I can see it in the list.

## What stays out

Comments, search that needs a server, and anything that would require a login. I would rather link out, or skip the feature, than run a process so a static page can pretend to be an app.

The RSS feed and the schema files are generated in the same build. They are pages too. They just are not HTML.
