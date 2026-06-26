---
title: "Procedural Roguelike"
category: personal
description: "A solo side project exploring procedural dungeon generation and turn-based combat."
pills:
  - { label: "C#", type: language }
  - { label: "Godot", type: engine }
thumbnail: "./thumbnail.svg"
date: 2025-01-15
order: 1
---

## Overview

This is placeholder content — replace it with a real write-up.

A personal project to learn procedural generation. Dungeons are built from hand-authored rooms stitched together with a graph-based layout algorithm, then populated with enemies based on a difficulty budget.

## A code snippet

```csharp
public Room PickNextRoom(Graph layout, int difficultyBudget)
{
    var candidates = layout.GetUnplacedRooms()
        .Where(r => r.Cost <= difficultyBudget);

    return candidates.OrderBy(_ => Random.Shared.Next()).FirstOrDefault();
}
```

## Result

Replace this section with what you learned, screenshots/gifs of gameplay, or a link to a downloadable build.
