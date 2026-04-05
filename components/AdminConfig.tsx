import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { MasjidConfig, Announcement } from "@/types";

interface AdminConfigProps {
  config: MasjidConfig;
  announcements: Announcement[];
  onSave: (config: MasjidConfig, announcements: Announcement[]) => void;
  onClose: () => void;
  accentColor: string;
}

export default function AdminConfig({
  config,
  announcements,
  onSave,
  onClose,
  accentColor,
}: AdminConfigProps) {
  const [localConfig, setLocalConfig] = useState<MasjidConfig>({ ...config });
  const [localAnnouncements, setLocalAnnouncements] = useState<Announcement[]>(
    [...announcements]
  );

  return (
    <View
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(10, 15, 30, 0.98)",
        zIndex: 200,
      }}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 40 }}>
          {/* Header */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 40,
            }}
          >
            <View>
              <Text
                style={{
                  fontSize: 28,
                  fontWeight: "700",
                  color: accentColor,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                }}
              >
                Admin Settings
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  color: "rgba(240, 237, 230, 0.4)",
                  marginTop: 4,
                  letterSpacing: 1,
                }}
              >
                Configure mosque display settings
              </Text>
            </View>
            <TouchableOpacity
              onPress={onClose}
              style={{
                paddingHorizontal: 20,
                paddingVertical: 10,
                borderWidth: 1,
                borderColor: "rgba(240, 237, 230, 0.2)",
                borderRadius: 6,
              }}
            >
              <Text
                style={{ color: "rgba(240, 237, 230, 0.6)", fontSize: 14 }}
              >
                Cancel
              </Text>
            </TouchableOpacity>
          </View>

          {/* Section: Mosque Info */}
          <SectionTitle title="Mosque Information" accentColor={accentColor} />
          <ConfigInput
            label="Mosque Name"
            value={localConfig.name}
            onChangeText={(v) => setLocalConfig({ ...localConfig, name: v })}
            accentColor={accentColor}
          />
          <ConfigInput
            label="City"
            value={localConfig.city}
            onChangeText={(v) => setLocalConfig({ ...localConfig, city: v })}
            accentColor={accentColor}
          />
          <ConfigInput
            label="Country"
            value={localConfig.country}
            onChangeText={(v) =>
              setLocalConfig({ ...localConfig, country: v })
            }
            accentColor={accentColor}
          />

          {/* Section: Iqamah Offsets */}
          <SectionTitle title="Iqamah Offsets (minutes)" accentColor={accentColor} />
          {Object.entries(localConfig.iqamahOffsets).map(([prayer, offset]) => (
            <ConfigInput
              key={prayer}
              label={prayer}
              value={String(offset)}
              onChangeText={(v) =>
                setLocalConfig({
                  ...localConfig,
                  iqamahOffsets: {
                    ...localConfig.iqamahOffsets,
                    [prayer]: parseInt(v) || 0,
                  },
                })
              }
              keyboardType="numeric"
              accentColor={accentColor}
            />
          ))}

          {/* Section: Announcements */}
          <SectionTitle title="Announcements" accentColor={accentColor} />
          {localAnnouncements.map((ann, index) => (
            <View
              key={ann.id}
              style={{
                marginBottom: 16,
                padding: 16,
                borderWidth: 1,
                borderColor: "rgba(240, 237, 230, 0.1)",
                borderRadius: 8,
                backgroundColor: "rgba(255,255,255,0.03)",
              }}
            >
              <ConfigInput
                label="Title"
                value={ann.title}
                onChangeText={(v) => {
                  const updated = [...localAnnouncements];
                  updated[index] = { ...ann, title: v };
                  setLocalAnnouncements(updated);
                }}
                accentColor={accentColor}
              />
              <ConfigInput
                label="Message"
                value={ann.message}
                onChangeText={(v) => {
                  const updated = [...localAnnouncements];
                  updated[index] = { ...ann, message: v };
                  setLocalAnnouncements(updated);
                }}
                multiline
                accentColor={accentColor}
              />
              <TouchableOpacity
                onPress={() => {
                  setLocalAnnouncements(
                    localAnnouncements.filter((_, i) => i !== index)
                  );
                }}
                style={{ alignSelf: "flex-end", marginTop: 4 }}
              >
                <Text
                  style={{
                    color: "rgba(255, 80, 80, 0.7)",
                    fontSize: 13,
                    letterSpacing: 1,
                  }}
                >
                  Remove
                </Text>
              </TouchableOpacity>
            </View>
          ))}

          <TouchableOpacity
            onPress={() => {
              setLocalAnnouncements([
                ...localAnnouncements,
                {
                  id: Date.now().toString(),
                  title: "New Announcement",
                  message: "Enter message here",
                },
              ]);
            }}
            style={{
              padding: 14,
              borderWidth: 1,
              borderColor: `${accentColor}40`,
              borderRadius: 6,
              borderStyle: "dashed",
              alignItems: "center",
              marginBottom: 40,
            }}
          >
            <Text
              style={{ color: accentColor, fontSize: 14, letterSpacing: 1 }}
            >
              + Add Announcement
            </Text>
          </TouchableOpacity>

          {/* Save Button */}
          <TouchableOpacity
            onPress={() => onSave(localConfig, localAnnouncements)}
            style={{
              paddingVertical: 18,
              borderRadius: 8,
              backgroundColor: accentColor,
              alignItems: "center",
              marginBottom: 40,
            }}
          >
            <Text
              style={{
                fontSize: 16,
                fontWeight: "700",
                color: "#0D1F2D",
                letterSpacing: 2,
                textTransform: "uppercase",
              }}
            >
              Save & Apply
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

function SectionTitle({
  title,
  accentColor,
}: {
  title: string;
  accentColor: string;
}) {
  return (
    <View style={{ marginTop: 32, marginBottom: 16 }}>
      <Text
        style={{
          fontSize: 12,
          color: accentColor,
          letterSpacing: 3,
          textTransform: "uppercase",
          fontWeight: "600",
        }}
      >
        {title}
      </Text>
      <View
        style={{
          height: 1,
          backgroundColor: `${accentColor}30`,
          marginTop: 8,
        }}
      />
    </View>
  );
}

function ConfigInput({
  label,
  value,
  onChangeText,
  keyboardType,
  multiline,
  accentColor,
}: {
  label: string;
  value: string;
  onChangeText: (v: string) => void;
  keyboardType?: any;
  multiline?: boolean;
  accentColor: string;
}) {
  return (
    <View style={{ marginBottom: 16 }}>
      <Text
        style={{
          fontSize: 12,
          color: "rgba(240, 237, 230, 0.5)",
          letterSpacing: 1.5,
          textTransform: "uppercase",
          marginBottom: 6,
        }}
      >
        {label}
      </Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        multiline={multiline}
        numberOfLines={multiline ? 3 : 1}
        style={{
          paddingHorizontal: 14,
          paddingVertical: 12,
          borderWidth: 1,
          borderColor: "rgba(240, 237, 230, 0.15)",
          borderRadius: 6,
          color: "#F0EDE6",
          fontSize: 16,
          backgroundColor: "rgba(255,255,255,0.04)",
          minHeight: multiline ? 80 : undefined,
          textAlignVertical: multiline ? "top" : "auto",
        }}
        placeholderTextColor="rgba(240,237,230,0.3)"
      />
    </View>
  );
}
