import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import { Grid, CellData } from "../game/types";
import { canMatch } from "../game/gameEngine";
import Cell from "./Cell";

type Props = {
  grid: Grid;
  onMatch: (a: CellData, b: CellData) => void;
  onInvalid: () => void;
};

export default function GameBoard({ grid, onMatch, onInvalid }: Props) {
  const [selected, setSelected] = useState<CellData | null>(null);
  const [invalidPair, setInvalidPair] = useState<string[]>([]); // store invalid cell IDs

  function handlePress(cell: CellData) {
    if (!cell.value || cell.matched || cell.locked) return;

    if (!selected) {
      setSelected(cell);
      return;
    }

    if (selected.id === cell.id) {
      setSelected(null);
      return;
    }

    if (canMatch(selected, cell)) {
      onMatch(selected, cell);
    } else {
      onInvalid();
      // temporarily mark both as invalid for animation
      setInvalidPair([selected.id, cell.id]);
      setTimeout(() => setInvalidPair([]), 600); // reset after animation
    }

    setSelected(null);
  }

  return (
    <View style={styles.board}>
      {grid.map((row, r) => (
        <View key={`row-${r}`} style={styles.row}>
          {row.map((cell) => (
            <Cell
              key={cell.id}
              cell={cell}
              selected={selected?.id === cell.id}
              invalid={invalidPair.includes(cell.id)} // 👈 only animate these
              onPress={() => handlePress(cell)}
            />
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  board: {
    alignItems: "center",
    marginVertical: 10,
  },
  row: { flexDirection: "row" },
});
