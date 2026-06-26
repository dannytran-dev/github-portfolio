---
title: "HEYMOJI"
category: professional
company: "iVirtual Technologies"
description: "An app that turns two photos into a fully animated 3D avatar — your digital twin — that can be dropped into shareable animated GIFs and videos."
pills:
  - { label: "Unity", type: engine }
  - { label: "C#", type: language }
  - { label: "iOS / Android", type: platform }
  - { label: "TriLib Model Loader", type: tool }
thumbnail: "./thumbnail.jpg"
date: 2024-02-01
order: 2
---

**Role:** Unity Developer

## Overview

HEYMOJI, built by iVirtual, turns two simple photos into a fully animated 3D version of yourself — a digital twin. Users generate a personalized model and drop it into dozens of animated scenes ("tiles") that can be shared as GIFs or videos. [Official site](https://ivirtual.com/discover/technology-and-platforms/#heymoji).

Originally, HEYMOJI relied on server-side rendering to process animations. I helped move that workflow on-device using Unity, which significantly improved speed, reliability, and the overall user experience.

![HEYMOJI in action](./overview.gif)

## My Role

I led the Unity-side implementation, building a scalable system for real-time 3D avatar generation and animation playback.

- **TriLib integration:** implemented the TriLib model-loading package to dynamically import and render user-generated 3D avatars on-device, removing the dependency on server-side rendering
- **In-app GIF generation:** built an in-app pipeline that captured Unity animations frame-by-frame so users could instantly preview and export personalized content
- **Performance:** optimized memory usage and asset streaming for smooth playback and encoding across a range of iOS devices
- **UI/UX:** worked with design and backend teams to build a seamless flow from photo capture through avatar generation, animation selection, and sharing

## Design & UX

Worked closely with designers to make sure the Unity scenes matched HEYMOJI's bright, playful brand identity.

- A vibrant yellow-and-magenta palette across UI elements
- Simple photo-capture overlays ("Head in circle," "Feet go here")
- Instant visual feedback during avatar loading and animation playback

![Design detail](./design-1.png)
![Design detail](./design-2.png)
![Design detail](./design-3.png)
![Design detail](./design-4.png)

## Challenges & Solutions

The biggest challenge was real-time rendering performance while generating GIFs from dynamic scenes, with no backend to fall back on.

- Implemented off-screen rendering and frame-buffer capture workflows optimized for mobile GPUs
- Reduced texture memory footprint using Unity's ASTC compression pipeline
- Batched scene resource loading to cut down on disk I/O

The result was a fully client-side experience — users could generate and share personalized GIFs within seconds, with no backend processing involved.

## Outcome

This Unity-driven architecture gave HEYMOJI instant feedback, offline capability, and a much faster content-generation cycle. The app launched successfully on iOS, with positive reception for its playful design and real-time personalized animation.
