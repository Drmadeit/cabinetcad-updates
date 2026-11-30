# CabinetCAD

**[Download CabinetCAD 0.6.33 for Windows](https://github.com/Drmadeit/cabinetcad-updates/raw/main/CabinetCAD_0.6.33_x64-setup.exe)**, then double-click it.
It installs just for you (no administrator needed). Once it's installed, CabinetCAD tells you when a new version is ready.

What's new in 0.6.33: CNC programs rewritten to the shop’s own machine reference

- Every program now follows the machine reference the shop wrote for its own machine: a title alone on its own line, no homing line, a 4 second spindle wait after every bit change, the spindle stopped and the machine parked over the probe at the end.
- Cut order: holes first, then everything that does not cut through, then skins, then parts cut free largest first and smallest last, with small edge strips finished before the big part beside them.
- Sheet sizes are the shop’s own: MDF 49" × 97", plywood 48-1/2" × 96-1/2". Cutting stays inside the area that has actually been run until the machine’s full travel is read off the controller.
- Heights and feeds follow what has run: Z50.8 between cuts, the 1/4" compression bit at F4000 in plywood and F6604 in MDF. Curves are true arcs, with checks for near-flat arcs and tiny moves.
- CNC page: Check on the machine first. Anything nobody has run yet has a short scrap test or says where to look on the controller. The 5 mm drill and the 3/8" bit are held until tried.
- No program can contain a hold-down roller code. Every program changed: air-cut before cutting real material.

---
For invited testers. © David Reyna. All rights reserved: no license is given to copy, share or change this software.
