---
title: For model serving, p99 is the product
description: Notes from putting models behind real traffic, where the tail latency is what users actually feel.
date: 2026-09-03
tags: [ml, performance]
---

Average latency is a number for dashboards. Your users feel the tail. When a model sits on the request path, the slowest one percent of calls decides how the product feels.

This is a sample post. It's here to show how longer writing looks on the site.

## Where the tail comes from

- **Batching windows** that trade throughput for latency without anyone noticing.
- **Cold caches** after a deploy, when every replica warms up at once.
- **Garbage collection pauses** in the glue code around the model, not in the model itself.

## What helped

Measure end to end, from the client, and break the request into spans you can attribute. Most of the wins came from boring places: connection reuse, smaller payloads, and fixing a serializer nobody had looked at in two years.
