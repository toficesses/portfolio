---
title: "1000BASE-T Gigabit Ethernet Digital TX Front End"
summary: "RTL-to-GDSII implementation of the IEEE 802.3 Clause 40 transmit datapath in SkyWater 130nm."
order: 1
tile_tags: ["SystemVerilog", "130nm", "Genus/Innovus", "RTL-to-GDSII"]
teaser: "/figures/ethernet-tx/fig2-tx-datapath.png"

category: "Chip Design"
subcategory: "Digital ASIC"
status: "Completed May 2026 · UC Berkeley EECS 251B · 18-student PHY · TX Digital sub-module (2-person subgroup)"
stack:
  - "SystemVerilog"
  - "Cadence Genus (synthesis)"
  - "Cadence Innovus (place & route)"
  - "Cadence Pegasus (DRC/LVS)"
  - "Berkeley Hammer / Chipyard flow"
  - "Python (golden-model verification)"
  - "SkyWater 130nm PDK"

report_pdf: "/reports/ethernet-tx.pdf"
---

## Overview

Designed and physically implemented the **TX Digital front end** of a 1000BASE-T Gigabit Ethernet PHY — the sub-module my 2-person subgroup owned within a complete PHY built by an 18-student EECS 251B class — following the IEEE 802.3 Clause 40 specification. The block accepts 8-bit transmit data from GMII at 125 MHz and produces a four-symbol 4D-PAM5 vector each clock cycle, feeding downstream FIR/DAC interface lanes.

The datapath consists of a 33-bit LFSR side-stream scrambler (with selectable MASTER/SLAVE polynomials), a convolutional trellis encoder, a 4D-PAM5 mapper, and four lanes of two-tap FIR filters driving thermometer-coded DAC outputs.

> The source RTL lives in a private UC Berkeley course repository and can't be shared publicly. The full report below covers the architecture, verification methodology, and physical-design results in detail; code samples are available on request.

## What I did

- **Scrambler RTL**: SystemVerilog implementation of the 33-bit LFSR side-stream generator with master/slave tap polynomial selection, zero-seed lockup protection, and the auxiliary bit-generation logic that produces `Scn`, `Syn`, and `Sgn` for downstream blocks.
- **4D-PAM5 mapper RTL**: Top-level mapper plus a separate `PAM5_LUT` child module covering all 13 IEEE-defined mapping modes, sign-reversal logic, and `tx_enable` memory.
- **Verification**: Wrote a Python golden model derived directly from IEEE 802.3-2018 Tables 40-1 and 40-2 to generate expected outputs for the mapper. Built an exhaustive SystemVerilog testbench sweeping all 245,760 input combinations (2 sign states × 15 modes × 512 `Sd_n` values × 16 `Sg_n` values) against the golden model.
- **Synthesis and place & route**: Worked jointly on the physical implementation flow (Genus → Innovus → Pegasus) under an 8 ns clock constraint on a 180 µm × 180 µm floorplan.

## Results

| Metric            | Value                |
| ----------------- | -------------------- |
| Clock target      | 125 MHz (8 ns)       |
| Setup slack       | +0.072 ns (post-route, ss corner) |
| Hold slack        | +0.091 ns (post-route, ff corner) |
| Total power       | 3.108 mW (TT, 25°C, 1.8V) |
| Std-cell area     | 18,497 µm²           |
| Placement density | 69.96%               |
| Physical checks   | DRC / LVS / DRV clean |
| Mapper verification | 245,760 input combinations vs. Python golden model |

## Approach and key decisions

**Verification strategy.** Rather than rely on directed mapper tests, I built a Python golden model directly from the IEEE tables and used it to generate exhaustive stimulus. This caught corner-case mode and sign-reversal interactions that directed tests would have missed, and made regression on any RTL change trivial.

**Zero-seed lockup.** The LFSR can stuck at all-zero if seeded that way; the RTL explicitly checks `LFSR_seed == 0` and substitutes `33'h1`. Small detail, but it's the kind of standards-compliance trap that fails silently in simulation.

**Block partitioning of the mapper.** Splitting the mapper into a pure-combinational `PAM5_LUT` child and a wrapper handling sign-randomization and `tx_enable` memory kept the LUT independently verifiable against the IEEE tables, and isolated the wrapper logic for separate testing.

## Figures

### Architecture and RTL

![Physical Coding Sublayer block diagram with the TX Digital path highlighted within the 1000BASE-T PHY.](/figures/ethernet-tx/fig1-pcs.png)
*The PCS within the 1000BASE-T PHY, with the implemented TX Digital path highlighted (report Fig. 1).*

![TX Digital datapath block diagram: LFSR scrambler, trellis encoder, 4D-PAM5 mapper, and four FIR filter lanes driving thermometer-coded DAC outputs.](/figures/ethernet-tx/fig2-tx-datapath.png)
*TX Digital datapath: scrambler, encoder, 4D-PAM5 mapper, then 4× two-tap FIR lanes (report Fig. 2).*

![Side-stream scrambler LFSR structure for the MASTER and SLAVE PHY, showing the 33-bit shift register with feedback taps at bits 12/32 (master) and 19/32 (slave).](/figures/ethernet-tx/fig3-scrambler-lfsr.png)
*33-bit side-stream scrambler LFSR, with the MASTER and SLAVE feedback-tap polynomials (report Fig. 3).*

![Bit-to-symbol mapping table for even subsets, mapping encoded words to quinary 4D-PAM5 symbols.](/figures/ethernet-tx/fig4-map-even.png)
*4D-PAM5 bit-to-symbol mapping, even subsets (report Fig. 4, IEEE Table 40-1).*

![Bit-to-symbol mapping table for odd subsets.](/figures/ethernet-tx/fig5-map-odd.png)
*4D-PAM5 bit-to-symbol mapping, odd subsets (report Fig. 5, IEEE Table 40-2).*

### Physical design

![Innovus placement view of the tx_digital block showing the scrambler, mapper, encoder, and four FIR instances.](/figures/ethernet-tx/fig6-placement.png)
*Post-placement view of the tx_digital block, with the scrambler, mapper, encoder, and FIR lanes labeled (report Fig. 6).*

![Floorplan view of the routed 180 µm × 180 µm die.](/figures/ethernet-tx/fig7-floorplan.png)
*Floorplan of the 180 µm × 180 µm die at 69.96% placement density (report Fig. 7).*

![Full physical layout view of the routed die.](/figures/ethernet-tx/fig8-physical.png)
*Full routed layout of the tx_digital block (report Fig. 8).*

![Zoomed routing detail showing multi-layer metal interconnect.](/figures/ethernet-tx/fig9-routing-detail.png)
*Zoomed routing detail after place-and-route (report Fig. 9).*
