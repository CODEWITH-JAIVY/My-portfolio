"use client";
import { useState } from "react";
import {
  Zap,
  Hammer,
  Wrench,
  LocateFixed,
  Check,
  Send,
  RotateCcw,
} from "lucide-react";

const trades = ["Electrician", "Carpenter", "Plumber"];
const icons = [Zap, Hammer, Wrench];
const workers = [
  [2, -1, 0],
  [-3, -2, 1],
  [1, 3, 2],
  [-4, 2, 0],
  [4, 4, 1],
  [6, 0, 2],
  [-1, -6, 2],
  [-6, -4, 0],
  [7, -5, 1],
  [-5, 7, 1],
  [0, 8, 0],
  [-8, 1, 2],
]
  .map(([x, y, job], i) => ({
    x,
    y,
    id: i + 1,
    trade: trades[job],
    Icon: icons[job],
    distance: Math.hypot(x, y),
  }))
  .sort((a, b) => a.distance - b.distance);
export function MapDemo() {
  const [radius, setRadius] = useState(5),
    [trade, setTrade] = useState("All trades"),
    [id, choose] = useState(1),
    [step, advance] = useState(0);
  const pool = workers.filter(
    (w) => trade === "All trades" || w.trade === trade,
  );
  const candidates = pool.filter(
    (w) => Math.abs(w.x) <= radius && Math.abs(w.y) <= radius,
  );
  const matches = candidates.filter((w) => w.distance <= radius);
  const selected = matches.find((w) => w.id === id) ?? matches[0];
  const pos = (n: number) => 200 + 18 * n;
  function reset() {
    setRadius(5);
    setTrade("All trades");
    choose(1);
    advance(0);
  }
  return (
    <div className="panel finder" id="worker-map">
      <div className="row">
        <span className="tag">Simulation · Synthetic locations & counts</span>
        <button onClick={reset}>
          <RotateCcw />
          Reset search
        </button>
      </div>
      <h3>Who can reach the job?</h3>
      <p>
        Choose a trade and change the radius. Select a nearby worker to simulate
        a job request.
      </p>
      <div className="finder-layout">
        <div>
          <div className="city">
            <svg
              viewBox="0 0 400 400"
              aria-label="Schematic city map. The customer is at the center."
              role="img"
            >
              <defs>
                <pattern
                  id="streets"
                  patternUnits="userSpaceOnUse"
                  width="70"
                  height="56"
                  patternTransform="rotate(-16)"
                >
                  <rect width="70" height="56" fill="#16232c" />
                  <path
                    d="M0 0H70M0 0V56M38 0V56M38 23H70"
                    stroke="#30424c"
                    strokeWidth="3"
                  />
                  <path d="M6 6H32V19H6ZM44 29H64V50H44Z" fill="#20313c" />
                </pattern>
              </defs>
              <rect width="400" height="400" fill="url(#streets)" />
              <path
                fill="#1b4038"
                d="M0 0H88L106 65L0 96ZM251 320L345 293L381 400H271Z"
              />
              <path
                d="M340 -10Q270 70 337 148T300 265Q207 300 171 415"
                stroke="#21526c"
                strokeWidth="24"
                fill="none"
              />
              <g fill="none" stroke="#415761" strokeWidth="7">
                <path d="M-5 229L410 110M79 -10L200 418M-5 310Q155 241 410 289M247 -10L260 125L369 410" />
              </g>
              <g fill="#a4bac4" fontSize="10" letterSpacing="1.5">
                <text x="18" y="28">
                  NORTH PARK
                </text>
                <text x="280" y="378">
                  SOUTH END
                </text>
              </g>
              <rect
                x={pos(-radius)}
                y={pos(-radius)}
                width={radius * 36}
                height={radius * 36}
                fill="none"
                stroke="#ffba61"
                strokeDasharray="5 5"
              />
              <circle
                cx="200"
                cy="200"
                r={radius * 18}
                fill="#62e6b5"
                fillOpacity=".09"
                stroke="#62e6b5"
                strokeWidth="1.7"
              />
              {selected && (
                <line
                  x1="200"
                  y1="200"
                  x2={pos(selected.x)}
                  y2={pos(selected.y)}
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray={step ? "" : "4 4"}
                />
              )}
              {pool
                .filter((w) => !matches.includes(w))
                .map((w) => (
                  <circle
                    key={w.id}
                    cx={pos(w.x)}
                    cy={pos(w.y)}
                    r="5"
                    fill={candidates.includes(w) ? "#ffba61" : "#8595a2"}
                    stroke="#101820"
                    strokeWidth="2"
                  />
                ))}
            </svg>
            <span className="customer" title="Customer">
              <LocateFixed />
            </span>
            {matches.map((w) => (
              <button
                key={w.id}
                className="worker-pin"
                style={{ left: pos(w.x) / 4 + "%", top: pos(w.y) / 4 + "%" }}
                aria-label={
                  w.trade + " " + w.id + ", " + w.distance.toFixed(1) + " km"
                }
                title={w.trade + " · " + w.distance.toFixed(1) + " km"}
                aria-pressed={selected.id === w.id}
                disabled={step > 0}
                onClick={() => choose(w.id)}
              >
                <w.Icon />
              </button>
            ))}
          </div>
          <div className="key">
            <span>◉ Customer</span>
            <span>● Nearby</span>
            <span>● Outside radius</span>
            <span>● Filtered out</span>
          </div>
        </div>
        <div className="controls">
          <label>
            Worker type
            <select
              disabled={step > 0}
              value={trade}
              onChange={(e) => {
                setTrade(e.target.value);
                choose(0);
              }}
            >
              {["All trades", ...trades].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <label>
            Search radius · {radius} km
            <input
              type="range"
              disabled={step > 0}
              min="1"
              max="9"
              value={radius}
              onChange={(e) => setRadius(+e.target.value)}
            />
          </label>
          <div className="counts">
            {[
              [pool.length, "Workers"],
              [candidates.length, "Candidates"],
              [matches.length, "Nearby"],
            ].map(([n, label]) => (
              <div key={label}>
                <b>{n}</b>
                {label}
              </div>
            ))}
          </div>
          <div aria-live="polite">
            {selected ? (
              <>
                <strong>
                  {selected.trade} #{selected.id} ·{" "}
                  {selected.distance.toFixed(1)} km
                </strong>
                <p>
                  {
                    [
                      "Selected on the map. You can pick another green marker.",
                      "Request sent. Waiting for the worker to respond.",
                      "Job accepted. The customer sees the updated status.",
                      "Job completed. Start a new search to try another trade.",
                    ][step]
                  }
                </p>
              </>
            ) : (
              <p>
                No workers in range. Increase the radius or choose another
                trade.
              </p>
            )}
          </div>
          <div className="actions">
            <button
              className="primary"
              disabled={!selected}
              onClick={() => (step === 3 ? reset() : advance(step + 1))}
            >
              {step === 0 ? <Send /> : step === 3 ? <RotateCcw /> : <Check />}
              {
                [
                  "Dispatch job",
                  "Simulate acceptance",
                  "Mark complete",
                  "New search",
                ][step]
              }
            </button>
          </div>
        </div>
      </div>
      <p className="filter-note">
        <strong>How filtering works here</strong> · The dashed box narrows{" "}
        {pool.length} simulated workers to {candidates.length} candidates. A
        distance check keeps {matches.length} inside the circle. This example
        illustrates the idea behind the search. No real job is sent.
      </p>
    </div>
  );
}
