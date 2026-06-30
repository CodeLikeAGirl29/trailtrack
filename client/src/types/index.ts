export type ActivityType = "HIKE" | "RUN" | "RIDE";

export interface Activity {
  id: string;
  type: ActivityType;
  title: string;
  date: string;
  distanceKm: number;
  durationMin: number;
  elevationGainM?: number | null;
  notes?: string | null;
}

export interface User {
  id: string;
  email: string;
  name: string;
}

export interface StatsSummary {
  totalDistanceKm: number;
  totalDurationMin: number;
  totalElevationGainM: number;
  activityCount: number;
}
