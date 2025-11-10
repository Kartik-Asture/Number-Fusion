import React, { useEffect, useRef, useState } from "react";
import { View, Text, Button, StyleSheet, Alert } from "react-native";
import { Colors } from "../utils/colors";
import { LEVELS } from "../game/levels";
import { generateGrid, addRow } from "../game/gameEngine";
import { Grid, CellData } from "../game/types";
import GameBoard from "../components/GameBoard";
import { LinearGradient } from "expo-linear-gradient";

export default function GameScreen() {
  const [levelIndex, setLevelIndex] = useState(0);
  const level = LEVELS[levelIndex];

  const [grid, setGrid] = useState<Grid>(() => generateGrid(level));
  const [addRowRemaining, setAddRowRemaining] = useState(level.addRowLimit);
  const [pairsMatched, setPairsMatched] = useState(0);
  const [invalidTrigger, setInvalidTrigger] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  function handleMatch(a: CellData, b: CellData) {
    setGrid((prev) =>
      prev.map((row) =>
        row.map((cell) =>
          cell.id === a.id || cell.id === b.id
            ? { ...cell, matched: true }
            : cell
        )
      )
    );
    setPairsMatched((p) => p + 1);
  }

  function handleInvalid() {
    // Trigger animation in GameBoard
    setInvalidTrigger((prev) => prev + 1);
  }

  function handleAddRow() {
    if (addRowRemaining > 0) {
      setGrid((g) => addRow(g, level));
      setAddRowRemaining((r) => r - 1);
    }
  }

  useEffect(() => {
    if (pairsMatched >= level.goalPairs) {
      clearInterval(timerRef.current!);
      Alert.alert("Level Complete!", `You matched ${pairsMatched} pairs!`, [
        {
          text: "Next Level",
          onPress: () => {
            if (levelIndex < LEVELS.length - 1) {
              const next = levelIndex + 1;
              setLevelIndex(next);
              const newLevel = LEVELS[next];
              setGrid(generateGrid(newLevel));
              setPairsMatched(0);
              setAddRowRemaining(newLevel.addRowLimit);
            } else {
              Alert.alert("Congrats!", "You completed all levels!");
            }
          },
        },
      ]);
    }
  }, [pairsMatched]);

  return (
    <LinearGradient
      colors={["#0f0f1a", "#2a003e", "#001a33"]}
      style={styles.gradient}
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.text}>Level {level.id}</Text>
          <Text style={styles.text}>
            Pairs: {pairsMatched}/{level.goalPairs}
          </Text>
        </View>

        {/* ✅ Scrollable board */}
        <View style={styles.boardContainer}>
          <View style={styles.boardWrapper}>
            <GameBoard
              grid={grid}
              onMatch={handleMatch}
              onInvalid={handleInvalid}
            />
          </View>
        </View>

        {/* ✅ Fixed Add Row Button at Bottom */}
        <View style={styles.buttonContainer}>
          <Button
            title={`Add Row (${addRowRemaining})`}
            onPress={handleAddRow}
            disabled={addRowRemaining <= 0}
          />
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingTop: 40,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "90%",
    alignSelf: "center",
    marginBottom: 10,
  },
  text: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: "bold",
  },
  boardContainer: {
    flex: 1, // ✅ takes remaining space between header and button
    alignItems: "center",
    justifyContent: "flex-start",
  },
  boardWrapper: {
    alignItems: "center",
    justifyContent: "center",
  },
  buttonContainer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.2)",
    backgroundColor: "rgba(0,0,0,0.3)", // subtle background
  },
});

