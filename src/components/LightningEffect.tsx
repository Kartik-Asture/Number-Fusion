import React, { useEffect, useState } from "react";
import { Animated, StyleSheet } from "react-native";
import Svg, { Path } from "react-native-svg";

type Props = {
  start: { x: number; y: number };
  end: { x: number; y: number };
  onFinish: () => void;
};

export default function LightningEffect({ start, end, onFinish }: Props) {
  const [opacity] = useState(new Animated.Value(1));

  useEffect(() => {
    Animated.sequence([
      Animated.timing(opacity, { toValue: 0.8, duration: 100, useNativeDriver: true }),
      Animated.timing(opacity, { toValue: 0, duration: 250, useNativeDriver: true }),
    ]).start(onFinish);
  }, []);

  // ⚡ Generate a random jagged lightning path
  const segments = 8;
  const dx = (end.x - start.x) / segments;
  const dy = (end.y - start.y) / segments;
  let path = `M${start.x},${start.y}`;
  for (let i = 1; i <= segments; i++) {
    const x = start.x + dx * i + (Math.random() - 0.5) * 20;
    const y = start.y + dy * i + (Math.random() - 0.5) * 20;
    path += ` L${x},${y}`;
  }

  return (
    <Animated.View style={[StyleSheet.absoluteFill, { opacity }]}>
      <Svg height="100%" width="100%">
        {/* Outer glow effect */}
        <Path
          d={path}
          stroke="rgba(0, 255, 255, 0.5)"
          strokeWidth={8}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Core lightning line */}
        <Path
          d={path}
          stroke="#00FFFF"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    </Animated.View>
  );
}
