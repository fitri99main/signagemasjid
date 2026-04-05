import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";

interface PinGateProps {
  correctPin: string;
  onSuccess: () => void;
  onCancel: () => void;
  accentColor: string;
}

export default function PinGate({
  correctPin,
  onSuccess,
  onCancel,
  accentColor,
}: PinGateProps) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);

  const handlePress = (digit: string) => {
    if (pin.length >= 6) return;
    const newPin = pin + digit;
    setPin(newPin);
    setError(false);

    if (newPin.length === correctPin.length) {
      if (newPin === correctPin) {
        onSuccess();
      } else {
        setError(true);
        setTimeout(() => {
          setPin("");
          setError(false);
        }, 800);
      }
    }
  };

  const handleDelete = () => {
    setPin(pin.slice(0, -1));
    setError(false);
  };

  return (
    <View
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(10, 15, 30, 0.98)",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 150,
      }}
    >
      <View style={{ alignItems: "center", width: 300 }}>
        <Text
          style={{
            fontSize: 14,
            color: "rgba(240, 237, 230, 0.4)",
            letterSpacing: 4,
            textTransform: "uppercase",
            marginBottom: 12,
          }}
        >
          Admin Access
        </Text>
        <Text
          style={{
            fontSize: 24,
            fontWeight: "700",
            color: accentColor,
            letterSpacing: 2,
            marginBottom: 32,
          }}
        >
          Enter PIN
        </Text>

        {/* PIN dots */}
        <View
          style={{
            flexDirection: "row",
            gap: 12,
            marginBottom: 32,
          }}
        >
          {Array.from({ length: correctPin.length }).map((_, i) => (
            <View
              key={i}
              style={{
                width: 14,
                height: 14,
                borderRadius: 7,
                backgroundColor:
                  i < pin.length
                    ? error
                      ? "#FF4444"
                      : accentColor
                    : "rgba(240, 237, 230, 0.2)",
                borderWidth: 1,
                borderColor:
                  i < pin.length
                    ? error
                      ? "#FF4444"
                      : accentColor
                    : "rgba(240, 237, 230, 0.3)",
              }}
            />
          ))}
        </View>

        {error && (
          <Text
            style={{
              fontSize: 13,
              color: "#FF6B6B",
              marginBottom: 16,
              letterSpacing: 1,
            }}
          >
            Incorrect PIN
          </Text>
        )}

        {/* Numpad */}
        <View style={{ gap: 12 }}>
          {[
            ["1", "2", "3"],
            ["4", "5", "6"],
            ["7", "8", "9"],
            ["", "0", "⌫"],
          ].map((row, ri) => (
            <View key={ri} style={{ flexDirection: "row", gap: 12 }}>
              {row.map((digit, di) => (
                <TouchableOpacity
                  key={di}
                  onPress={() => {
                    if (digit === "⌫") handleDelete();
                    else if (digit !== "") handlePress(digit);
                  }}
                  disabled={digit === ""}
                  style={{
                    width: 80,
                    height: 64,
                    borderRadius: 8,
                    borderWidth: 1,
                    borderColor:
                      digit === ""
                        ? "transparent"
                        : "rgba(240, 237, 230, 0.15)",
                    backgroundColor:
                      digit === "" ? "transparent" : "rgba(255,255,255,0.05)",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Text
                    style={{
                      fontSize: 24,
                      color: digit === "⌫" ? accentColor : "#F0EDE6",
                      fontWeight: "400",
                    }}
                  >
                    {digit}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          ))}
        </View>

        {/* Cancel */}
        <TouchableOpacity
          onPress={onCancel}
          style={{
            marginTop: 28,
            paddingVertical: 12,
            paddingHorizontal: 32,
          }}
        >
          <Text
            style={{
              color: "rgba(240, 237, 230, 0.4)",
              fontSize: 14,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            Cancel
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
