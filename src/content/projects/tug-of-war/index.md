---
title: "Tug of War"
category: professional
company: "MLSE"
description: "An interactive multiplayer tug-of-war experience played at live Toronto Maple Leafs games, presented by PlayStation, using projection systems during 2-3 minute intermissions."
pills:
  - { label: "Unity", type: engine }
  - { label: "C#", type: language }
  - { label: "TypeScript", type: language }
  - { label: "React", type: tool }
  - { label: "In-Arena / Web", type: platform }
thumbnailGif: "/images/gifs/tug-of-war.gif"
videoId: "8R7veV2QAQ4"
date: 2024-07-01
order: 7
---

**Role:** Unity Developer and UI Technical Artist

## Overview

Tug of War is an arena-wide multiplayer activation played live at Toronto Maple Leafs games, presented by PlayStation. It's built as a quick 2-3 minute intermission session: fans pull against each other through a mobile web controller while the action plays out on the jumbotron and across a full rink projection. The goal was to boost PlayStation's in-arena fan engagement and drive sign-ups.

![Tug of War gameplay](./design-1.png)

## My Role

I worked alongside a UI/UX designer to build out the user flow and visuals across every display the game touches.

- Implemented the UI visuals for the jumbotron, rink projection, and web controller
- Built the core gameplay framework in Unity, wired up to the backend API
- Built the synchronized visual system that keeps jumbotron, projection, and player inputs in lockstep
- Optimized rendering for the projection hardware
- Kept visual transitions consistent with the PlayStation brand throughout

## Design & UX

The look was bold and high-energy, on-brand for PlayStation, and had to read clearly at every scale — from a phone in someone's hand to a 100-foot rink projection.

- A mobile controller with simple, responsive gestures and immediate feedback
- Synchronized animations across projection and jumbotron
- Visual clarity maintained across that full range of display sizes

![Design detail](./design-2.png)
![Design detail](./design-3.jpg)

## Challenges & Solutions

The hardest part was keeping multiple display types and thousands of simultaneous inputs in sync without dropping frames.

- Built the Unity framework around backend API endpoints so all clients shared one source of truth
- Used a lightweight, event-driven UI system instead of polling
- Designed UI components to scale cleanly across very different display sizes
- Iterated through live tests at Scotiabank Arena to validate it under real conditions

## Outcome

The game shipped successfully across all three displays and became one of MLSE's most popular projection-based activations, drawing over 10,000 active participants per night and a strong visibility boost for PlayStation.

![Outcome](./outcome.jpg)
