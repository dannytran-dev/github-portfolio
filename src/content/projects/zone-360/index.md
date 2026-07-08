---
title: "Zone 360"
category: professional
company: "Vitruvian Sport Systems"
description: "An unreleased VR training platform that combines wearable biometric data with real-time match simulations to sharpen soccer players' decision-making."
pills:
  - { label: "Unity", type: engine }
  - { label: "C#", type: language }
  - { label: "PHP", type: language }
  - { label: "MySQL", type: tool }
  - { label: "VR", type: platform }
thumbnail: "./thumbnail.png"
links:
  - { label: "Visit MyCampo", url: "https://www.mycampo.com/" }
date: 2024-01-01
order: 1
---

**Role:** Unity Developer and Backend Engineer
**Status:** Unreleased

## Overview

Zone 360 is an immersive VR training platform built by Vitruvian Sport Systems to sharpen soccer players' strategic awareness, decision-making speed, and spatial understanding through realistic match simulations. It combines wearable fitness data with real-time VR scenarios to analyze both physical and mental performance — built with Unity for VR and a PHP/MySQL backend, visualizing biometric data from Fitbit and HBand in real time. [Official site](https://www.mycampo.com/).

![Zone 360 overview](./overview.png)

## My Role

- Built the PHP/MySQL backend for player profiles, biometric data, and session analytics
- Integrated the HBand and Fitbit APIs for heart rate, activity, and recovery metrics
- Built the Unity data-visualization system for live biometric stats inside VR
- Designed the position-selection gameplay feature that lets players shift perspective on a play
- Created RESTful endpoints for client-backend communication
- Optimized data flow and UI rendering for smooth updates in VR

![Section detail](./section-1.png)

## Design & UX

- Players select a position and shift perspective to view a play from that vantage point
- Real-time overlays show heart rate, activity level, and decision metrics
- Color-coded performance indicators and motion graphics give intuitive feedback
- Coaches get post-session dashboards for player metrics and positional review

![Screenshot](./screenshot-1.jpg)
![Screenshot](./screenshot-2.jpg)
![Screenshot](./screenshot-3.jpg)
![Screenshot](./screenshot-4.jpg)
![Screenshot](./screenshot-5.jpg)
![Screenshot](./screenshot-6.jpg)
![Screenshot](./screenshot-7.jpg)

## Challenges & Solutions

- Integrating real-time biometric data into an active VR session without introducing latency — solved with asynchronous data fetching and caching for continuous updates
- Synchronizing position switching and camera transitions while holding framerate — solved with a position-based camera system built for smooth transitions
- Managing large volumes of wearable data with consistent backend performance — solved with efficient MySQL indexing and RESTful query structures, plus a modular Unity visualization layer that updates without blocking gameplay

## Outcome

Zone 360 successfully combined physical and cognitive metrics into one platform: a working Unity VR and PHP/MySQL backend integration, live performance tracking through wearables, position-based tactical viewing, real-time visual feedback, and a scalable foundation for future VR athletic tools.
