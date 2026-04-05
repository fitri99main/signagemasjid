export type PrayerName =
  | "Subuh"
  | "Dzuhur"
  | "Ashar"
  | "Maghrib"
  | "Isya"
  | "Jumat";

export type PrayerState = "past" | "active" | "upcoming";

export interface PrayerTime {
  name: PrayerName | string;
  time: string;
  state: PrayerState;
  isJumat?: boolean;
}

export interface Announcement {
  id: string;
  title: string;
  message: string;
}

export type TimeOfDay =
  | "pre-subuh"
  | "morning"
  | "afternoon"
  | "evening"
  | "night";

export interface MasjidConfig {
  name: string;
  city: string;
  country: string;
  adminPin: string;
  iqamahOffsets: Record<string, number>;
}
