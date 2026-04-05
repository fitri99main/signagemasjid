import React, { useEffect, useRef } from "react";
import { View, Animated } from "react-native";

interface AmbientBackgroundProps {
  bg1: string;
  bg2: string;
  accentColor: string;
}

export default function AmbientBackground({
  bg1,
  bg2,
  accentColor,
}: AmbientBackgroundProps) {
  const gradientAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(gradientAnim, {
          toValue: 1,
          duration: 10000,
          useNativeDriver: false,
        }),
        Animated.timing(gradientAnim, {
          toValue: 0,
          duration: 10000,
          useNativeDriver: false,
        }),
      ])
    ).start();
  }, []);

  return (
    <View
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: bg1,
        overflow: "hidden",
      }}
    >
      {/* Corner accent glows */}
      <View
        style={{
          position: "absolute",
          top: -120,
          left: -80,
          width: 400,
          height: 400,
          borderRadius: 200,
          backgroundColor: accentColor,
          opacity: 0.04,
        }}
      />
      <View
        style={{
          position: "absolute",
          bottom: -100,
          right: -60,
          width: 360,
          height: 360,
          borderRadius: 180,
          backgroundColor: accentColor,
          opacity: 0.05,
        }}
      />
      <View
        style={{
          position: "absolute",
          top: "40%",
          left: "30%",
          width: 300,
          height: 300,
          borderRadius: 150,
          backgroundColor: bg2,
          opacity: 0.5,
        }}
      />

      {/* Islamic star pattern overlay - geometric dots */}
      <IslamicPattern accentColor={accentColor} />
    </View>
  );
}

function IslamicPattern({ accentColor }: { accentColor: string }) {
  const pattern = [];
  const spacing = 60;
  const rows = 20;
  const cols = 20;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const isOdd = (r + c) % 2 === 0;
      if (isOdd) {
        pattern.push(
          <View
            key={`${r}-${c}`}
            style={{
              position: "absolute",
              top: r * spacing,
              left: c * spacing,
              width: 4,
              height: 4,
              borderRadius: 2,
              backgroundColor: accentColor,
              opacity: 0.05,
            }}
          />
        );
      }
    }
  }

  return (
    <View
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        overflow: "hidden",
      }}
    >
      {pattern}
    </View>
  );
}
