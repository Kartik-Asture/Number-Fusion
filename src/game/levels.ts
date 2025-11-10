import { LevelConfig } from "../game/types";

export const LEVELS: LevelConfig[] = [
  {
    id: 1,
    rows: 3,
    cols: 6,
    numbers: [1, 2, 3, 4, 5, 6, 7],
    addRowLimit: 2,
    goalPairs: 10,
  },
  {
    id: 2,
    rows: 3,
    cols: 6,
    numbers: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    addRowLimit: 4,
    goalPairs: 16,
  },
  {
    id: 3,
    rows: 4,
    cols: 6,
    numbers: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    addRowLimit: 5,
    goalPairs: 20,
    lockedCells: true,
  },
];
