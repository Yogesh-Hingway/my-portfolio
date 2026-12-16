import { bandOf } from "./air";
import snapshot from "./india-stations.json";

const WIDTH = 800;
const HEIGHT = 900;
const SCALE = 32;
const x = (lon: number) => (lon - 68.5) * SCALE * 0.927; // 0.927 = cos(22°), central India
const y = (lat: number) => (36 - lat) * SCALE;

const indore = { left: `${(x(75.86) / WIDTH) * 100}%`, top: `${(y(22.72) / HEIGHT) * 100}%` };

// One path per band and size: 600 dots cost a few KB this way instead of 600 elements.
const paths = new Map<string, { band: number; size: number; d: string }>();
export const stationsPerBand = [0, 0, 0, 0, 0, 0];
for (const [lon, lat, naqi] of snapshot.stations) {
  const band = bandOf(naqi);
  const size = 5 + Math.round(Math.min(naqi, 500) / 25);
  const key = `${band}-${size}`;
  const path = paths.get(key) ?? { band, size, d: "" };
  path.d += `M${x(lon).toFixed(0)} ${y(lat).toFixed(0)}h0`;
  paths.set(key, path);
  stationsPerBand[band] += 1;
}

export const snapshotDate = snapshot.takenAt;

export function IndiaMap({ naqi, band }: { naqi: number; band: string }) {
  return (
    <figure className="map">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={`Map of India drawn with ${snapshot.stations.length} air-quality stations. Dots are largest across the northern plains, where the air is worst.`}
      >
        {[...paths.values()].map((path) => (
          <path key={`${path.band}-${path.size}`} data-band={path.band} strokeWidth={path.size} d={path.d} />
        ))}
      </svg>
      <figcaption className="pin" style={indore}>
        <span lang="hi">इंदौर</span>
        <span>Indore</span>
        <strong>{naqi}</strong>
        <span className="sr-only">National Air Quality Index, {band}</span>
      </figcaption>
    </figure>
  );
}
