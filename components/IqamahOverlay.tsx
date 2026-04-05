import React, { useEffect, useRef } from "react";
import { View, Text, Animated } from "react-native";

interface IqamahOverlayProps {
  prayerName: string;
  remainingSeconds: number;
  accentColor: string;
  onFinish: () => void;
}

export default function IqamahOverlay({
  prayerName,
  remainingSeconds,
  accentColor,
  onFinish,
}: IqamahOverlayProps) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(0.5)).current;
  const pulseScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Fade in
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    // Pulse glow
    Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(pulseAnim, {
            toValue: 0.8,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(pulseScale, {
            toValue: 1.15,
            duration: 800,
            useNativeDriver: true,
          }),
        ]),
        Animated.parallel([
          Animated.timing(pulseAnim, {
            toValue: 0.3,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(pulseScale, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
        ]),
      ])
    ).start();
  }, []);

  useEffect(() => {
    if (remainingSeconds <= 0) {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }).start(() => onFinish());
    }
  }, [remainingSeconds]);

  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
  const isIqamahTime = remainingSeconds <= 0;

  return (
    <Animated.View
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(10, 15, 30, 0.97)",
        justifyContent: "center",
        alignItems: "center",
        opacity: fadeAnim,
        zIndex: 100,
      }}
    >
      {/* Outer pulse ring */}
      <Animated.View
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: 250,
          backgroundColor: accentColor,
          opacity: pulseAnim,
          transform: [{ scale: pulseScale }],
        }}
      />

      {/* Middle ring */}
      <View
        style={{
          position: "absolute",
          width: 360,
          height: 360,
          borderRadius: 180,
          borderWidth: 1,
          borderColor: `${accentColor}60`,
          backgroundColor: "transparent",
        }}
      />

      {/* Inner ring */}
      <View
        style={{
          position: "absolute",
          width: 280,
          height: 280,
          borderRadius: 140,
          borderWidth: 1,
          borderColor: `${accentColor}30`,
          backgroundColor: "transparent",
        }}
      />

      {/* Content */}
      <View style={{ alignItems: "center", zIndex: 1 }}>
        {!isIqamahTime ? (
          <>
            <Text
              style={{
                fontSize: 18,
                color: "rgba(240, 237, 230, 0.5)",
                letterSpacing: 6,
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              Adhan — Iqamah in
            </Text>
            <Text
              style={{
                fontSize: 52,
                fontWeight: "700",
                color: accentColor,
                letterSpacing: 4,
                textTransform: "uppercase",
                marginBottom: 20,
              }}
            >
              {prayerName}
            </Text>
            <View
              style={{
                width: 60,
                height: 1,
                backgroundColor: accentColor,
                opacity: 0.4,
                marginBottom: 24,
              }}
            />
            <Text
              style={{
                fontSize: 96,
                fontWeight: "200",
                color: "#F0EDE6",
                letterSpacing: 4,
                fontVariant: ["tabular-nums"],
              }}
            >
              {String(minutes).padStart(2, "0")}:
              {String(seconds).padStart(2, "0")}
            </Text>
            <Text
              style={{
                fontSize: 13,
                color: "rgba(240, 237, 230, 0.4)",
                letterSpacing: 4,
                textTransform: "uppercase",
                marginTop: 12,
              }}
            >
              Minutes Remaining
            </Text>
          </>
        ) : (
          <>
            <Text
              style={{
                fontSize: 24,
                color: "rgba(240, 237, 230, 0.5)",
                letterSpacing: 6,
                textTransform: "uppercase",
                marginBottom: 20,
              }}
            >
              Allahu Akbar
            </Text>
            <Text
              style={{
                fontSize: 64,
                fontWeight: "700",
                color: accentColor,
                letterSpacing: 3,
                textTransform: "uppercase",
                marginBottom: 8,
              }}
            >
              Iqamah
            </Text>
            <Text
              style={{
                fontSize: 32,
                fontWeight: "300",
                color: "#F0EDE6",
                letterSpacing: 2,
                textTransform: "uppercase",
                opacity: 0.8,
              }}
            >
              Prayer Begins Now
            </Text>
          </>
        )}
      </View>
    </Animated.View>
  );
}
