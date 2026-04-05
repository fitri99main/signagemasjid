import React, { useEffect, useRef } from "react";
import { View, Text, Animated } from "react-native";
import { PrayerTime, PrayerState } from "@/types";

interface PrayerGridProps {
  prayerTimes: PrayerTime[];
  accentColor: string;
}

export default function PrayerGrid({
  prayerTimes,
  accentColor,
}: PrayerGridProps) {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        paddingHorizontal: 20,
        paddingVertical: 16,
        gap: 10,
      }}
    >
      <Text
        style={{
          fontSize: 11,
          color: "rgba(240, 237, 230, 0.4)",
          letterSpacing: 4,
          textTransform: "uppercase",
          marginBottom: 8,
          paddingLeft: 4,
        }}
      >
        Prayer Times
      </Text>
      {prayerTimes.map((prayer) => (
        <PrayerCard
          key={prayer.name}
          prayer={prayer}
          accentColor={accentColor}
        />
      ))}
    </View>
  );
}

function PrayerCard({
  prayer,
  accentColor,
}: {
  prayer: PrayerTime;
  accentColor: string;
}) {
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (prayer.state === "active") {
      Animated.loop(
        Animated.sequence([
          Animated.timing(glowAnim, {
            toValue: 1,
            duration: 1500,
            useNativeDriver: false,
          }),
          Animated.timing(glowAnim, {
            toValue: 0,
            duration: 1500,
            useNativeDriver: false,
          }),
        ])
      ).start();
    }
  }, [prayer.state]);

  const borderColor = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [`${accentColor}60`, `${accentColor}FF`],
  });

  const isActive = prayer.state === "active";
  const isPast = prayer.state === "past";
  const isJumat = prayer.isJumat;

  return (
    <Animated.View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 20,
        paddingVertical: 14,
        borderRadius: 8,
        borderWidth: isActive ? 1 : 1,
        borderColor: isActive
          ? borderColor
          : isPast
            ? "rgba(74, 98, 116, 0.2)"
            : "rgba(240, 237, 230, 0.08)",
        backgroundColor: isActive
          ? `${accentColor}15`
          : isPast
            ? "rgba(0,0,0,0.15)"
            : "rgba(255,255,255,0.04)",
      }}
    >
      {/* Active indicator dot */}
      <View
        style={{
          width: 8,
          height: 8,
          borderRadius: 4,
          backgroundColor: isActive
            ? accentColor
            : isPast
              ? "rgba(74, 98, 116, 0.4)"
              : "rgba(240, 237, 230, 0.2)",
          marginRight: 14,
        }}
      />

      {/* Prayer Name */}
      <View style={{ flex: 1, flexDirection: "row", alignItems: "center" }}>
        <Text
          style={{
            fontSize: 20,
            fontWeight: isActive ? "700" : "400",
            color: isActive
              ? accentColor
              : isPast
                ? "rgba(74, 98, 116, 0.6)"
                : "#F0EDE6",
            letterSpacing: 0.5,
          }}
        >
          {prayer.name}
        </Text>
        {isJumat && (
          <View
            style={{
              marginLeft: 10,
              paddingHorizontal: 8,
              paddingVertical: 2,
              borderRadius: 4,
              borderWidth: 1,
              borderColor: `${accentColor}50`,
              backgroundColor: `${accentColor}15`,
            }}
          >
            <Text
              style={{
                fontSize: 10,
                color: accentColor,
                letterSpacing: 1,
                textTransform: "uppercase",
                opacity: 0.8,
              }}
            >
              Jumat Only
            </Text>
          </View>
        )}
      </View>

      {/* Prayer Time */}
      <Text
        style={{
          fontSize: 28,
          fontWeight: isActive ? "600" : "300",
          color: isActive
            ? accentColor
            : isPast
              ? "rgba(74, 98, 116, 0.5)"
              : "rgba(240, 237, 230, 0.85)",
          letterSpacing: 2,
          fontVariant: ["tabular-nums"],
        }}
      >
        {prayer.time}
      </Text>

      {/* Active arrow */}
      {isActive && (
        <View style={{ marginLeft: 12 }}>
          <Text style={{ fontSize: 16, color: accentColor, opacity: 0.8 }}>
            ›
          </Text>
        </View>
      )}
    </Animated.View>
  );
}
