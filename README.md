# PileWorks

An interactive deep foundation geometry and quantity calculator by Melvin Orupabo, MEng Construction Engineering and Management student at Concordia University.

## Overview

Inspired by repetitive field quantity calculations, PileWorks estimates geometry for straight circular vertical and inclined steel piles with coaxial rock sockets. This is an independent, AI-assisted software project. The default measurements are completely fictional demonstration data.

## Run

Open index.html in a modern browser. No installation, server, internet connection, or external dependencies are required. Enter measured pile length and total drilled length, or enter the socket length separately. Choose the quantity to solve for. Results, the schematic, and the calculation sheet update automatically. Export a CSV or print a PDF.

## Verification

See VALIDATION.md for the numerical checks and limitations. Optional automated regression checks: run node tests/validation.cjs with Node.js installed.

## Limitations

Preliminary geometry and quantity checks only. No structural capacity or geotechnical analysis is performed. Elevations reference the axis, angles are measured from vertical, and lengths are axial. The socket is assumed to start at the steel toe. Concrete volume assumes uniform circular cross-sections; no allowance for losses, overbreak, steel displacement, or fabrication constraints is included unless separately assessed. Straight cage length excludes laps, hooks and other detailing. The diagram is schematic. Independently verify against approved project documentation and obtain appropriate engineering review before field use.

## Version

v1.0 — portfolio prototype, December 2026. Numerical checks passed for the documented test cases. No independent engineering certification or field validation is claimed.
