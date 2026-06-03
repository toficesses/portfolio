---
title: "Digital Ball-in-Maze Puzzle"
summary: "A ball-in-maze game on an STM32, IMU-driven ball physics smoothed with a Kalman filter and rendered on an OLED. Open-ended ECSE 444 final project."
tagline: "From prototype to PCB"
order: 8
tile_tags: ["STM32", "Embedded C", "Kalman Filter", "I2C"]
teaser: "/figures/maze-puzzle/maze-on-device.png"

category: "System Level Design"
subcategory: "Embedded Systems"
status: "April 2023 · McGill ECSE 444 (Microprocessors) · Project"
stack:
  - "STM32 microcontroller (STM32CubeIDE)"
  - "C / Embedded C++"
  - "On-board IMU (I2C)"
  - "ADC / DAC"
  - "Kalman filtering"

github_url: "https://github.com/ToficE/Ball-in-maze-game"
other_links:
  - label: "Tutorial, how I built it (Medium)"
    url: "https://medium.com/@esses.tofic/how-to-create-a-fun-digital-ball-in-maze-puzzle-on-an-embedded-device-8f30dfb8c2f9"
---

## Overview

Inspired by the classic ball-in-maze puzzle, I implemented a **digital** version as an embedded system on an STM32, the open-ended final project for McGill's Microprocessors course (ECSE 444). Tilting the board moves a ball through a maze rendered on the OLED, with the motion driven by the microcontroller's on-board inertial sensor.

## What I did

- Read the on-board IMU over I2C and mapped board tilt to ball acceleration.
- Applied a **Kalman filter** to the noisy inertial measurements so the ball's motion is smooth and stable rather than jittery.
- Rendered the maze and ball on the OLED display and handled the ball-vs-wall collision logic.
- Used the STM32's ADC/DAC and peripherals for input and audio/output feedback.
- Wrote up the full build as a public tutorial (linked) and released the source on GitHub.

## Approach and key decisions

**Kalman filtering is the heart of it.** Raw accelerometer data is noisy enough that a directly-driven ball feels twitchy and unplayable. Estimating the true tilt with a Kalman filter is what turns the raw IMU stream into smooth, controllable motion, the single decision that makes the puzzle actually feel good to play.

## From prototype to PCB

The ECSE 444 build proved the concept on an STM32 dev board. The project then grew into a purpose-built **custom PCB**: a round, USB-C powered board designed in KiCad around an **ESP32-S2** (later developed for UC Berkeley's HOPE decal, with Jonathan Lin and Alejandro Munico). The board folds everything the breadboard prototype needed onto a single self-contained device:

- **ESP32-S2-SOLO** microcontroller in place of the dev board.
- **USB-C** input with USB protection, **LiPo battery charging** (MCP73831), and power management (AP2112K LDO plus a load switch) so it runs untethered.
- **LSM6DSR IMU** over I2C for tilt sensing, the same sensing role the on-board IMU played in the prototype.
- **SPI OLED** for the round maze display, plus reset/bootstrap and two user buttons.
- **DRV2605 haptic driver** and an ERM motor to add tactile feedback when the ball hits a wall.

## Figures

### Prototype (STM32)

![STM32 development board running the ball-in-maze game, with the maze and ball shown on a small OLED display.](/figures/maze-puzzle/maze-on-device.png)
*The original puzzle running on the STM32 dev board, maze rendered on the OLED.*

### Custom PCB

![Full KiCad schematic of the custom ball-in-maze board, with USB-C, reset and bootstrap, power management, display interface, inertial measurement unit, and haptics sections around an ESP32-S2-SOLO.](/figures/maze-puzzle/schematic.png)
*Custom board schematic: USB-C and battery power, ESP32-S2, IMU, SPI display, and haptics.*

![PCB layout of the round board showing the top copper (red) and bottom copper (blue) layers side by side.](/figures/maze-puzzle/pcb-layout.jpg)
*Round PCB layout, top (red) and bottom (blue) copper.*

![Photograph of the bare assembled PCB, a green round board with the ESP32-S2 module, USB-C connector, crystal, and buttons populated.](/figures/maze-puzzle/pcb-assembled.jpg)
*The fabricated and assembled board.*

![The assembled board powered on, running the maze on its round OLED display.](/figures/maze-puzzle/pcb-running.jpg)
*From prototype to product: the custom board running the maze on its OLED.*
