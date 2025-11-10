export type CellData = {
  x: number;
  y: number;
  id: string;
  value: number | null;
  matched: boolean;
  locked?: boolean;
};

export type Grid = CellData[][];

export type LevelConfig = {
  id: number;
  rows: number;
  cols: number;
  numbers: number[];
  addRowLimit: number;
  goalPairs: number;
  lockedCells?: boolean;
};
