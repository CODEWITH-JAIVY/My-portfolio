"use client";
import Link from "next/link";
import { useState, useEffect, useRef, type ReactNode } from "react";
import {
  Sun,
  Moon,
  Menu,
  X,
  ArrowUpRight,
  RefreshCw,
  Copy,
  MapPin,
  Code2,
  Database,
  Check,
  Send,
} from "lucide-react";
import { motion, useMotionValue, useReducedMotion } from "motion/react";
import Image from "next/image";
import { person as p, promptText } from "../data/portfolio";
import type { Git, LC, Snapshot } from "../lib/activity-types";
export function Header() {
  const [open, toggle] = useState(false),
    [light, set] = useState(false);
  useEffect(() => {
    document.documentElement.dataset.theme = light ? "light" : "dark";
  }, [light]);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") toggle(false);
      }}
    >
      <div className="wrap bar">
        <Link href="/#top" className="brand" aria-label="Sanjeet Kumar home">
          SK<span>.</span>
        </Link>
        <nav className={open ? "open" : ""}>
          {["Work", "Skills", "Coding Activity", "AI Lab", "About"].map(
            (s, i) => (
              <a
                key={s}
                onClick={() => toggle(false)}
                href={"/#" + ["work", "skills", "activity", "lab", "about"][i]}
              >
                {s}
              </a>
            ),
          )}
        </nav>
        <button
          className="icon"
          aria-label={light ? "Dark theme" : "Light theme"}
          onClick={() => set(!light)}
        >
          {light ? <Moon /> : <Sun />}
        </button>
        <Link
          className="contact"
          href="/#contact"
          onClick={() => toggle(false)}
        >
          Contact <ArrowUpRight />
        </Link>
        <button
          aria-expanded={open}
          aria-label="Menu"
          className="icon menu"
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
export function Portrait() {
  const x = useMotionValue(0),
    y = useMotionValue(0),
    reduce = useReducedMotion();
  return (
    <div
      className="portrait"
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const box = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - box.left - box.width / 2) / 35);
        y.set((e.clientY - box.top - box.height / 2) / 42);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <div className="gridlines" />
      <div className="orbit">
        <i />
        <i />
        <i />
      </div>
      <motion.div className="photo" style={{ x, y }}>
        <Image
          src="/images/sanjeet.jpeg"
          alt={p.name}
          fill
          priority
          sizes="(max-width:720px) 220px, (max-width:1080px) 34vw, 400px"
        />
      </motion.div>
      <span className="tile java">
        <svg
          viewBox="0 0 40 42"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        >
          <path d="M21 2c5 7-15 9-3 18M29 8c-11 5-9 8-7 10M12 20c-17 5 9 7 16 3M12 27c-8 3 8 5 14 2M14 33c-5 2 5 4 10 2M7 34c-12 5 18 8 26 3M30 21c8-2 6 6-1 8" />
        </svg>
      </span>
      <span className="tile react">
        <svg
          viewBox="-22 -22 44 44"
          stroke="currentColor"
          strokeWidth="1.7"
          fill="none"
        >
          {[0, 60, 120].map((n) => (
            <ellipse key={n} rx="20" ry="8" transform={"rotate(" + n + ")"} />
          ))}
          <circle r="3" fill="currentColor" />
        </svg>
      </span>
      <span className="tile db">
        <Database />
      </span>
      <small>
        <MapPin />
        {p.location}
      </small>
    </div>
  );
}
export function Clipboard({ value, label }: { value: string; label: string }) {
  const [state, set] = useState("");
  return (
    <button
      aria-live="polite"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          set("Copied");
        } catch {
          set("Select and copy manually");
        }
        setTimeout(() => set(""), 2400);
      }}
    >
      {state === "Copied" ? <Check /> : <Copy />}
      {state || label}
    </button>
  );
}
function useStats<T>(source: string) {
  const [snapshot, set] = useState<Snapshot<T>>(),
    last = useRef(0),
    busy = useRef(false);
  async function update(force = false) {
    if (busy.current || (!force && Date.now() - last.current < 300000)) return;
    busy.current = true;
    try {
      const result = await fetch(
        "/api/" + source + (force ? "?refresh" : ""),
      ).then((r) => r.json());
      if (!result.data) {
        last.current = Date.now() - 240000;
        set((old) => ({ ...old, stale: true }));
        return;
      }
      last.current = result.stale ? Date.now() - 240000 : result.synced;
      set(result);
    } catch {
      last.current = Date.now() - 240000;
      set((old) => ({ ...old, stale: true }));
    } finally {
      busy.current = false;
    }
  }
  useEffect(() => {
    const tick = () => {
      if (!document.hidden) void update();
    };
    tick();
    const timer = setInterval(tick, 10000);
    window.addEventListener("focus", tick);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", tick);
      document.removeEventListener("visibilitychange", tick);
    };
    // source stays constant for the lifetime of this hook
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [source]);
  return { snapshot, update };
}
function sync(s?: Snapshot<unknown>) {
  if (!s) return <span className="skeleton" />;
  return s.synced ? (
    <small>
      {s.stale ? <b className="warn">Stale · </b> : null}Last synced{" "}
      {new Date(s.synced).toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      })}{" "}
      IST
    </small>
  ) : (
    <small>Stats temporarily unavailable</small>
  );
}
export function Activity({ children }: { children: ReactNode }) {
  const gh = useStats<Git>("github"),
    lc = useStats<LC>("leetcode"),
    g = gh.snapshot?.data,
    l = lc.snapshot?.data;
  const [locked, lock] = useState(false),
    [refreshing, refresh] = useState(false);
  return (
    <>
      <div className="strip">
        {[gh.snapshot, lc.snapshot].map((s, i) => (
          <a key={i} href={i ? p.leetcode : p.github}>
            <Code2 className={i ? "warn" : ""} />
            <div>
              <strong>
                {s?.data?.total} {i ? "LeetCode solved" : "GitHub public repos"}
              </strong>
              {sync(s)}
            </div>
          </a>
        ))}
        <span>
          <i />
          Auto-updated · 5 min
        </span>
      </div>
      {children}
      <section id="activity">
        <div className="row">
          <h2>Coding activity</h2>
          <button
            disabled={locked || refreshing}
            onClick={() => {
              lock(true);
              refresh(true);
              void Promise.all([gh.update(true), lc.update(true)]).finally(() =>
                refresh(false),
              );
              setTimeout(() => lock(false), 60000);
            }}
          >
            <RefreshCw />
            {refreshing
              ? "Refreshing…"
              : locked
                ? "Refresh on cooldown"
                : "Refresh"}
          </button>
        </div>
        <div className="pair">
          <div className="panel">
            <h3>
              <a href={p.github}>GitHub ↗</a>
            </h3>
            {sync(gh.snapshot)}
            {g && (
              <>
                <div className="flex items-center gap-3 my-5">
                  <Image
                    src="/images/sanjeet.jpeg"
                    alt={p.name}
                    width={46}
                    height={46}
                    className="rounded-full profile-thumb"
                  />
                  <p>
                    {g.total} public repos · {g.followers} followers
                    <br />
                    {g.stars} stars received on owned public non-forks
                  </p>
                </div>
                <h4>Recently pushed · original public repos</h4>
                {g.recent.map((r) => (
                  <a
                    key={r.name}
                    className="repo"
                    href={p.github + "/" + r.name}
                  >
                    {r.name} ↗ <small>{r.pushed.slice(0, 10)}</small>
                  </a>
                ))}
                {g.weeks && (
                  <>
                    <p>Contributions · past 12 months</p>
                    <div className="heat">
                      {g.weeks.map((w, i) => (
                        <div key={i}>
                          {w.map((n, j) => (
                            <i
                              key={j}
                              title={n + " contributions"}
                              style={{
                                opacity: n ? Math.min(0.35 + n / 15, 1) : 0.09,
                              }}
                            />
                          ))}
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </>
            )}
          </div>
          <div className="panel">
            <h3>
              <a href={p.leetcode}>LeetCode ↗</a>
            </h3>
            {sync(lc.snapshot)}
            {l && (
              <>
                <h2 className="mt-6">{l.total} solved</h2>
                <p>
                  Easy {l.easy} · Medium {l.medium} · Hard {l.hard}
                </p>
                {l.rank != null && <p>Profile rank #{l.rank}</p>}
              </>
            )}
            <hr />
            {p.practice}
          </div>
        </div>
      </section>
    </>
  );
}
export function Lab() {
  return (
    <section id="lab">
      <span className="tag">AI Lab · Prepared example</span>
      <h2>How I review a booking race</h2>
      <p>
        I use OpenAI Codex, Cursor and Claude Code to trace unfamiliar code,
        debug failures, suggest implementations and review changes. I run the
        code, inspect the failing path in a debugger and verify the fix with
        tests.
      </p>
      <div className="pair">
        <div className="panel">
          <h3>Basic prompt</h3>
          <p>Fix double booking.</p>
          <hr />
          <h4>Check the improved prompt</h4>
          {[
            "Context · service and seat",
            "Constraints · minimal patch",
            "Edge cases · rollback",
            "Verification · one winner",
          ].map((t) => (
            <label key={t}>
              <input type="checkbox" /> {t}
            </label>
          ))}
        </div>
        <div className="panel">
          <h3>Improved prompt</h3>
          <p className="my-5">{promptText}</p>
          <Clipboard value={promptText} label="Copy prompt" />
        </div>
      </div>
      <p>
        <strong>What I’d reject</strong> — “Just disable the button.” I’d send
        concurrent requests from separate clients and check the database for one
        reservation. For a failed multi-seat request, I’d check that no partial
        reservation remains.
      </p>
    </section>
  );
}
export function ContactForm() {
  const [message, set] = useState("");
  return (
    <form
      className="panel"
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        set("Sending…");
        try {
          const res = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(Object.fromEntries(new FormData(form))),
          });
          if (!res.ok) throw Error();
          form.reset();
          set("Message sent.");
        } catch {
          set("Could not send. Try again in a minute or email me directly.");
        }
      }}
    >
      <input name="website" hidden tabIndex={-1} />
      <label>
        Email
        <input name="email" required type="email" maxLength={254} />
      </label>
      <label>
        Message
        <textarea name="message" required minLength={10} maxLength={2000} />
      </label>
      <button disabled={message === "Sending…"}>
        <Send />
        Send
      </button>
      <p role="status">{message}</p>
    </form>
  );
}
