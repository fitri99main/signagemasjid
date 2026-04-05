import React from "react";
import { View, Text } from "react-native";

interface HeaderBarProps {
  mosqueName: string;
  hijriDate: string;
  gregorianDate: string;
  clockTime: string;
  accentColor: string;
}

export default function HeaderBar({
  mosqueName,
  hijriDate,
  gregorianDate,
  clockTime,
  accentColor,
}: HeaderBarProps) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 32,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: "rgba(201, 168, 76, 0.15)",
        backgroundColor: "rgba(0, 0, 0, 0.25)",
      }}
    >
      {/* Mosque Name */}
      <View style={{ flex: 1 }}>
        <Text
          style={{
            fontSize: 28,
            fontWeight: "700",
            color: accentColor,
            letterSpacing: 1.5,
            textTransform: "uppercase",
          }}
        >
          {mosqueName}
        </Text>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginTop: 2,
            gap: 12,
          }}
        >
          <Text
            style={{
              fontSize: 14,
              color: "rgba(240, 237, 230, 0.6)",
              letterSpacing: 0.5,
            }}
          >
            {gregorianDate}
          </Text>
          <View
            style={{
              width: 4,
              height: 4,
              borderRadius: 2,
              backgroundColor: accentColor,
              opacity: 0.6,
            }}
          />
          <Text
            style={{
              fontSize: 14,
              color: "rgba(240, 237, 230, 0.6)",
              letterSpacing: 0.5,
            }}
          >
            {hijriDate}
          </Text>
        </View>
      </View>

      {/* Decorative center element */}
      <View style={{ alignItems: "center", paddingHorizontal: 24 }}>
        <View
          style={{
            width: 40,
            height: 2,
            backgroundColor: accentColor,
            opacity: 0.4,
          }}
        />
        <View
          style={{
            width: 8,
            height: 8,
            borderRadius: 4,
            backgroundColor: accentColor,
            marginVertical: 4,
            opacity: 0.7,
          }}
        />
        <View
          style={{
            width: 40,
            height: 2,
            backgroundColor: accentColor,
            opacity: 0.4,
          }}
        />
      </View>

      {/* Live Clock */}
      <View style={{ alignItems: "flex-end", flex: 1 }}>
        <Text
          style={{
            fontSize: 48,
            fontWeight: "300",
            color: "#F0EDE6",
            letterSpacing: 4,
            fontVariant: ["tabular-nums"],
          }}
        >
          {clockTime}
        </Text>
      </View>
    </View>
  );
}
