---
title: Notes on backpressure
description: A short field guide to saying "not now" in a distributed system.
date: 2025-06-18
tags: [systems, distributed]
---

Every queue is a promise that someone will eventually do the work. Backpressure is how a system admits it can't keep that promise right now, and makes sure the right component hears about it.

This is a sample post from an earlier year, so the Writing page has something to group by year.

## Three honest options

When work arrives faster than you can handle it, you can **buffer** it, **drop** it, or **push back** on the sender. Buffering only delays the decision. Dropping and pushing back are the real choices. The important thing is to make that choice deliberately, before an unbounded buffer makes it for you.
