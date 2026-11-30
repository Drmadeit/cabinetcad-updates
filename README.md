# CabinetCAD

**[Download CabinetCAD 0.6.32 for Windows](https://github.com/Drmadeit/cabinetcad-updates/raw/main/CabinetCAD_0.6.32_x64-setup.exe)**, then double-click it.
It installs just for you (no administrator needed). Once it's installed, CabinetCAD tells you when a new version is ready.

What's new in 0.6.32: Bringing in a messy STL really cleans it up now

- Fixed: the clean-up of messy STL and OBJ files was not running when a file was brought in (it only ran for STEP files), so a plate with a hole could come in as triangles with the wrong reason. It runs for every file now.
- A piece that cannot be made into a shape is left out with the true reason (its top and bottom do not reach its sides, it is open, it has sloped faces), never kept unchecked.
- A wedge comes in as a real shape laid flat.

---
For invited testers. © David Reyna. All rights reserved: no license is given to copy, share or change this software.
