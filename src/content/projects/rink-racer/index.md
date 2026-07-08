---
title: "Rink Racer"
category: professional
company: "MLSE"
description: "A projection-based racing game played on the ice during Toronto Maple Leafs game intermissions, presented by Scotiabank, Scene+, and Jackpot City."
pills:
  - { label: "Unity", type: engine }
  - { label: "C#", type: language }
  - { label: "TypeScript", type: language }
  - { label: "React", type: tool }
  - { label: "In-Arena / Tailgate / Web", type: platform }
thumbnail: "./thumbnail.jpg"
videoId: "MlgX8ueP8U4"
extraVideoIds:
  - "1ysQv02x5YY"
  - "NLm930xYsZg"
date: 2024-06-01
order: 6
---

**Role:** Unity Developer and UI Technical Artist

## Overview

Rink Racer is a large-scale, projection-based racing game played live during Toronto Maple Leafs intermissions, presented by Scotiabank, Scene+, and Jackpot City. It turns the rink itself into a racetrack using projection, letting fans race each other in real time from anywhere in the arena. It runs as a fast 2-3 minute multiplayer session, designed to boost in-arena energy and sponsor visibility.

![Rink Racer in action](./overview.jpg)

## My Role

- Implemented the Unity visuals for rink projection, jumbotron, and web controller
- Worked with designers to translate the gameplay concept into high-energy UI/UX flows that worked on both stadium displays and mobile controllers
- Built the synchronized visual system keeping projection, jumbotron, and player inputs aligned
- Built the gameplay logic, including racer movement, pacing, and sponsor-driven visual elements
- Optimized animations, shaders, and rendering for stadium-scale projection hardware
- Worked with backend engineers to keep player inputs and game state in sync in real time

![Role detail](./role-1.png)
![Role detail](./role-2.png)

## Design & UX

Rink Racer had to read clearly for tens of thousands of fans, both in the arena and at tailgate events outside.

- Large-format UI and clear visual indicators built for rink-sized projection and long viewing distances
- Dynamic camera movement and racer animation to sell speed and momentum
- Sponsor assets integrated into the experience without interrupting gameplay
- A web controller that let fans join a race instantly with simple, intuitive input
- Projection and jumbotron kept in sync to deliver one unified visual narrative across the arena

![Design detail](./design-1.png)
![Design detail](./design-2.png)
![Design detail](./design-3.jpg)
![Design detail](./design-4.jpg)
![Design detail](./design-5.png)

## Challenges & Solutions

- Delivering smooth, readable visuals on a massive projection surface with unusual lighting and color constraints — solved with optimized shaders, texture atlasing, and render batching to hold stable framerates
- Keeping projection, jumbotron, and controllers synchronized during fast-paced gameplay — solved with a centralized, event-driven sync system
- Balancing performance and visual fidelity on stadium-grade hardware under tight timing constraints — solved through live arena testing to tune color, brightness, and motion readability
- Maintaining UI clarity from the upper bowl — solved by working closely with designers on hierarchy, scale, and spacing

## Outcome

Rink Racer became a standout in-arena experience during Maple Leafs games. It successfully synchronized jumbotron, projection, and web controller experiences, drove strong fan engagement with thousands of players per game night, and elevated partner branding through animated sponsor integrations — adding to MLSE's portfolio of large-scale interactive fan activations.
