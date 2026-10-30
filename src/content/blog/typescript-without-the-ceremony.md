---
title: TypeScript without the ceremony
description: The small set of TypeScript habits I actually keep, and the ones I dropped.
published: 2026-10-20
tags:
  - Programming
  - Web
---

## What I kept

I used to turn every option on and then fight the compiler. These days I want types where a value crosses a boundary: a function argument, an API response, a content collection field. Inside a function I let inference do the work.

`strict` stays on. I would rather see the error at the call site than invent a cast to hide it.

## What I dropped

Utility-type puzzles, branded primitives for everything, and generics that exist so a helper can feel clever. If I cannot explain the type to myself a week later, it is too much for this codebase.

A plain interface and a function that returns it has covered most of the blog so far.
