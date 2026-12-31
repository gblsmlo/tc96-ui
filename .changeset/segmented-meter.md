---
'@tc96/ui': minor
---

`Meter` has a `segmented` variant: the bar is split into `segments` equal steps, for a process read as a number of steps. `Meter` and `MeterIndicator` also take `tone` (`primary`, `success` or `destructive`), and `Meter` and `MeterTrack` take `size="sm"`, a bar of 6px. `CrmWidget9` draws its stages with it, so a screen reader hears the position in the pipeline in place of the list of stages.
