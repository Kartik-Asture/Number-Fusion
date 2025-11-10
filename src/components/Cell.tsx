import React, { useEffect, useRef, useState } from "react";
import {
  TouchableOpacity,
  Text,
  Animated,
  StyleSheet,
  View,
} from "react-native";
import { Colors } from "../utils/colors";
import { CellData } from "../game/types";
import LightningEffect from "./LightningEffect";

type Props = {
  cell: CellData;
  selected: boolean;
  invalid: boolean;
  onPress: (cell: CellData) => void;
};

export default function Cell({ cell, selected, invalid, onPress }: Props) {
  const shakeAnim = useRef(new Animated.Value(0)).current;
  const flashAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const matchFlash = useRef(new Animated.Value(0)).current;
  const [showLightning, setShowLightning] = useState(false);

  useEffect(() => {
    if (!invalid) return;

    Animated.parallel([
      Animated.sequence([
        Animated.timing(shakeAnim, {
          toValue: 10,
          duration: 50,
          useNativeDriver: false,
        }),
        Animated.timing(shakeAnim, {
          toValue: -10,
          duration: 50,
          useNativeDriver: false,
        }),
        Animated.timing(shakeAnim, {
          toValue: 0,
          duration: 50,
          useNativeDriver: false,
        }),
      ]),
      Animated.sequence([
        Animated.timing(flashAnim, {
          toValue: 1,
          duration: 100,
          useNativeDriver: false,
        }),
        Animated.timing(flashAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: false,
        }),
      ]),
    ]).start();
  }, [invalid]);

  useEffect(() => {
    if (!cell.matched) return;

    setShowLightning(true);

    Animated.parallel([
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.3,
          duration: 150,
          useNativeDriver: false,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 150,
          useNativeDriver: false,
        }),
      ]),
      Animated.sequence([
        Animated.timing(matchFlash, {
          toValue: 1,
          duration: 100,
          useNativeDriver: false,
        }),
        Animated.timing(matchFlash, {
          toValue: 0,
          duration: 400,
          useNativeDriver: false,
        }),
      ]),
    ]).start();

    const timer = setTimeout(() => setShowLightning(false), 400);
    return () => clearTimeout(timer);
  }, [cell.matched]);

  const flashColor = flashAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [Colors.cellNormal, "rgba(255, 0, 0, 0.6)"],
  });

  const matchColor = matchFlash.interpolate({
    inputRange: [0, 1],
    outputRange: [Colors.cellMatched, "rgba(0, 255, 255, 0.6)"],
  });

  const bgColor = cell.matched
    ? matchColor
    : selected
    ? Colors.accent
    : flashColor;

  const isEmpty = !cell.value;

  return (
    <Animated.View
      style={[
        styles.cell,
        {
          transform: [{ translateX: shakeAnim }, { scale: scaleAnim }],
          backgroundColor: isEmpty ? "rgba(255,255,255,0.05)" : bgColor,
          opacity: isEmpty ? 0.6 : 1,
        },
      ]}
    >
      <TouchableOpacity
        style={styles.touchArea}
        onPress={() => onPress(cell)}
        disabled={isEmpty}
      >
        <Text
          style={[
            styles.text,
            cell.matched && { color: "grey" },
            isEmpty && { color: "transparent" },
          ]}
        >
          {cell.value}
        </Text>
      </TouchableOpacity>

      {showLightning && (
        <View style={StyleSheet.absoluteFill}>
          <LightningEffect
            start={{ x: 0, y: 0 }}
            end={{ x: 50, y: 50 }}
            onFinish={() => setShowLightning(false)}
          />
        </View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  cell: {
    width: 45,
    height: 45,
    margin: 1,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
    borderRadius: 6,
    justifyContent: "flex-start", // 👈 move number upward
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.05)",
    overflow: "hidden",
    paddingTop: 6, // 👈 slight upward offset for text
  },
  touchArea: {
    flex: 1,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: Colors.text,
    fontSize: 18,
    fontWeight: "bold",
  },
});
