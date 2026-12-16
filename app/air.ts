// India's National AQI bands (CPCB).
export const bands = [
  { name: "Good", from: 0, to: 50 },
  { name: "Satisfactory", from: 51, to: 100 },
  { name: "Moderate", from: 101, to: 200 },
  { name: "Poor", from: 201, to: 300 },
  { name: "Very poor", from: 301, to: 400 },
  { name: "Severe", from: 401, to: 500 },
];

export type Reading = { place: string; naqi: number; at: string };

export function bandOf(naqi: number) {
  const index = bands.findIndex((band) => naqi <= band.to);
  return index === -1 ? bands.length - 1 : index;
}

export function median(values: number[]) {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return Math.round(sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2);
}

// Keeps Indore stations measured within three hours of the newest one, so the readings are comparable.
export function parseIndore(rows: unknown): Reading[] {
  if (!Array.isArray(rows)) return [];
  const readings: Reading[] = rows
    .filter(
      (row) =>
        typeof row?.slug === "string" &&
        row.slug.startsWith("india/indore") &&
        typeof row.city === "string" &&
        row.aqi_standard === "NAQI" &&
        Number.isFinite(row.aqi_display) &&
        row.aqi_display >= 0 &&
        Number.isFinite(Date.parse(row.freshness)),
    )
    .map((row) => ({ place: row.city, naqi: Math.round(row.aqi_display), at: row.freshness }));
  const newest = Math.max(...readings.map((reading) => Date.parse(reading.at)));
  return readings
    .filter((reading) => newest - Date.parse(reading.at) <= 3 * 60 * 60 * 1000)
    .sort((a, b) => a.naqi - b.naqi);
}

// Real readings from 16 December 2026, shown with that date when the platform can't be reached.
const lastKnown: Reading[] = [
  { place: "Regional Park", naqi: 42, at: "2026-12-16T02:15:00Z" },
  { place: "Maguda Nagar", naqi: 66, at: "2026-12-16T01:45:00Z" },
  { place: "Airport Area", naqi: 70, at: "2026-12-16T01:45:00Z" },
  { place: "Residency Area", naqi: 111, at: "2026-12-16T02:30:00Z" },
  { place: "Chhoti Gwaltoli", naqi: 120, at: "2026-12-16T02:00:00Z" },
];

export async function getIndore(): Promise<Reading[]> {
  try {
    const response = await fetch("https://129-225-94-221.sslip.io/api/v2/search?q=indore", {
      next: { revalidate: 1800 },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`AQI platform answered ${response.status}`);
    const readings = parseIndore(await response.json());
    if (readings.length < 3) throw new Error("Too few Indore readings");
    return readings;
  } catch (error) {
    console.error("Using the last known Indore readings", error);
    return lastKnown;
  }
}
