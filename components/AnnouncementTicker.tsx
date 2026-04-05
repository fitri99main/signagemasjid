import React, { useState, useEffect, useRef } from "react";
import { View, Text, Animated } from "react-native";
import { Announcement } from "@/types";

interface AnnouncementTickerProps {
  announcements: Announcement[];
  accentColor: string;
}

export default function AnnouncementTicker({
  announcements,
  accentColor,
}: AnnouncementTickerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (announcements.length === 0) return;

    const interval = setInterval(() => {
      // Fade out
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: -20,
          duration: 600,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setCurrentIndex((prev) => (prev + 1) % announcements.length);
        slideAnim.setValue(20);
        // Fade in
        Animated.parallel([
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 600,
            useNativeDriver: true,
          }),
          Animated.timing(slideAnim, {
            toValue: 0,
            duration: 600,
            useNativeDriver: true,
          }),
        ]).start();
      });
    }, 9000);

    return () => clearInterval(interval);
  }, [announcements.length]);

  if (announcements.length === 0) return null;

  const current = announcements[currentIndex];

  return (
    <View
      style={{
        borderTopWidth: 1,
        borderTopColor: "rgba(201, 168, 76, 0.15)",
        backgroundColor: "rgba(0, 0, 0, 0.3)",
        paddingHorizontal: 32,
        paddingVertical: 16,
        flexDirection: "row",
        alignItems: "center",
        minHeight: 80,
      }}
    >
      {/* Label */}
      <View
        style={{
          paddingHorizontal: 14,
          paddingVertical: 6,
          borderWidth: 1,
          borderColor: `${accentColor}60`,
          borderRadius: 4,
          backgroundColor: `${accentColor}15`,
          marginRight: 24,
          flexShrink: 0,
        }}
      >
        <Text
          style={{
            fontSize: 11,
            color: accentColor,
            letterSpacing: 2,
            textTransform: "uppercase",
            fontWeight: "600",
          }}
        >
          Announcement
        </Text>
      </View>

      {/* Divider */}
      <View
        style={{
          width: 1,
          height: 40,
          backgroundColor: `${accentColor}30`,
          marginRight: 24,
          flexShrink: 0,
        }}
      />

      {/* Announcement Content */}
      <Animated.View
        style={{
          flex: 1,
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        }}
      >
        <Text
          style={{
            fontSize: 16,
            fontWeight: "600",
            color: accentColor,
            letterSpacing: 0.5,
            marginBottom: 4,
          }}
        >
          {current.title}
        </Text>
        <Text
          style={{
            fontSize: 15,
            color: "rgba(240, 237, 230, 0.75)",
            letterSpacing: 0.3,
            lineHeight: 22,
          }}
          numberOfLines={2}
        >
          {current.message}
        </Text>
      </Animated.View>

      {/* Pagination dots */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginLeft: 24,
          gap: 6,
          flexShrink: 0,
        }}
      >
        {announcements.map((_, i) => (
          <View
            key={i}
            style={{
              width: i === currentIndex ? 20 : 6,
              height: 6,
              borderRadius: 3,
              backgroundColor: i === currentIndex ? accentColor : `${accentColor}40`,
            }}
          />
        ))}
      </View>
    </View>
  );
}
