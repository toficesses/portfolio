---
title: "Modular Scintillation Detector"
summary: "Cost-efficient, modular, multi-channel scintillation detector for automated PET radiopharmaceutical synthesis, firmware, hardware, and 3D-printed enclosure."
order: 6
tile_tags: ["ESP32", "Altium", "Firmware", "PCB", "Fusion 360"]
teaser: "/figures/scintillation-detector/modular-detectors.jpg"

category: "System Level Design"
subcategory: "Medical Device · Firmware + Hardware"
status: "January–December 2024 · McGill Capstone · EngerLab (Medical Physics) · Team of 6"
stack:
  - "C++ (ESP32 firmware)"
  - "ESP-NOW wireless"
  - "Altium Designer (PCB)"
  - "Autodesk Fusion 360 (enclosure)"
  - "LTspice (analog simulation)"
  - "Silicon Photomultipliers (SiPM)"
  - "3D printing, soldering, bring-up"

report_pdf: "/reports/scintillation-detector.pdf"
---

## Overview

A capstone project at **EngerLab** to design a cost-efficient, modular, multi-channel **scintillation detector** for automated PET radiopharmaceutical synthesis. Positron-emission-tomography scans require patients to take radiopharmaceuticals, which must be synthesized and validated using scintillation detectors, and existing detectors are expensive, bulky, and non-modular. Scintillating materials emit photons when exposed to radiation; those photons can be measured and quantized for real-time monitoring.

This was a multi-disciplinary team of six, two Medical Physics PhD students and four engineers (EE/CE/SE). **My role:** the only firmware developer, the 3D-enclosure designer, and one of two hardware designers, which gave me a large influence on the project's scope and direction and required constant coordination with the software engineer for firmware–application integration.

## What I did

- **Firmware (C++)**: got two ESP32s (a *Leader* and a *Follower*) sampling concurrently and enabled multi-channel connectivity for modularity. I modeled the behavior as a state machine before writing code, with **ESP-NOW** point-to-point wireless carrying the inter-MCU communication at each state transition.
- **Data/command protocol**: a *DATA TABLE* formatted by the RX/TX module carries readings from multiple detector channels up to the application, and a *COMMANDS TABLE* formatted by the application distributes commands back down to each channel.
- **Hardware**: designed the compact **RX/TX module** PCB first, then the **Signal Acquisition Module** (SiPM devices, capacitors holding a stable 29.4 V bias, current-limiting resistors, in a fully light-tight enclosure), and contributed to the **Detector Module** main PCB: raw-signal processing (amplification, peak detection, buffering), a DC-DC boost from 5 V to 29.4 V for SiPM biasing, and the dual ESP32s. Circuits were simulated in LTspice before layout.
- **Enclosure**: designed the 3D-printed enclosure in Fusion 360 so detectors **stack like Lego blocks**, with vertical power connectors distributing power across modules from a single adapter.

## Results

The detector was set up with optical-fiber cables feeding the Signal Acquisition Module input; behind a lead wall sat a scintillating spiral-fiber holder loaded with a low-activity radioactive source. Readings displayed on the application were largely constant, the expected result for a low-activity source.

Honest scope: the team did not fully complete the system (a calibration feature was planned but cut for time, so the result plot is raw data only). The progress made was pivotal to the device's development and is continuable thanks to extensive documentation.

## Approach and key decisions

**State machine before code.** Two MCUs sampling concurrently and exchanging data over wireless is exactly the kind of system that goes wrong if you start coding before modeling it. Drawing the Leader/Follower state diagrams and the per-transition ESP-NOW message exchange first is what made the concurrency correct.

**Build small first.** I completed the small RX/TX module before the larger boards, so the communication and packaging layer was proven before the analog-heavy detector module depended on it.

**What I'd change.** The main PCB's noise tolerance is the clearest improvement target: separate analog and digital grounds, cluster the analog components, keep digital switching traces away from the sensitive analog path, and impedance-match the high-frequency traces, plus shrink the board.

## Figures

### The device

![Two 3D-printed modular detector units stacked, each with an OLED channel display, power switch, and connectors.](/figures/scintillation-detector/modular-detectors.jpg)
*Modular detector units: 3D-printed, stackable, one channel each (Fig. 1).*

![Front view of a detector unit showing the OLED display and controls.](/figures/scintillation-detector/detector-front.png)
*Detector front view (Fig. 2).*

![Back view of a detector unit showing the connectors.](/figures/scintillation-detector/detector-back.png)
*Detector back view (Fig. 3).*

### Firmware

![Illustration of sampling and summation during the INTEGRATE state: a signal waveform with discrete sample points marked.](/figures/scintillation-detector/integration-sampling.png)
*Sampling and summation in the INTEGRATE state of the Leader/Follower firmware (Fig. 6).*

### Hardware: RX/TX module

![CAD renders of the RX/TX module electronics: a microcontroller board and a display board.](/figures/scintillation-detector/rxtx-electronics.png)
*RX/TX module electronics: microcontroller and display boards (Fig. 9).*

### Hardware: Signal Acquisition Module (SiPM)

![Top of the SiPM PCB showing the SiPM footprint.](/figures/scintillation-detector/sipm-pcb-top.png)
*SiPM PCB, top (Fig. 11).*

![Bottom of the SiPM PCB showing the bias components and connector.](/figures/scintillation-detector/sipm-pcb-bottom.png)
*SiPM PCB, bottom: bias resistors, decoupling capacitors, connector (Fig. 11).*

![Exploded CAD render of the light-tight Signal Acquisition Module enclosure with the SiPM PCB inside.](/figures/scintillation-detector/signal-acquisition-assembly.png)
*Signal Acquisition Module assembly, light-tight enclosure (Fig. 13).*

### Hardware: Detector module

![LTspice schematic of the analog front end: amplifier circuit and peak-detector circuit built around OPA354 op-amps.](/figures/scintillation-detector/ltspice-schematic.png)
*LTspice front-end schematic: amplifier and peak-detector stages, simulated before layout (Fig. 14).*

![LTspice transient waveforms of the signal, gate, and peak-detector nodes.](/figures/scintillation-detector/ltspice-waveform.jpg)
*Simulated transient response of the signal (V_sig), gate (V_g), and peak (V_p) nodes (Fig. 14).*

![Annotated CAD render of the main detector PCB labeling the dual amplifier and peak-detector circuits, microcontrollers, DC-DC booster, SiPM interface, coax outputs, and test points.](/figures/scintillation-detector/main-pcb.png)
*Main detector PCB, annotated: dual analog front ends, two microcontrollers, DC-DC booster, SiPM interface, coax outputs (Fig. 15).*

![Exploded CAD render of the detector module showing the main PCB inside the enclosure with SiPM modules and front panel.](/figures/scintillation-detector/detector-module-cad.png)
*Detector module, exploded view (Fig. 16).*

![Assembled detector module enclosure with coax outputs and power input.](/figures/scintillation-detector/detector-module-assembled.png)
*Detector module, assembled (Fig. 16).*

### Modularity and results

![CAD render of stacked detector modules joined by vertical power connectors.](/figures/scintillation-detector/modularity.png)
*Modularity: units stack and share power through vertical connectors from one adapter (Fig. 17).*

![Bench experiment setup on an optical table with the detector behind a lead wall.](/figures/scintillation-detector/experiment-setup.png)
*Experiment setup: optical-fiber input, lead wall, low-activity source (Fig. 18).*

![CAD render of the spiral optical-fiber holder for the scintillating material.](/figures/scintillation-detector/spiral-fiber-holder.png)
*Spiral fiber holder for the scintillating material (Fig. 19).*

![Plot of mean measured channel value over time, showing a largely constant raw signal.](/figures/scintillation-detector/data-plot.png)
*Measured raw data: mean channel value over time, largely constant for the low-activity source (Fig. 20).*
