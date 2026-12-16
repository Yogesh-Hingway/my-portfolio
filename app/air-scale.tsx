"use client";

import { useState } from "react";
import { bands } from "./air";

export function AirScale({ stations }: { stations: number[] }) {
  const [shown, setShown] = useState<number | null>(null);
  const total = stations.reduce((sum, count) => sum + count, 0);

  const show = (band: number | null) => {
    const main = document.querySelector("main");
    if (!main) return;
    if (band === null) delete main.dataset.highlight;
    else main.dataset.highlight = String(band);
    setShown(band);
  };

  return (
    <div className="scale">
      <p className="scale-note" aria-live="polite">
        {shown === null ? (
          "Each dot is a station. Pick a level to find its stations on the map."
        ) : (
          <>
            {stations[shown]} of {total} Indian stations were in the {bands[shown].name.toLowerCase()} range.{" "}
            <button type="button" onClick={() => show(null)}>
              Show all
            </button>
          </>
        )}
      </p>
      <div className="scale-bands" role="group" aria-label="National Air Quality Index levels">
        {bands.map((band, index) => (
          <button
            type="button"
            key={band.name}
            data-band={index}
            aria-pressed={shown === index}
            onClick={() => show(shown === index ? null : index)}
          >
            <b>{band.name}</b>
            <span>
              {band.from}–{band.to}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
