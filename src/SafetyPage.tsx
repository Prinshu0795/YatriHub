import { useEffect, useState, lazy, Suspense } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Radar,
  IndianRupee,
  ShieldCheck,
  WifiOff,
  MapPin,
  Phone,
  RefreshCw,
  ThumbsUp,
  Flag,
  Plus,
  Search,
  ArrowRight,
} from "lucide-react";
import { useSafety } from "./SafetyContext";
import { api, money } from "./lib";
import { useTravel } from "./state";
import { region, search, resolvePlace, type Place } from "./atlas";
import { distance, type Point } from "./journey";
import {
  advice,
  planned,
  priceItems,
  tactics,
  type Report,
  type Coords,
  type Prices,
} from "./safetyData";
import { Help } from "./Help";
const SafetyMap = lazy(() => import("./SafetyMap"));
function Area() {
  const { point, choose } = useSafety();
  const [query, setQuery] = useState(""),
    [open, setOpen] = useState(false);
  const [list, setList] = useState<Place[]>([]);
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (!open) return;
    let alive = true;
    setMessage("Searching…");
    setList([]);
    const timer = setTimeout(
      () =>
        search(query)
          .then((items) => {
            if (alive) {
              setList(items);
              setMessage(
                items.length ? "" : "No matches. Try a different spelling.",
              );
            }
          })
          .catch(() => {
            if (alive) setMessage("Search unavailable. Try again when online.");
          }),
      120,
    );
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [query, open]);
  return (
    <div
      className="area-select"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <Search size={18} />
      <input
        aria-label="Safety location"
        placeholder={
          point
            ? point.name + ", " + point.state
            : "Search a city or attraction"
        }
        value={query}
        onFocus={() => setOpen(true)}
        onClick={() => setOpen(true)}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        autoComplete="off"
      />
      {open && (
        <div className="area-results">
          {message && <p>{message}</p>}
          {list.map((p) => (
            <button
              key={p.id}
              onClick={() => {
                choose(p);
                setQuery("");
                setOpen(false);
              }}
            >
              {p.name}{" "}
              <small>
                {region(p)} · {p.kind}
              </small>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
function PricesPanel({ point }: { point: Point }) {
  const { account, busy, notify } = useTravel();
  const { online } = useSafety();
  const [prices, setPrices] = useState<Prices>(),
    [failure, setFailure] = useState(false);
  const [category, setCategory] = useState<keyof typeof priceItems>("cab");
  const [quote, setQuote] = useState(""),
    [km, setKm] = useState(""),
    [paid, setPaid] = useState("");
  const [revision, update] = useState(0);
  useEffect(() => {
    let alive = true;
    setFailure(false);
    api<Prices>("prices?area=" + point.id)
      .then((p) => {
        if (alive) setPrices(p);
      })
      .catch(() => {
        if (alive) setFailure(true);
      });
    return () => {
      alive = false;
    };
  }, [online, point.id, revision]);
  const stats = prices?.[category];
  const units = category === "cab" ? Number(km) : 1;
  const average = stats?.average;
  const estimate =
    average && units > 0 ? Math.round(average * units * 100) / 100 : 0;
  const entered = Number(quote);
  const ratio = entered / estimate;
  const valid = estimate > 0 && entered > 0;
  const diff = Math.round(Math.abs(ratio - 1) * 100);
  return (
    <div className="help-grid">
      <section className="panel">
        <h2>Check a quote</h2>
        <p className="muted">
          Compare with recent amounts paid in {point.name}.
        </p>
        <label>
          Item or service
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value as keyof typeof priceItems);
              setQuote("");
              setPaid("");
            }}
          >
            {Object.entries(priceItems).map(([key, name]) => (
              <option key={key} value={key}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <div className="quote-fields">
          <label>
            Quoted price (₹)
            <input
              type="number"
              min="1"
              inputMode="decimal"
              value={quote}
              placeholder="e.g. 450"
              onChange={(e) => setQuote(e.target.value)}
            />
          </label>
          {category === "cab" && (
            <label>
              Distance (km)
              <input
                type="number"
                min=".1"
                step=".1"
                value={km}
                placeholder="e.g. 10"
                onChange={(e) => setKm(e.target.value)}
              />
            </label>
          )}
        </div>
        <div
          className={"quote-result " + (valid && ratio > 1.25 ? "high" : "")}
          aria-live="polite"
        >
          {failure ? (
            <>
              <b>Local data unavailable</b>{" "}
              <button className="accent" onClick={() => update(revision + 1)}>
                Retry
              </button>
            </>
          ) : !prices ? (
            "Checking local prices…"
          ) : !average ? (
            <>
              <b>More local prices needed</b>
              <p>
                {stats?.count || 0} of 3 independent contributions. Compare two
                other quotes before paying.
              </p>
            </>
          ) : (
            <>
              <b>
                {valid
                  ? ratio > 1.25
                    ? "Possible overcharge"
                    : ratio > 1
                      ? "Above the local average"
                      : "At or below the local average"
                  : "Local average"}
              </b>
              <p>
                {money(average)} {category === "cab" ? "per km" : "per unit"}{" "}
                from {stats?.count} travellers.
                {category === "cab" && estimate > 0
                  ? " About " + money(estimate) + " for this ride."
                  : ""}
              </p>
              {valid && (
                <p>
                  {diff}% {ratio >= 1 ? "above" : "below"} average ·{" "}
                  {money(Math.round(Math.abs(entered - estimate) * 100) / 100)}{" "}
                  difference
                </p>
              )}
            </>
          )}
        </div>
        <p className="muted">
          We flag quotes over 25% above average. The comparison uses one price
          per account from the last 90 days, trimming the top and bottom 20%
          when there are five or more samples. These are traveller reports, not
          official rates.
        </p>
      </section>
      <section className="panel">
        <h2>Share a price you paid</h2>
        <p className="muted">
          Add an actual payment for {point.name}. Each update replaces your
          earlier price for this item.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            account(async () => {
              const value = await api<Prices>("prices", "PUT", {
                area: point.id,
                item: category,
                amount: Number(paid),
              });
              setPrices(value);
              setFailure(false);
              setPaid("");
              notify("Thanks for sharing your price");
            });
          }}
        >
          <label>
            {priceItems[category]} (₹)
            <input
              required
              type="number"
              min=".01"
              max="50000"
              step=".01"
              inputMode="decimal"
              value={paid}
              onChange={(e) => setPaid(e.target.value)}
            />
          </label>
          <p className="muted">
            {category === "cab"
              ? "Divide the metered fare by distance. Exclude waiting, parking and tolls."
              : "Use the price of one item or one two-hour guide session."}
          </p>
          <button className="primary mt-4" disabled={!online || busy}>
            Share paid price
          </button>
        </form>
      </section>
    </div>
  );
}
function ReportCard({ report: r }: { report: Report }) {
  const { account, busy } = useTravel();
  const { refresh, online } = useSafety();
  const action = (vote?: number) =>
    account(async () => {
      await api("reports/" + r.id, vote === undefined ? "DELETE" : "PUT", {
        vote: vote === r.vote ? 0 : vote,
      });
      refresh();
    });
  return (
    <article className="report-card">
      <div className="report-stamp">
        <b>{r.trusted ? "Community confirmed" : "Unconfirmed"}</b> · Score{" "}
        {r.score} · {r.km} km ·{" "}
        {new Date(r.posted * 1000).toLocaleDateString("en-IN")}
      </div>
      <strong>{tactics[r.category][0]}</strong>
      <p>{r.detail}</p>
      <p className="muted">{tactics[r.category][1]}</p>
      <div className="vote">
        <button
          aria-pressed={r.vote === 1}
          disabled={!online || busy || r.mine}
          onClick={() => action(1)}
        >
          <ThumbsUp size={15} />
          Confirm {r.confirms}
        </button>
        <button
          aria-pressed={r.vote === -1}
          disabled={!online || busy || r.mine}
          onClick={() => action(-1)}
        >
          <Flag size={15} />
          Dispute {r.disputes}
        </button>
        <a
          className="accent"
          href={
            "https://www.google.com/maps/search/?api=1&query=" +
            r.lat +
            "," +
            r.lon
          }
          target="_blank"
          rel="noreferrer"
        >
          Pin
        </a>
        {r.mine && (
          <button
            className="danger"
            disabled={!online || busy}
            onClick={() => action()}
          >
            Remove
          </button>
        )}
      </div>
    </article>
  );
}
function Feed({ point }: { point: Point }) {
  const { reports, online, refresh, checked, issue } = useSafety();
  const { account, busy, notify } = useTravel();
  const [pin, setPin] = useState<Coords>();
  const [category, setCategory] = useState("taxi");
  const [detail, setDetail] = useState("");
  const [form, setForm] = useState(false);
  const [trusted, setTrusted] = useState(false);
  const [limit, setLimit] = useState(8);
  const filtered = reports.filter((r) => !trusted || r.trusted);
  const bulletin = advice(point);
  const warnings = planned(point);
  const invalid =
    !!pin &&
    (distance(point, pin) > 25 ||
      pin.lat < 6 ||
      pin.lat > 38 ||
      pin.lon < 67 ||
      pin.lon > 98);
  return (
    <div className="feed-grid">
      <div className="safe-col">
        <section className="panel">
          <h2>
            <MapPin />
            {point.name}
          </h2>
          <p className="muted">
            Tap the map to drop a report pin within 25 km. Shaded areas are
            precaution reminders, independent of local crime statistics.
          </p>
          <Suspense fallback={<div className="safety-map">Preparing map…</div>}>
            <SafetyMap
              point={point}
              online={online}
              reports={reports}
              pin={pin}
              onPin={setPin}
            />
          </Suspense>
          {pin && (
            <p role="status">
              {invalid
                ? "Choose a point within 25 km of the selected destination in India."
                : "Selected pin · " +
                  pin.lat.toFixed(4) +
                  ", " +
                  pin.lon.toFixed(4)}
            </p>
          )}
          {!form ? (
            <button
              className="primary mt-3"
              disabled={!online}
              onClick={() => {
                setForm(true);
                if (!pin) setPin({ lat: point.lat, lon: point.lon });
              }}
            >
              <Plus size={17} />
              Report a scam
            </button>
          ) : (
            <form
              className="report-form"
              onSubmit={(e) => {
                e.preventDefault();
                if (!pin || invalid) return;
                account(async () => {
                  await api("reports", "POST", {
                    category,
                    detail,
                    lat: pin.lat,
                    lon: pin.lon,
                  });
                  setForm(false);
                  setPin(undefined);
                  setDetail("");
                  setTrusted(false);
                  refresh();
                  notify("Report added for community review");
                });
              }}
            >
              <p>
                Confirm the public pin on the map. The starting pin marks the
                destination centre. Avoid private addresses and personal
                details.
              </p>
              <label>
                Tactic
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {Object.entries(tactics).map(([k, t]) => (
                    <option value={k} key={k}>
                      {t[0]}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                What happened?
                <textarea
                  required
                  minLength={15}
                  maxLength={360}
                  rows={4}
                  placeholder="Describe the tactic and how to avoid it. Omit names, numbers and links."
                  value={detail}
                  onChange={(e) => setDetail(e.target.value)}
                />
              </label>
              <div className="flex gap-4">
                <button
                  className="primary"
                  disabled={!pin || invalid || !online || busy}
                >
                  Publish report
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setForm(false);
                    setPin(undefined);
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </section>
        <section className="panel">
          <h2>Area precautions</h2>
          {bulletin && (
            <p className="note">
              {bulletin[2]}{" "}
              <a
                className="accent"
                href={bulletin[1]}
                target="_blank"
                rel="noreferrer"
              >
                {bulletin[0]}
              </a>
            </p>
          )}
          {warnings.map((z) => (
            <div key={z.name} className="desk">
              <b>
                {z.name} · {z.title}
              </b>
              <p>
                {z.tip}{" "}
                <a
                  className="accent"
                  href={z.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  Source
                </a>
              </p>
            </div>
          ))}
          {!warnings.length && (
            <p className="muted">
              No specific reminder zones listed here. Use these general
              precautions.
            </p>
          )}
          {Object.values(tactics)
            .slice(0, 3)
            .map(([title, tip]) => (
              <details key={title}>
                <summary>{title}</summary>
                <p>{tip}</p>
              </details>
            ))}
        </section>
      </div>
      <section className="panel">
        <div className="flex items-center justify-between">
          <h2>Traveller reports</h2>
          <button
            className="circle"
            disabled={!online}
            aria-label="Refresh reports"
            onClick={refresh}
          >
            <RefreshCw size={15} />
          </button>
        </div>
        <p className="muted">
          {checked
            ? "Checked " + new Date(checked).toLocaleString("en-IN")
            : ""}{" "}
          · Within 25 km
        </p>
        <details>
          <summary>How trust works</summary>One confirmation adds 1 point. A
          dispute subtracts 2. Every 14 days the score falls by 1. Two
          confirmations and a score of 2 trigger radar alerts. Reports expire
          after 60 days. We filter disputed reports and older unconfirmed
          reports. Votes reflect traveller feedback, not official verification.
        </details>
        <div className="filter-row">
          <button aria-pressed={!trusted} onClick={() => setTrusted(false)}>
            All ({reports.length})
          </button>
          <button aria-pressed={trusted} onClick={() => setTrusted(true)}>
            Confirmed
          </button>
        </div>
        {issue && <p role="alert">{issue}</p>}
        {!filtered.length && (
          <div className="empty-reports">
            <ShieldCheck size={34} />
            <b>
              {!online
                ? "No saved reports here"
                : !checked && !issue
                  ? "Checking for updates…"
                  : issue && !checked
                    ? "Reports unavailable"
                    : trusted
                      ? "No confirmed reports"
                      : "No recent reports"}
            </b>
            <p className="muted">
              Missing reports don’t guarantee safety. Review the area
              precautions.
            </p>
          </div>
        )}
        {filtered.slice(0, limit).map((r) => (
          <ReportCard report={r} key={r.id} />
        ))}
        {filtered.length > limit && (
          <button className="accent" onClick={() => setLimit(limit + 8)}>
            Show more
          </button>
        )}
      </section>
    </div>
  );
}
export function SafetyPage() {
  const { point, radar, toggle, status, online, choose } = useSafety();
  const [params] = useSearchParams();
  const placeId = params.get("place");
  useEffect(() => {
    let active = true;
    if (placeId)
      resolvePlace(placeId)
        .then((p) => {
          if (active) choose(p);
        })
        .catch(() => {});
    return () => {
      active = false;
    };
  }, [placeId]);
  const tab = params.get("tab") || "radar";
  return (
    <section className="wrap page safe-page">
      <div className="section-title">
        <h1>Safety centre</h1>
        {(point || tab === "help") && <Area />}
      </div>
      <div className="safety-banner">
        <div className="radar-symbol">
          <Radar size={32} />
        </div>
        <div>
          <h2>Scam radar</h2>
          <p>{status || "Get nearby warnings while YatriHub is open."}</p>
          <small>
            With radar on, your browser checks GPS locally and sends a rounded
            location (0.1°) to find community alerts. No background tracking.
          </small>
        </div>
        <button className="primary" onClick={toggle} aria-pressed={radar}>
          {radar ? "Stop radar" : "Enable radar"}
        </button>
        <a className="emergency-button" href="tel:112">
          <Phone size={18} />
          Call 112
        </a>
      </div>
      <div className="safe-tabs">
        <Link aria-current={tab === "radar" ? "page" : undefined} to="/safety">
          <Radar />
          Radar & reports
        </Link>
        <Link
          aria-current={tab === "prices" ? "page" : undefined}
          to="/safety?tab=prices"
        >
          <IndianRupee />
          Fair prices
        </Link>
        <Link
          aria-current={tab === "help" ? "page" : undefined}
          to="/safety?tab=help"
        >
          <ShieldCheck />
          Get help
        </Link>
        <Link to="/offline">
          <WifiOff />
          Offline kit
        </Link>
      </div>
      {tab === "help" ? (
        <Help point={point} />
      ) : !point ? (
        <div className="panel area-first">
          <h2>Where are you travelling?</h2>
          <p className="muted my-4">
            Choose a city or landmark to see local warnings and compare prices.
          </p>
          <Area />
          <Link className="accent mt-6" to="/safety?tab=help">
            Emergency contacts <ArrowRight size={16} />
          </Link>
        </div>
      ) : tab === "prices" ? (
        <PricesPanel point={point} key={point.id} />
      ) : (
        <Feed point={point} key={point.id} />
      )}
      {!online && (
        <p className="note mt-4">
          Reports, price updates and map searches require internet access.
        </p>
      )}
    </section>
  );
}
