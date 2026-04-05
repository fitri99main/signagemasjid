import { TimeOfDay, PrayerTime, PrayerState } from "@/types";
import { PRAYER_TIMES_MOCK } from "@/constants/masjidConfig";

export function getTimeOfDay(hour: number): TimeOfDay {
  if (hour >= 0 && hour < 5) return "pre-subuh";
  if (hour >= 5 && hour < 12) return "morning";
  if (hour >= 12 && hour < 15) return "afternoon";
  if (hour >= 15 && hour < 18) return "evening";
  return "night";
}

export function getThemeColors(timeOfDay: TimeOfDay) {
  switch (timeOfDay) {
    case "pre-subuh":
      return {
        bg1: "#0A0E1A",
        bg2: "#111827",
        accent: "#6B7FD7",
        glow: "rgba(107, 127, 215, 0.3)",
      };
    case "morning":
      return {
        bg1: "#0D1F2D",
        bg2: "#1A2F3F",
        accent: "#C9A84C",
        glow: "rgba(201, 168, 76, 0.3)",
      };
    case "afternoon":
      return {
        bg1: "#0A1628",
        bg2: "#0D2137",
        accent: "#4AADCA",
        glow: "rgba(74, 173, 202, 0.3)",
      };
    case "evening":
      return {
        bg1: "#1A0F0A",
        bg2: "#2A1810",
        accent: "#E8844A",
        glow: "rgba(232, 132, 74, 0.3)",
      };
    case "night":
    default:
      return {
        bg1: "#0D1F2D",
        bg2: "#111827",
        accent: "#C9A84C",
        glow: "rgba(201, 168, 76, 0.3)",
      };
  }
}

export function parseTimeToMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

export function formatTime(date: Date): string {
  const h = date.getHours().toString().padStart(2, "0");
  const m = date.getMinutes().toString().padStart(2, "0");
  const s = date.getSeconds().toString().padStart(2, "0");
  return `${h}:${m}:${s}`;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString("en-MY", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function getHijriDate(date: Date): string {
  try {
    return date.toLocaleDateString("ar-SA-u-ca-islamic", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return "٢٦ محرم ١٤٤٦";
  }
}

export function getPrayerTimes(): PrayerTime[] {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const isJumat = now.getDay() === 5; // Friday

  const prayers = [
    { name: "Subuh", time: PRAYER_TIMES_MOCK.Subuh },
    { name: "Dzuhur", time: PRAYER_TIMES_MOCK.Dzuhur },
    { name: "Ashar", time: PRAYER_TIMES_MOCK.Ashar },
    { name: "Maghrib", time: PRAYER_TIMES_MOCK.Maghrib },
    { name: "Isya", time: PRAYER_TIMES_MOCK.Isya },
  ];

  // Determine states
  let activePrayerIndex = -1;

  for (let i = 0; i < prayers.length; i++) {
    const prayerMinutes = parseTimeToMinutes(prayers[i].time);
    const nextPrayerMinutes =
      i < prayers.length - 1
        ? parseTimeToMinutes(prayers[i + 1].time)
        : 24 * 60;

    if (
      currentMinutes >= prayerMinutes &&
      currentMinutes < nextPrayerMinutes
    ) {
      activePrayerIndex = i;
      break;
    }
  }

  const result: PrayerTime[] = prayers.map((p, i) => {
    let state: PrayerState;
    if (i < activePrayerIndex) {
      state = "past";
    } else if (i === activePrayerIndex) {
      state = "active";
    } else {
      state = "upcoming";
    }

    return { name: p.name, time: p.time, state };
  });

  // Add Jumat if Friday
  if (isJumat) {
    const jumatMinutes = parseTimeToMinutes(PRAYER_TIMES_MOCK.Jumat);
    let jumatState: PrayerState =
      currentMinutes > jumatMinutes ? "past" : "upcoming";
    result.splice(1, 0, {
      name: "Jumat",
      time: PRAYER_TIMES_MOCK.Jumat,
      state: jumatState,
      isJumat: true,
    });
  } else {
    result.splice(1, 0, {
      name: "Jumat",
      time: PRAYER_TIMES_MOCK.Jumat,
      state: "upcoming",
      isJumat: true,
    });
  }

  return result;
}

export function getNextPrayer(prayerTimes: PrayerTime[]): {
  name: string;
  time: string;
  remainingSeconds: number;
} | null {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const currentSeconds = now.getSeconds();

  const mainPrayers = prayerTimes.filter((p) => p.name !== "Jumat");

  for (const prayer of mainPrayers) {
    const prayerMinutes = parseTimeToMinutes(prayer.time);
    if (prayerMinutes > currentMinutes) {
      const remainingMinutes = prayerMinutes - currentMinutes;
      const remainingSeconds = remainingMinutes * 60 - currentSeconds;
      return {
        name: prayer.name,
        time: prayer.time,
        remainingSeconds,
      };
    }
  }

  // Next day Subuh
  const subuh = mainPrayers[0];
  const subuhMinutes = parseTimeToMinutes(subuh.time);
  const minutesUntilMidnight = 24 * 60 - currentMinutes;
  const remainingSeconds =
    (minutesUntilMidnight + subuhMinutes) * 60 - currentSeconds;
  return {
    name: "Subuh",
    time: subuh.time,
    remainingSeconds,
  };
}

export function formatCountdown(totalSeconds: number): {
  hours: string;
  minutes: string;
  seconds: string;
} {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return {
    hours: h.toString().padStart(2, "0"),
    minutes: m.toString().padStart(2, "0"),
    seconds: s.toString().padStart(2, "0"),
  };
}
