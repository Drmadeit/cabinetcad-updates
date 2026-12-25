# CabinetCAD

**[Download CabinetCAD 0.7.385 for Windows](https://github.com/Drmadeit/cabinetcad-updates/raw/main/CabinetCAD_0.7.385_x64-setup.exe)**, then double-click it.
It installs just for you (no administrator needed). Once it's installed, CabinetCAD tells you when a new version is ready.

What's new in 0.7.385: Wide dados are cut, and edge rabbets no longer leave a fin

- A dado or rabbet wider than two passes of the bit is now cut. It was held with "more than two bit-widths wide, which isn't supported yet", so a box of 3/4" material, and drawer boxes of 3/4", could not get a program.
- A rabbet on the edge of a part, wider than one and a half times the bit (a 5/8" rabbet with a 3/8" bit), left a fin about 1/16" wide standing down its middle. It now gets passes up the middle, so the rabbet is cleared.
- This changes G-code. Air-cut the next program before cutting material.

---
For invited testers. © David Reyna. All rights reserved: no license is given to copy, share or change this software.
