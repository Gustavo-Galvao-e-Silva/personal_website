---
title: Boring is a feature
description: Why the systems I trust most are the ones nobody talks about.
date: 2026-11-12
tags: [systems]
---

The best infrastructure I've worked on had one thing in common: nobody mentioned it in standup. It did its job, it failed in predictable ways, and when it failed it said exactly why.

This is a sample post. Replace it with your own writing. Markdown files in `src/content/writing/` become pages automatically.

## Predictability beats cleverness

A clever system is one you have to keep in your head. A boring system is one you can safely forget about, and forgetting about it is the whole point. When I review a design, I ask one question first: *what happens at 3 a.m. when this breaks?*

> If the answer needs a diagram, the design probably needs another pass.

## A small example

Retries are where clever goes to die. Here's the boring version:

```python
def call_with_retry(fn, attempts=3, base=0.2):
    for i in range(attempts):
        try:
            return fn()
        except TransientError:
            if i == attempts - 1:
                raise
            sleep(base * 2**i + random.uniform(0, base))
```

Bounded attempts, exponential backoff, jitter. It has nothing interesting in it, and that's why it works.

---

None of this is new. That's rather the point.
