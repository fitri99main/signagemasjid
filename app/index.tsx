import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  StatusBar,
  TouchableOpacity,
} from "react-native";
import HeaderBar from "@/components/HeaderBar";
import CountdownPanel from "@/components/CountdownPanel";
import PrayerGrid from "@/components/PrayerGrid";
import AnnouncementTicker from "@/components/AnnouncementTicker";
import IqamahOverlay from "@/components/IqamahOverlay";
import AdminConfig from "@/components/AdminConfig";
import PinGate from "@/components/PinGate";
import AmbientBackground from "@/components/AmbientBackground";
import {
  getTimeOfDay,
  getThemeColors,
  getPrayerTimes,
  getNextPrayer,
  formatCountdown,
  formatTime,
  formatDate,
  getHijriDate,
  parseTimeToMinutes,
} from "@/utils/prayerUtils";
import { MASJID_CONFIG, ANNOUNCEMENTS } from "@/constants/masjidConfig";
import { MasjidConfig, Announcement, PrayerTime } from "@/types";

type Screen = "main" | "pin" | "admin";

interface IqamahState {
  active: boolean;
  prayerName: string;
  remainingSeconds: number;
}

export default function HomeScreen() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [prayerTimes, setPrayerTimes] = useState<PrayerTime[]>([]);
  const [config, setConfig] = useState<MasjidConfig>(MASJID_CONFIG);
  const [announcements, setAnnouncements] =
    useState<Announcement[]>(ANNOUNCEMENTS);
  const [screen, setScreen] = useState<Screen>("main");
  const [iqamah, setIqamah] = useState<IqamahState>({
    active: false,
    prayerName: "",
    remainingSeconds: 0,
  });
  const longPressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const iqamahTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const triggeredAdhanRef = useRef<Set<string>>(new Set());
  const prayerTimesRef = useRef<PrayerTime[]>([]);
  const configRef = useRef<MasjidConfig>(MASJID_CONFIG);

  // Keep refs in sync
  useEffect(() => {
    prayerTimesRef.current = prayerTimes;
  }, [prayerTimes]);

  useEffect(() => {
    configRef.current = config;
  }, [config]);

  // Compute derived state
  const hour = currentTime.getHours();
  const timeOfDay = getTimeOfDay(hour);
  const theme = getThemeColors(timeOfDay);
  const clockStr = formatTime(currentTime);
  const gregorianDate = formatDate(currentTime);
  const hijriDate = getHijriDate(currentTime);

  const nextPrayer =
    prayerTimes.length > 0 ? getNextPrayer(prayerTimes) : null;
  const countdown = nextPrayer
    ? formatCountdown(Math.max(0, nextPrayer.remainingSeconds))
    : { hours: "00", minutes: "00", seconds: "00" };

  // Initialize prayer times
  useEffect(() => {
    setPrayerTimes(getPrayerTimes());
  }, []);

  // Main clock tick
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);

      // Refresh prayer times at midnight
      if (
        now.getHours() === 0 &&
        now.getMinutes() === 0 &&
        now.getSeconds() === 0
      ) {
        setPrayerTimes(getPrayerTimes());
        triggeredAdhanRef.current.clear();
      }

      // Check prayer times every second
      const currentMinutes = now.getHours() * 60 + now.getMinutes();
      const currentSec = now.getSeconds();

      prayerTimesRef.current.forEach((prayer) => {
        if (prayer.name === "Jumat") return;
        const prayerMinutes = parseTimeToMinutes(prayer.time);
        const key = `${prayer.name}-${now.toDateString()}`;

        if (
          currentMinutes === prayerMinutes &&
          currentSec === 0 &&
          !triggeredAdhanRef.current.has(key)
        ) {
          triggeredAdhanRef.current.add(key);
          const iqamahOffset =
            configRef.current.iqamahOffsets[prayer.name] || 10;
          startIqamah(prayer.name, iqamahOffset * 60);
        }
      });

      // Refresh prayer states every minute
      if (currentSec === 0) {
        setPrayerTimes(getPrayerTimes());
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const startIqamah = (prayerName: string, totalSeconds: number) => {
    setIqamah({ active: true, prayerName, remainingSeconds: totalSeconds });

    if (iqamahTimer.current) clearInterval(iqamahTimer.current);
    iqamahTimer.current = setInterval(() => {
      setIqamah((prev) => {
        if (prev.remainingSeconds <= 0) {
          if (iqamahTimer.current) clearInterval(iqamahTimer.current);
          return prev;
        }
        return { ...prev, remainingSeconds: prev.remainingSeconds - 1 };
      });
    }, 1000);
  };

  const handleLongPressStart = () => {
    longPressTimer.current = setTimeout(() => {
      setScreen("pin");
    }, 3000);
  };

  const handleLongPressEnd = () => {
    if (longPressTimer.current) clearTimeout(longPressTimer.current);
  };

  const handlePinSuccess = () => {
    setScreen("admin");
  };

  const handleAdminSave = (
    newConfig: MasjidConfig,
    newAnnouncements: Announcement[]
  ) => {
    setConfig(newConfig);
    setAnnouncements(newAnnouncements);
    setScreen("main");
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.bg1 }}>
      <StatusBar hidden />

      {/* Ambient Background */}
      <AmbientBackground
        bg1={theme.bg1}
        bg2={theme.bg2}
        accentColor={theme.accent}
      />

      {/* Main Layout */}
      <View style={{ flex: 1, zIndex: 1 }}>
        {/* Header */}
        <HeaderBar
          mosqueName={config.name}
          hijriDate={hijriDate}
          gregorianDate={gregorianDate}
          clockTime={clockStr}
          accentColor={theme.accent}
        />

        {/* Body: Left + Divider + Right */}
        <View style={{ flex: 1, flexDirection: "row" }}>
          {/* Left Panel — Countdown */}
          <View style={{ flex: 1, position: "relative" }}>
            {nextPrayer ? (
              <CountdownPanel
                nextPrayerName={nextPrayer.name}
                hours={countdown.hours}
                minutes={countdown.minutes}
                seconds={countdown.seconds}
                accentColor={theme.accent}
                glowColor={theme.glow}
              />
            ) : (
              <View
                style={{
                  flex: 1,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Text
                  style={{
                    fontSize: 18,
                    color: "rgba(240,237,230,0.4)",
                    letterSpacing: 2,
                  }}
                >
                  Loading...
                </Text>
              </View>
            )}

            {/* Hidden long-press zone (bottom-left corner) */}
            <TouchableOpacity
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                width: 80,
                height: 80,
                zIndex: 10,
              }}
              onPressIn={handleLongPressStart}
              onPressOut={handleLongPressEnd}
              activeOpacity={1}
            />
          </View>

          {/* Vertical Divider */}
          <View
            style={{
              width: 1,
              backgroundColor: `${theme.accent}20`,
              marginVertical: 16,
            }}
          />

          {/* Right Panel — Prayer Grid */}
          <View style={{ width: 380 }}>
            <PrayerGrid
              prayerTimes={prayerTimes}
              accentColor={theme.accent}
            />
          </View>
        </View>

        {/* Bottom Announcements */}
        <AnnouncementTicker
          announcements={announcements}
          accentColor={theme.accent}
        />
      </View>

      {/* Iqamah Overlay */}
      {iqamah.active && (
        <IqamahOverlay
          prayerName={iqamah.prayerName}
          remainingSeconds={iqamah.remainingSeconds}
          accentColor={theme.accent}
          onFinish={() =>
            setIqamah({ active: false, prayerName: "", remainingSeconds: 0 })
          }
        />
      )}

      {/* PIN Gate */}
      {screen === "pin" && (
        <PinGate
          correctPin={config.adminPin}
          onSuccess={handlePinSuccess}
          onCancel={() => setScreen("main")}
          accentColor={theme.accent}
        />
      )}

      {/* Admin Config */}
      {screen === "admin" && (
        <AdminConfig
          config={config}
          announcements={announcements}
          onSave={handleAdminSave}
          onClose={() => setScreen("main")}
          accentColor={theme.accent}
        />
      )}
    </View>
  );
}
