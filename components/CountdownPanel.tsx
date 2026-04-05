import React, { useEffect, useRef } from "react";
import { View, Text, Animated } from "react-native";

interface CountdownPanelProps {
  nextPrayerName: string;
  hours: string;
  minutes: string;
  seconds: string;
  accentColor: string;
  glowColor: string;
}

export default function CountdownPanel({
  nextPrayerName,
  hours,
  minutes,
  seconds,
  accentColor,
  glowColor,
}: CountdownPanelProps) {
  const pulseAnim = useRef(new Animated.Value(0.6)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0.6,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 3000,
          useNativeDriver: true,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 3000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const glowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.15, 0.45],
  });

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 24,
        position: "relative",
      }}
    >
      {/* Background radial glow */}
      <Animated.View
        style={{
          position: "absolute",
          width: 340,
          height: 340,
          borderRadius: 170,
          backgroundColor: accentColor,
          opacity: glowOpacity,
          transform: [{ scale: 1.2 }],
        }}
      />

      {/* Inner glow */}
      <View
        style={{
          position: "absolute",
          width: 240,
          height: 240,
          borderRadius: 120,
          backgroundColor: accentColor,
          opacity: 0.08,
        }}
      />

      {/* Content */}
      <View style={{ alignItems: "center", zIndex: 1 }}>
        {/* Label */}
        <Text
          style={{
            fontSize: 14,
            color: "rgba(240, 237, 230, 0.5)",
            letterSpacing: 4,
            textTransform: "uppercase",
            marginBottom: 8,
          }}
        >
          Next Prayer
        </Text>

        {/* Prayer Name */}
        <Text
          style={{
            fontSize: 52,
            fontWeight: "700",
            color: accentColor,
            letterSpacing: 3,
            textTransform: "uppercase",
            marginBottom: 24,
          }}
        >
          {nextPrayerName}
        </Text>

        {/* Divider */}
        <View
          style={{
            width: 80,
            height: 1,
            backgroundColor: accentColor,
            opacity: 0.4,
            marginBottom: 24,
          }}
        />

        {/* Countdown Timer */}
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <CountdownUnit value={hours} label="HRS" accentColor={accentColor} />
          <Text
            style={{
              fontSize: 64,
              color: accentColor,
              fontWeight: "200",
              marginHorizontal: 4,
              opacity: 0.7,
              lineHeight: 80,
            }}
          >
            :
          </Text>
          <CountdownUnit
            value={minutes}
            label="MIN"
            accentColor={accentColor}
          />
          <Text
            style={{
              fontSize: 64,
              color: accentColor,
              fontWeight: "200",
              marginHorizontal: 4,
              opacity: 0.7,
              lineHeight: 80,
            }}
          >
            :
          </Text>
          <CountdownUnit
            value={seconds}
            label="SEC"
            accentColor={accentColor}
          />
        </View>

        {/* Bottom label */}
        <View
          style={{
            marginTop: 28,
            paddingHorizontal: 24,
            paddingVertical: 8,
            borderWidth: 1,
            borderColor: `${accentColor}40`,
            borderRadius: 4,
          }}
        >
          <Text
            style={{
              fontSize: 13,
              color: "rgba(240, 237, 230, 0.45)",
              letterSpacing: 3,
              textTransform: "uppercase",
            }}
          >
            Time Remaining
          </Text>
        </View>
      </View>
    </View>
  );
}

function CountdownUnit({
  value,
  label,
  accentColor,
}: {
  value: string;
  label: string;
  accentColor: string;
}) {
  return (
    <View style={{ alignItems: "center" }}>
      <Text
        style={{
          fontSize: 88,
          fontWeight: "200",
          color: "#F0EDE6",
          letterSpacing: 2,
          fontVariant: ["tabular-nums"],
          lineHeight: 96,
        }}
      >
        {value}
      </Text>
      <Text
        style={{
          fontSize: 11,
          color: accentColor,
          letterSpacing: 3,
          opacity: 0.7,
          marginTop: 2,
        }}
      >
        {label}
      </Text>
    </View>
  );
}
