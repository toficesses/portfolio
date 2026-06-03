---
title: "Compressed Ultrasound Imaging System"
summary: "Eight-PMUT compressed-sensing 3D ultrasound imager on a single 6-layer mixed-signal PCB, HV pulser transmit path, low-noise receive front end, and simultaneous-sampling data acquisition."
order: 5
tile_tags: ["KiCad", "Mixed-Signal PCB", "PMUT", "Analog Front-End"]
teaser: "/figures/ultrasound-imaging/fig12-pcb-board.png"

category: "System Level Design"
subcategory: "Mixed-Signal System"
status: "Completed May 2026 · UC Berkeley M.Eng Capstone · Berkeley Sensor & Actuator Center (Liwei Lin Lab) · Team of 4"
stack:
  - "KiCad (6-layer mixed-signal PCB)"
  - "Teensy 4.1 (control firmware)"
  - "VCA5807 low-noise variable-gain amplifier"
  - "AD7606C-18 18-bit 8-channel simultaneous ADC"
  - "HV2707 + TC4427 high-voltage pulser front end"
  - "LM2733 / LM27761 / TPS22918 power management"
  - "MATLAB k-Wave, Python / CuPy (system modeling)"

report_pdf: "/reports/ultrasound-imaging.pdf"
---

## Overview

A hardware–software co-designed **compressed ultrasound imaging** system that reconstructs a sparse 3D scene from only eight PMUT (piezoelectric micromachined ultrasonic transducer) sensors, rather than the hundreds typically required. By driving the array with optimized, mutually-incoherent transmission profiles and pairing it with a physics-based forward model and GPU-accelerated reconstruction, the system images a 5 cm × 5 cm × 20 cm field of view at millimeter-scale resolution.

This was a four-person M.Eng capstone in the Liwei Lin Lab. **My contribution was the electronic system**: the single 6-layer mixed-signal PCB that drives the PMUTs, captures their echoes, and streams digitized data to the host, plus the control firmware and PMUT characterization. The forward model (k-Wave) and FISTA reconstruction were developed collaboratively.

## What I did

- **Transmit path**: designed the high-voltage pulser front end (TC4427 MOSFET drivers + HV2707 analog switch) generating the 15 V drive pulses that excite the PMUTs at resonance.
- **Receive path**: VCA5807 low-noise variable-gain amplifier feeding an AD7606C-18 18-bit, 8-channel **simultaneous-sampling** ADC, with a TR-switch isolating the sensitive receive front end from the high-voltage transmit pulses.
- **Power management**: LM2733 boost and LM27761 charge-pump converters for the bipolar/high-voltage rails, with a TPS22918 load switch for controlled power sequencing.
- **6-layer mixed-signal layout**: stackup partitioned as top analog signal / analog ground / analog power / digital power / digital ground / bottom digital signal, with separated analog and digital grounds to keep high-speed digital switching noise out of the low-amplitude analog echo path.
- **Firmware**: Teensy 4.1 code scheduling the per-PMUT transmit/receive sequence and packaging each ADC channel for the host reconstruction pipeline.
- **PMUT characterization**: measured per-element resonant frequencies with a B&K microphone and Picoscope, sweeping 40–70 kHz, to feed the transmission-profile optimization.

## Results

| Metric                       | Value                                          |
| ---------------------------- | ---------------------------------------------- |
| Sensors                      | 8 PMUTs on a single board (75 mm × 50 mm aperture) |
| PCB                          | 6-layer mixed-signal, fabricated and assembled |
| Acquisition                  | 18-bit, 8-channel simultaneous sampling        |
| Transmit drive               | 15 Vpp HV pulses at PMUT resonance             |
| Measured resonances          | 50–58 kHz across characterized elements        |
| Reconstruction field of view | 5 cm × 5 cm × 20 cm (22,321-voxel grid)        |

Per-element resonant frequencies measured during bring-up: PMUT 2 → 52 kHz, 3 → 50 kHz, 4 → 54 kHz, 5 → 52 kHz, 10 → 58 kHz. These manufacturing-driven differences directly affect emitted pressure and informed how the transmission profiles were optimized.

## Approach and key decisions

**Co-design instead of brute force.** The defining choice was to make eight sensors do the work of hundreds. Both the array layout and the transmission frequency/delay profiles are optimized for *low mutual coherence* (using a Gram-matrix metric, L-BFGS-B with multiple restarts), so each acquisition yields maximally distinguishable measurements, the prerequisite for sparse compressed-sensing reconstruction. The hardware exists to make those diverse measurements cleanly.

**Mixed-signal discipline drove the PCB.** With 15 V switching pulsers sitting next to a microvolt-scale receive front end on one board, signal integrity was the hard constraint. The split-plane, split-ground 6-layer stackup is what keeps the digital and high-voltage switching currents from contaminating the analog echo path the ADC has to read.

**Hardware-discretized optimization.** Optimized transmission frequencies (40–60 kHz, 2 kHz steps) and delays (0–200 µs, 10 µs steps) were projected onto the grid the Teensy can actually produce, so the optimizer's output is directly implementable rather than theoretical.

## Figures

### System

![System overview: target object on the left, the assembled PMUT imaging PCB in the center collecting sparse data, and a computer running the compressed-sensing reconstruction on the right.](/figures/ultrasound-imaging/fig1-system-overview.png)
*End-to-end system: target, optimized sparse-sensor electronics, then 3D reconstruction (report Fig. 1).*

![Block diagram of the electronic system showing the transmit pipeline (pulsers driving the PMUTs) and receive pipeline (amplifier into ADC).](/figures/ultrasound-imaging/fig2-electronic-system.png)
*Electronic system diagram: transmit (pulsers) and receive (amplifier into ADC) pipelines (report Fig. 2).*

### Schematics

![Top-level hierarchical schematic with sub-sheets for each subsystem.](/figures/ultrasound-imaging/fig3-top-schematic.png)
*Top schematic: each sub-sheet is one subsystem of the electronic system (report Fig. 3).*

![Teensy microcontroller schematic.](/figures/ultrasound-imaging/fig4-teensy-schematic.png)
*Teensy 4.1 controller sub-sheet (report Fig. 4).*

![Power management system schematic.](/figures/ultrasound-imaging/fig5-power-schematic.png)
*Power management: boost and charge-pump rails with sequencing (report Fig. 5).*

![ADC schematic.](/figures/ultrasound-imaging/fig6-adc-schematic.png)
*AD7606C-18 8-channel simultaneous-sampling ADC (report Fig. 6).*

![Amplifier schematic.](/figures/ultrasound-imaging/fig7-amplifier-schematic.png)
*VCA5807 low-noise variable-gain receive amplifier (report Fig. 7).*

![Pulsers schematic.](/figures/ultrasound-imaging/fig8-pulsers-schematic.png)
*High-voltage transmit pulsers (TC4427 drivers) (report Fig. 8).*

![Transmit/receive switch schematic.](/figures/ultrasound-imaging/fig9-trswitch-schematic.png)
*TR-switch (HV2707) isolating the receive front end from the HV pulses (report Fig. 9).*

![PMUT breakout header schematic.](/figures/ultrasound-imaging/fig10-pmut-breakout-schematic.png)
*PMUT array breakout headers (report Fig. 10).*

### PCB

![Six-layer PCB layout of the ultrasound imaging board.](/figures/ultrasound-imaging/fig11-pcb-layout.png)
*6-layer mixed-signal PCB layout with partitioned analog/digital planes (report Fig. 11).*

![Photograph of the assembled "Liwei Lin Lab Intelligent Ultrasound Imaging V1" board with a Teensy controller and the analog front-end, ADC, and pulser ICs populated.](/figures/ultrasound-imaging/fig12-pcb-board.png)
*Assembled board: physical realization after fabrication and assembly (report Fig. 12).*
