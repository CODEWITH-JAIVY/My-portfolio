"use client";
import { useState } from "react";
import {
  Bell,
  Check,
  HardHat,
  RotateCcw,
  ShoppingBag,
  Package,
  Send,
  Plus,
  Minus,
  UserRound,
} from "lucide-react";

function SiteArt() {
  return (
    <svg className="art" viewBox="0 0 440 160" aria-hidden="true">
      <defs>
        <linearGradient id="dawn" x2="0" y2="1">
          <stop stopColor="#5fa9b0" />
          <stop offset="1" stopColor="#ffe1ac" />
        </linearGradient>
      </defs>
      <rect width="440" height="160" fill="url(#dawn)" />
      <circle cx="330" cy="63" r="36" fill="#fff0c2" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
        <rect
          key={i}
          x={42 * i}
          y={78 + ((i * 31) % 55)}
          width="40"
          height="90"
          fill="#52757a"
          opacity=".45"
        />
      ))}
      <g stroke="#183741" fill="none" strokeWidth="3">
        <path d="M115 160V35H132V160M115 35L124 8L132 35M42 35L124 8L276 35M36 35H289V44H36ZM243 44V82L216 95M243 82L270 95" />
        {Array.from({ length: 6 }, (_, i) => (
          <path key={i} d={"M115 " + (44 + i * 20) + "l17 20m-17 0l17 -20"} />
        ))}
      </g>
      <path
        d="M30 34h32v23H30zM210 95h66v8h-66zM99 44h47v11H99z"
        fill="#ee943b"
      />
      <path
        fill="#183741"
        d="M0 97H90V160H0ZM294 110H440V160H294ZM0 149H440V160H0Z"
      />
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={"M0 " + (105 + 16 * i) + "h82m218 10h140"}
          stroke="#80a7a0"
          strokeDasharray="13 7"
          strokeWidth="8"
        />
      ))}
    </svg>
  );
}
export function Follow() {
  const [following, follow] = useState(false),
    [job, setJob] = useState("Electrical wiring"),
    [posts, post] = useState(0),
    [alerts, notify] = useState(0),
    [last, setLast] = useState(""),
    [present, mark] = useState(false),
    [hours, setHours] = useState(0),
    [paid, record] = useState(false),
    [msg, say] = useState(
      "Follow the contractor, then post a job to see the worker’s inbox.",
    );
  function reset() {
    follow(false);
    post(0);
    notify(0);
    setJob("Electrical wiring");
    setLast("");
    mark(false);
    setHours(0);
    record(false);
    say("Start with a follow or post a job without followers.");
  }
  return (
    <div className="panel showcase" id="contractor-demo">
      <div className="row">
        <span className="tag">Simulation · Contractor Jobs</span>
        <button onClick={reset}>
          <RotateCcw />
          Reset job board
        </button>
      </div>
      <h3>From job post to worker inbox</h3>
      <div className="show-grid">
        <div className="mini">
          <SiteArt />
          <h4>
            <HardHat /> Contractor · Site A
          </h4>
          <label>
            New opening
            <select value={job} onChange={(e) => setJob(e.target.value)}>
              {["Electrical wiring", "Interior painting", "Carpentry"].map(
                (t) => (
                  <option key={t}>{t}</option>
                ),
              )}
            </select>
          </label>
          <div className="actions">
            <button
              className="primary"
              onClick={() => {
                post(posts + 1);
                if (following) {
                  notify(alerts + 1);
                  setLast(job);
                }
                say(
                  following
                    ? "Job posted. One notification delivered."
                    : "Job posted without followers. No notification sent.",
                );
              }}
            >
              <Send />
              Post job
            </button>
            <small>
              {posts} posted · {following ? 1 : 0} following
            </small>
          </div>
        </div>
        <div className="mini">
          <h4>
            <UserRound />
            Worker · Inbox{" "}
            <span className="chip">
              <Bell />
              {alerts}
            </span>
          </h4>
          <button
            onClick={() => {
              say(
                following
                  ? "Duplicate rejected. This worker already follows Site A."
                  : "Following Site A. Post a new job to trigger an alert.",
              );
              follow(true);
            }}
          >
            {following ? <Check /> : <Plus />}Follow contractor
          </button>
          <div className="notice">
            <b>{last || "No alerts yet"}</b>
            <p>
              {last
                ? "Latest opening · Site A"
                : "Only followers receive new job alerts."}
            </p>
          </div>
          <h4>Shift record</h4>
          <div className="actions">
            <button
              aria-pressed={present}
              disabled={present}
              onClick={() => {
                mark(true);
                say("Attendance recorded for this shift.");
              }}
            >
              {present ? "Present" : "Mark present"}
            </button>
            <button
              disabled={!present || hours >= 8}
              onClick={() => {
                setHours(hours + 1);
                say("Overtime recorded for this shift.");
              }}
            >
              +1 h overtime · {hours} h
            </button>
            <button
              disabled={!present || paid}
              onClick={() => {
                record(true);
                say("Payment recorded. No money was transferred.");
              }}
            >
              {paid ? "Payment recorded" : "Record payment"}
            </button>
          </div>
        </div>
      </div>
      <p role="status">{msg}</p>
      <p className="filter-note">
        Try following twice. A worker and contractor form one unique pair, so
        repeated clicks never multiply alerts. Shift entries are simulated
        records only.
      </p>
    </div>
  );
}

const goods = [
  { name: "Headphones", price: 2499, color: "#b6d7d5" },
  { name: "Desk lamp", price: 1299, color: "#f6d4ac" },
  { name: "Daypack", price: 1899, color: "#ccc6eb" },
];
const money = (value: number) => "₹" + value.toLocaleString("en-IN");
function Product({ index }: { index: number }) {
  return (
    <svg
      className="art"
      viewBox="0 0 160 145"
      style={{ background: goods[index].color }}
      aria-hidden="true"
    >
      <ellipse cx="80" cy="124" rx="45" ry="6" fill="#142330" opacity=".15" />
      {index === 0 ? (
        <g transform="rotate(-12 80 75)">
          <path
            d="M34 85V65a46 46 0 0192 0V85"
            stroke="#213340"
            strokeWidth="13"
            fill="none"
          />
          <path
            d="M34 79V65a46 46 0 0192 0V79"
            stroke="#536975"
            strokeWidth="3"
            fill="none"
          />
          {[0, 1].map((i) => (
            <g key={i} transform={i ? "translate(160 0) scale(-1 1)" : ""}>
              <rect
                x="22"
                y="69"
                width="29"
                height="48"
                rx="14"
                fill="#39505d"
              />
              <rect
                x="39"
                y="62"
                width="20"
                height="61"
                rx="9"
                fill="#162531"
              />
              <circle cx="32" cy="92" r="5" fill="#88d3c0" />
            </g>
          ))}
        </g>
      ) : index === 1 ? (
        <g>
          <path
            d="M68 119L41 68L88 31"
            stroke="#433938"
            strokeWidth="7"
            fill="none"
          />
          <circle cx="41" cy="68" r="7" fill="#c66b3b" />
          <ellipse cx="71" cy="119" rx="35" ry="7" fill="#9a402b" />
          <circle cx="110" cy="56" r="14" fill="#fff7c5" />
          <path d="M69 69Q62 34 88 25Q113 15 133 44Z" fill="#c45330" />
          <path d="M69 69L133 44" stroke="#843023" strokeWidth="5" />
        </g>
      ) : (
        <g>
          <rect
            x="67"
            y="14"
            width="26"
            height="26"
            rx="11"
            fill="none"
            stroke="#222744"
            strokeWidth="5"
          />
          <rect x="38" y="26" width="84" height="98" rx="25" fill="#30375d" />
          <rect x="45" y="27" width="68" height="93" rx="24" fill="#505b8b" />
          <rect x="49" y="76" width="60" height="40" rx="10" fill="#353d68" />
          <path d="M53 87H104M62 87V96" stroke="#d7d3fa" strokeWidth="2" />
          <path d="M79 42l10 10-10 10-10-10Z" fill="#e7ab75" />
        </g>
      )}
    </svg>
  );
}
export function Roles() {
  const [admin, switchRole] = useState(false),
    [qty, set] = useState([0, 0, 0]),
    [hidden, hide] = useState<number[]>([]),
    [orders, save] = useState<number[][]>([]);
  const total = (items: number[]) =>
    items.reduce((sum, n, i) => sum + n * goods[i].price, 0);
  const count = qty.reduce((a, b) => a + b, 0);
  function change(i: number, n: number) {
    set(qty.map((q, j) => (i === j ? q + n : q)));
  }
  return (
    <div className="panel showcase" id="markt-demo">
      <div className="row">
        <span className="tag">Simulation · Markt</span>
        <button
          onClick={() => {
            switchRole(false);
            set([0, 0, 0]);
            hide([]);
            save([]);
          }}
        >
          <RotateCcw />
          Reset store
        </button>
      </div>
      <h3>One store, two roles</h3>
      <div className="actions">
        {["Customer", "Admin"].map((role, i) => (
          <button
            key={role}
            aria-pressed={admin === Boolean(i)}
            onClick={() => switchRole(Boolean(i))}
          >
            {role}
          </button>
        ))}
      </div>
      <p role="status">
        {admin
          ? "Manage catalog · Review orders · Customer cart access denied"
          : "Shop the catalog · Manage your cart · Catalog edits denied"}
      </p>
      <div className="store-grid">
        <div className="goods">
          {goods.map((g, i) =>
            !admin && hidden.includes(i) ? null : (
              <div key={g.name}>
                <Product index={i} />
                <b>{g.name}</b>
                <small>{money(g.price)}</small>
                {admin ? (
                  <button
                    onClick={() => {
                      hide(
                        hidden.includes(i)
                          ? hidden.filter((x) => x !== i)
                          : [...hidden, i],
                      );
                      set(qty.map((q, j) => (i === j ? 0 : q)));
                    }}
                  >
                    {hidden.includes(i) ? "List item" : "Hide item"}
                  </button>
                ) : (
                  <button
                    aria-label={"Add " + g.name}
                    onClick={() => change(i, 1)}
                  >
                    <Plus />
                    Add
                  </button>
                )}
              </div>
            ),
          )}
          {!admin && hidden.length === goods.length && (
            <p>All products are hidden. Switch to Admin to list an item.</p>
          )}
        </div>
        <div className="mini">
          <h4>
            {admin ? <Package /> : <ShoppingBag />}
            {admin ? "Catalog" : "Cart · " + count}
          </h4>
          {admin ? (
            <p>
              {goods.length - hidden.length} listed · {hidden.length} hidden.
              Hiding a product removes it from open carts. Existing orders keep
              their items.
            </p>
          ) : (
            <>
              {!count && <p>Add a product to start a cart.</p>}
              {goods.map((g, i) =>
                qty[i] > 0 ? (
                  <div className="line-item" key={g.name}>
                    {g.name}
                    <button
                      aria-label={"Remove one " + g.name}
                      onClick={() => change(i, -1)}
                    >
                      <Minus />
                    </button>
                    {qty[i]}
                  </div>
                ) : null,
              )}
              <div className="row my-4">
                <b>Total</b>
                <b>{money(total(qty))}</b>
              </div>
              <button
                className="primary"
                disabled={!count}
                onClick={() => {
                  save([...orders, qty]);
                  set([0, 0, 0]);
                }}
              >
                Place order
              </button>
            </>
          )}
          <div aria-live="polite">
            <h4>Orders · {orders.length}</h4>
            {orders.map((items, i) => (
              <p key={i}>
                #{i + 1} ·{" "}
                {items
                  .map((n, j) => (n ? goods[j].name + " × " + n : ""))
                  .filter(Boolean)
                  .join(", ")}{" "}
                · {money(total(items))}
              </p>
            ))}
          </div>
        </div>
      </div>
      <div className="schema">
        {[
          "User|id · role",
          "Order|id · user_id",
          "OrderItem|order_id · product_id · qty",
          "Product|id · name · price",
        ].map((t) => (
          <div key={t}>
            <b>{t.split("|")[0]}</b>
            <small>{t.split("|")[1]}</small>
          </div>
        ))}
      </div>
      <p className="filter-note">
        Each order belongs to a user. Order items link products to quantities.
        This model and the signed-in roles are illustrative. No payment is
        taken.
      </p>
    </div>
  );
}
