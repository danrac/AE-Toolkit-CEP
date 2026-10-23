# Toolbox 2 — 0.1.41

Organize Project now removes empty project folders after sorting items for Basic and all DMS presets. Cleanup runs from the deepest folders upward, removing parents that become empty and unused organizer categories.

- Selected folders and their contents remain protected; nonempty folders and the project root are preserved.
- The panel reports the number of empty folders removed.
- Organization and folder cleanup share one Undo step. Disk folders are unaffected.

Validation: automated tests and release structure checks passed. Basic/DMS tests cover nested cleanup, selected-folder protection, nonempty folders, repeat runs, and the single undo group. Native After Effects 26.5 testing verified child-first removal and preservation of selected and nonempty folders using temporary project items.

Install the signed ZXP attached to this release, restart After Effects, and verify **0.1.41** in the topper.
