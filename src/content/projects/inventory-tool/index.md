---
title: "Inventory Editor Tool"
category: professional
company: "Sample Studio"
description: "An in-engine inventory editor that let designers add and balance items without touching code."
pills:
  - { label: "C++", type: language }
  - { label: "Unreal Engine", type: engine }
  - { label: "Editor Tools", type: tool }
thumbnail: "./thumbnail.svg"
date: 2024-03-01
order: 2
---

## Overview

This is placeholder content — replace it with a real write-up of what you built, the problem it solved, and any interesting technical decisions.

Designers needed a faster way to author and balance inventory items without filing engineering tickets for every tweak. I built an in-editor tool that exposed item data through a custom panel, with validation to prevent bad data from being checked in.

## A code snippet

```cpp
void UInventoryEditorWidget::ValidateItem(const FItemData& Item)
{
    if (Item.MaxStackSize <= 0)
    {
        UE_LOG(LogInventoryTool, Warning, TEXT("Item %s has invalid stack size"), *Item.Id);
    }
}
```

## Result

Replace this section with the actual outcome — time saved, bugs prevented, designer feedback, etc.
