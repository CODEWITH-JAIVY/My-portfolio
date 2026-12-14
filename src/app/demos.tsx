"use client";
import { useState, useEffect } from "react";
import {
  Play,
  StepForward,
  RotateCcw,
  Armchair,
  UserRound,
} from "lucide-react";
import { race } from "../lib/race";
export function Booking() {
  const [safe, mode] = useState(true),
    [step, set] = useState(0),
    [running, run] = useState(false),
    [seat, pick] = useState("A7");
  function reset() {
    run(false);
    set(0);
  }
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(
      () => {
        set(step + 1);
        if (step === 3) run(false);
      },
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 90 : 800,
    );
    return () => clearTimeout(timer);
  }, [step, running]);
  const status = race(safe, step);
  return (
    <div className="panel booking" id="demo">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <span className="tag">Interactive simulation</span>
        <div className="switch">
          {["Protected", "Unprotected"].map((label, i) => (
            <button
              key={label}
              aria-pressed={safe === !i}
              onClick={() => {
                mode(!i);
                reset();
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="pair">
        <div>
          <div className="screen">SCREEN</div>
          {["A", "B", "C"].map((row) => (
            <div className="seats" key={row}>
              {Array.from({ length: 8 }, (_, i) => row + (i + 1)).map((id) => (
                <button
                  key={id}
                  disabled={running}
                  aria-pressed={seat === id}
                  onClick={() => {
                    pick(id);
                    reset();
                  }}
                >
                  <Armchair size={19} />
                  {id}
                </button>
              ))}
            </div>
          ))}
          <p className="text-center mt-4">
            {step === 4
              ? seat + " booked"
              : "Select a seat · " + seat + " selected"}
          </p>
        </div>
        <div>
          <h3>Two customers · {seat}</h3>
          <div aria-live="polite">
            {status.map((s, i) => (
              <div key={i} className="request">
                <UserRound size={18} />
                Customer {i + 1}
                <strong className={step === 4 && (!safe || i) ? "warn" : ""}>
                  {s}
                </strong>
              </div>
            ))}
            <p className="my-4">
              {step}/4 ·{" "}
              {step === 4
                ? safe
                  ? "One booking confirmed. The second customer needs another seat."
                  : "Double booking! Both customers saw the same seat as available."
                : step === 0
                  ? "No bookings yet. Run both requests or advance one step."
                  : step === 1
                    ? "Both requests arrive together."
                    : safe
                      ? "The transaction keeps the second request from using an outdated result."
                      : "Neither read protects the seat from another write."}
            </p>
          </div>
          <div className="actions">
            <button
              className="primary"
              disabled={running}
              onClick={() => {
                set(1);
                run(true);
              }}
            >
              <Play />
              {running ? "Running…" : "Run both"}
            </button>
            <button
              disabled={step === 4}
              onClick={() => {
                run(false);
                set(step + 1);
              }}
            >
              <StepForward />
              Step
            </button>
            <button
              onClick={() => {
                reset();
                pick("A7");
              }}
            >
              <RotateCcw />
              Reset
            </button>
          </div>
        </div>
      </div>
      <p>
        Disabling a button only stops repeat clicks in one browser. Another
        customer can still reach the API. This simulation runs locally in React.
      </p>
    </div>
  );
}
export { MapDemo } from "./worker-map";
export { Follow, Roles } from "./project-demos";
