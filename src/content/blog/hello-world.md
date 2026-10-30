---
title: Hello world
description: A short example post so the blog listing has something to show.
published: 2026-10-06
updated: 2026-10-07
tags:
  - Astro
  - Web
---

## Intro

This is an example post. Add more `.md` files next to this one, or replace it.

The filename becomes the URL. This file is `hello-world.md`, so it is available at `/blog/hello-world`.

## Example heading

This is section one of the post

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque aliquet nisi nec ligula convallis, vel scelerisque nunc tristique. Mauris neque nulla, euismod in nibh ut, malesuada scelerisque arcu. Nulla dolor sem, consequat at porta nec, placerat eu erat. Donec condimentum sollicitudin arcu, sit amet molestie quam pretium eget. Integer tempus magna id quam egestas luctus. Donec massa justo, laoreet eget suscipit non, accumsan eget turpis. Cras interdum ex mi, pharetra egestas tellus vulputate ac. Curabitur vitae consequat nisi. Nunc sed consectetur massa. Vestibulum dignissim dolor massa, sed vestibulum erat suscipit quis. Curabitur non justo nec mauris fermentum imperdiet. Mauris pretium nisi ac est dictum congue. Donec dignissim nisl nunc. Proin aliquam ultrices tristique. [Duck Duck Go](https://duckduckgo.com)

```ts
var fun = function lang(l) {
  dateformat.i18n = require('./lang/' + l);
  return true;
};
```

## Example heading Example heading two

This is section two of the post

External (should get icon + target + rel):

- [DuckDuckGo](https://duckduckgo.com)
- [Protocol-relative](//duckduckgo.com/about)
- [Uppercase](HTTPS://DuckDuckGo.com)
- [Subdomain](https://demo.bojanlukic.dev)
- [Other port](https://example.com:8080/x)

### sub-sub heading

Internal (should stay untouched):

- [Relative](/blog/other-post)
- [Anchor](#section)
- [Query](?page=2)
- [Own domain](https://bojanlukic.dev/blog)
- [www](https://www.bojanlukic.dev/about)
- [Trailing dot](https://bojanlukic.dev./about)

Skipped by the protocol check (untouched):

- [Mail](mailto:me@bojanlukic.dev)
- [Phone](tel:+381601234567)

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque aliquet nisi nec ligula convallis, vel scelerisque nunc tristique. Mauris neque nulla, euismod in nibh ut, malesuada scelerisque arcu. Nulla dolor sem, consequat at porta nec, placerat eu erat. Donec condimentum sollicitudin arcu, sit amet molestie quam pretium eget. Integer tempus magna id quam egestas luctus. Donec massa justo, laoreet eget suscipit non, accumsan eget turpis. Cras interdum ex mi, pharetra egestas tellus vulputate ac. Curabitur vitae consequat nisi. Nunc sed consectetur massa. Vestibulum dignissim dolor massa, sed vestibulum erat suscipit quis. Curabitur non justo nec mauris fermentum imperdiet. Mauris pretium nisi ac est dictum congue. Donec dignissim nisl nunc. Proin aliquam ultrices tristique. [Home](/)
