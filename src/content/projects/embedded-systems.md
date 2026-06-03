---
title: "Embedded Systems Applications"
summary: "Six Arduino sensor-kit applications, each driven by a hand-designed state machine, built for McGill's Embedded Systems (ECSE 421) labs."
order: 7
tile_tags: ["Arduino", "C++", "State Machines", "Sensors"]
teaser: "/figures/embedded-systems/hot-tub-controller.png"

category: "System Level Design"
subcategory: "Embedded Systems"
status: "January–March 2024 · McGill ECSE 421 · Solo"
stack:
  - "Arduino IDE"
  - "Arduino Sensor Kit"
  - "C++"
  - "State-diagram-driven design"

other_links:
  - label: "Demo, Lab 1 (Hot Tub Controller at 2:02)"
    url: "https://youtu.be/MB_d7-Mkh68"
  - label: "Demo, Lab 2 (Plant Watering 1:41, Elevator 5:23)"
    url: "https://youtu.be/xYQP_Y3kgGw"
  - label: "Demo, Lab 3 (1:41 / 4:42 / 6:04)"
    url: "https://youtu.be/GQJQry8atTQ"
---

## Overview

A set of six applications built on the Arduino Sensor Kit for McGill's Embedded Systems (ECSE 421) labs, each implemented from an explicit state diagram:

- Pinball game
- Hot tub controller
- Elevator controller
- Skiing-safety system
- Plant watering system
- Earthquake elevator-safety mechanism

## What I did

- Built each application in C++ on the Arduino Sensor Kit, reading sensors and driving actuators/displays.
- **Modeled every application as a state machine before implementing it**: defining states, transition guards, and the variables/inputs/outputs up front, then translating the diagram directly into firmware.
- Recorded video demos of each working application (linked below).

## Approach and key decisions

**State diagrams as the design language.** The recurring theme across all six is that the behavior was specified as a finite-state machine first. For the hot-tub controller, that meant states like *Idle*, *SetTemp*, *Heating*, *Hot*, *Cooling*, and *ShutDown* with guarded transitions (e.g. `temp < tempSelect / temp := temp + 0.2`); for the elevator, it meant decomposing the system into communicating components, button panel, door system, controller, elevator car, accessibility chime. Designing at this level made the firmware a near-mechanical transcription of the diagram and the behavior easy to reason about and test.

## Figures

![Hot-tub controller built on the Arduino sensor kit.](/figures/embedded-systems/hot-tub-controller.png)
*Hot tub controller (Fig. 27).*

![Plant watering system on the Arduino sensor kit.](/figures/embedded-systems/plant-watering.png)
*Plant watering system (Fig. 28).*

![Elevator controller on the Arduino sensor kit.](/figures/embedded-systems/elevator-controller.png)
*Elevator controller (Fig. 29).*

![State diagram of the hot-tub controller with Idle, SetTemp, Heating, Hot, Cooling, and ShutDown states and guarded transitions.](/figures/embedded-systems/hot-tub-state-diagram.png)
*Hot-tub controller state diagram, the design was drawn before any code was written (Fig. 30).*

![High-level component state diagram of the elevator controller: button panel, door system, controller, elevator car, and accessibility chime.](/figures/embedded-systems/elevator-state-diagram.png)
*Elevator controller modeled as communicating components (Fig. 31).*
