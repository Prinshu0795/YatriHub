import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  ArrowRight,
  TrainFront,
  Bus,
  Car,
  CarTaxiFront,
  Plane,
  Ship,
  TramFront,
  MapPin,
  ShieldCheck,
  Route,
  Wallet,
  Compass,
} from "lucide-react";
import { makeTrip, money, shortDate, offset, type Trip } from "./lib";
import {
  distance,
  expenses,
  midpoint,
  modes,
  options,
  styles,
  sum,
  journeyUrl,
  hills,
  island,
  type Journey,
  type Range,
} from "./journey";
import { resolvePlace, around, region, type Place } from "./atlas";
import { Editor, routeGuide } from "./Trips";
import { useTravel } from "./state";
import "./journey.css";
const icons = {
  train: TrainFront,
  bus: Bus,
  car: Car,
  taxi: CarTaxiFront,
  flight: Plane,
  ferry: Ship,
  local: TramFront,
};
const price = ([a, b]: Range) =>
  a === b ? money(a) : money(a) + " – " + money(b);
const time = (hours: number) =>
  hours < 1
    ? Math.max(5, Math.round(hours * 12) * 5) + " min"
    : Math.round(hours * 2) / 2 + " h";
const map = (q: string) =>
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
function Out({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <a href={url} target="_blank" rel="noreferrer" className="accent">
      {children}
      <ArrowUpRight size={15} />
    </a>
  );
}
function Advice({ to, stop }: { to: Place; stop?: string }) {
  const india = "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2122832";
  const advisory =
    to.state === "Goa"
      ? [
          "Goa Tourism",
          "https://goatourism.gov.in/wp-content/uploads/2019/09/Advice-Instructions-to-Tourists.pdf",
          "Check a guide’s ID before paying. Ask a tourist assistance booth to verify an unfamiliar operator.",
        ]
      : to.state === "Rajasthan"
        ? [
            "Rajasthan Police",
            "https://police.rajasthan.gov.in/old/Tipstourist.aspx",
            "Decline free rides to shops and unsolicited hotel diversions. Confirm sightseeing rates and the route before boarding.",
          ]
        : /tirupati|tirumala|venkateswara/i.test(to.name)
          ? [
              "TTD advisory",
              "https://newsonair.gov.in/ttd-urges-devotees-to-book-srivari-darshan-only-through-official-website/",
              "Use the temple board’s official portal for darshan. Avoid agents offering guaranteed slots or lookalike sites asking for payment.",
            ]
          : /kedarnath|badrinath|gangotri|yamunotri|haridwar|rishikesh/i.test(
                to.name,
              )
            ? [
                "I4C advisory",
                india,
                "Fake Char Dham helicopter and pilgrimage booking pages can collect payments without issuing tickets. Start from the official pilgrimage portal.",
              ]
            : to.name === "Alappuzha"
              ? [
                  "Kerala Tourism",
                  "https://www.keralatourism.org/houseboat/",
                  "Use the district tourism council’s prepaid houseboat counter to check the quoted rate. Confirm the boat, route and meals before paying.",
                ]
              : null;
  return (
    <section id="safety" className="panel precautions">
      <h2>
        <ShieldCheck />
        Scams to watch for
      </h2>
      {advisory && (
        <div className="advisory">
          <b>{to.state} travel advisory</b>
          <p>{advisory[2]}</p>
          <Out url={advisory[1]}>{advisory[0]}</Out>
        </div>
      )}
      <p className="muted">
        General precautions for your visit to {to.name}. Local reports may be
        incomplete.
      </p>
      <ul className="grid gap-3 mt-4">
        <li>
          <b>Fare changes.</b> At arrival, agree on the total fare to{" "}
          {stop || "your stay"}, including luggage, waiting and tolls. Save the
          quote.
        </li>
        <li>
          <b>Fake bookings.</b> Verify the property’s phone number independently
          before sending a deposit. Check reservations directly if a driver says
          your hotel is closed.
        </li>
        <li>
          <b>
            {/beach|lake|ghat|boat/i.test((stop || "") + to.name) || island(to)
              ? "Boat and tour charges."
              : "Unofficial guides."}
          </b>{" "}
          Confirm the operator’s ID, price per group or person and what’s
          included. Use official counters for any entry fees.
        </li>
      </ul>
      <div className="outlinks">
        <Out url={india}>India cyber fraud advisory</Out>
        <Out url="https://cybercrime.gov.in/">Report online fraud · 1930</Out>
      </div>
    </section>
  );
}
type Data = { from: Place; to: Place; partial: boolean } & Awaited<
  ReturnType<typeof around>
>;
export default function JourneyPage() {
  const [params] = useSearchParams();
  const origin = params.get("from") || "",
    dest = params.get("to") || "";
  const [data, setData] = useState<Data>();
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    let current = true;
    setData(undefined);
    setFailed(false);
    Promise.all([resolvePlace(origin), resolvePlace(dest)])
      .then(async ([from, to]) => {
        if (from.id === to.id) throw Error();
        let partial = false;
        const nearby = await around(to).catch(() => {
          partial = true;
          return { places: [], hubs: [] };
        });
        if (current) setData({ from, to, ...nearby, partial });
      })
      .catch(() => {
        if (current) setFailed(true);
      });
    return () => {
      current = false;
    };
  }, [origin, dest, retry]);
  const editing = params.get("edit") === "1";
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [editing, origin, dest]);
  if (!data)
    return (
      <section className="wrap page">
        <Link className="back" to="/">
          <ArrowLeft />
          New search
        </Link>
        <h2 role="status">
          {failed ? "We couldn’t find this route." : "Planning your journey…"}
        </h2>
        {failed && (
          <button className="primary mt-5" onClick={() => setRetry(retry + 1)}>
            Retry
          </button>
        )}
      </section>
    );
  return (
    <Overview
      key={origin + dest}
      {...data}
      retry={() => setRetry(retry + 1)}
      editing={editing}
    />
  );
}
function Overview({
  from,
  to,
  places,
  hubs,
  partial,
  retry,
  editing,
}: Data & { retry: () => void; editing: boolean }) {
  const [params, setParams] = useSearchParams();
  const [expanded, setExpanded] = useState(false);
  const { guides } = useTravel();
  const guide = guides.find((g) => g.name === to.name && g.state === to.state);
  const g = routeGuide(
    to,
    places.map((p) => p.name),
  );
  const base = makeTrip(g, params);
  const { travellers: people, itinerary, start } = base,
    days = itinerary.length;
  const round = params.get("round") !== "0";
  const choices = options(from, to, people, round);
  const selected =
    choices.find((o) => o.mode === params.get("mode")) || choices[0];
  const style =
    (Object.keys(styles) as Journey["style"][]).find(
      (s) => s === params.get("style"),
    ) || "comfort";
  const journey = { from, to, round, mode: selected.mode, style };
  const costs = expenses(to, style, people, days);
  const stay = sum(Object.values(costs));
  const total = sum([stay, selected.price]);
  const trip: Trip = {
    ...base,
    journey,
    budget: Math.round(midpoint(stay) / (days * people)),
  };
  if (editing) return <Editor key={params.toString()} g={g} initial={trip} />;
  function change(key: string, value: string) {
    const p = new URLSearchParams(params);
    p.set(key, value);
    setParams(p, { replace: true, preventScrollReset: true });
  }
  const direct = distance(from, to);
  const directions =
    "https://www.google.com/maps/dir/?api=1&origin=" +
    from.lat +
    "," +
    from.lon +
    "&destination=" +
    to.lat +
    "," +
    to.lon;
  const query = to.name + ", " + to.state + ", India";
  const sea = island(from) || island(to);
  return (
    <div className="wrap page journey">
      <Link className="back" to="/">
        <ArrowLeft size={17} />
        New search
      </Link>
      <h1>
        {from.name} <span>→</span> {to.name}
      </h1>
      <div className="route-meta">
        <span>
          <MapPin size={16} />
          {region(from)} to {region(to)}
        </span>
        <span>
          {Math.max(1, Math.round(direct)).toLocaleString("en-IN")} km straight
          line
        </span>
        <Out url={directions}>Directions</Out>
      </div>
      <div className="jump">
        {Object.entries({
          budget: "Budget",
          transport: "Transport",
          sights: "Places",
          safety: "Scams",
        }).map(([id, label]) => (
          <button
            type="button"
            key={id}
            aria-label={"Jump to " + label}
            onClick={() => document.getElementById(id)?.scrollIntoView()}
          >
            {label}
          </button>
        ))}
      </div>
      {(from.kind === "State / UT" || to.kind === "State / UT") && (
        <p className="note">
          Using a state or territory’s centre. Choose a town for a closer
          estimate.
        </p>
      )}
      <div className="route-grid">
        <div className="route-body">
          <section className="panel" id="transport">
            <h2>
              <Route />
              Transport options
            </h2>
            <p className="muted">
              Estimated {round ? "return" : "one-way"} fares for {people}{" "}
              {people === 1 ? "traveller" : "travellers"}. Times are one way.
              Check services and connections before booking.
            </p>
            <div className="modes">
              {choices.map((o) => {
                const Icon = icons[o.mode];
                return (
                  <button
                    key={o.mode}
                    onClick={() => change("mode", o.mode)}
                    aria-pressed={selected.mode === o.mode}
                  >
                    <Icon />
                    <span>
                      {modes[o.mode]}
                      <small>
                        {time(o.hours[0])} – {time(o.hours[1])}
                      </small>
                    </span>
                    <b>{price(o.price)}</b>
                  </button>
                );
              })}
            </div>
            <p className="note">
              {selected.detail}{" "}
              {sea
                ? "Check island access, local transport and any additional ferry connections separately."
                : hills(to) || hills(from)
                  ? "Allow extra time for mountain roads. Check last-mile access, seasonal closures and any trek or permit requirements."
                  : ""}
            </p>
            {selected.hours[0] * (round ? 2 : 1) > days * 12 && (
              <p className="note">
                Travel could take up most of this trip. Consider extra days or a
                faster mode.
              </p>
            )}
            {hubs.length > 0 && (
              <div className="text-sm grid gap-2 pt-1">
                <b>Near {to.name}</b>
                {hubs.map((h) => (
                  <div key={h.id}>
                    {h.kind} ·{" "}
                    <Out url={map(h.lat + "," + h.lon)}>{h.name}</Out> ·{" "}
                    {h.km.toFixed(1)} km
                  </div>
                ))}
                <p className="muted">
                  Straight-line distances. Check passenger service and last-mile
                  access.
                </p>
              </div>
            )}
            <div className="outlinks">
              {!sea && (
                <>
                  <Out url="https://www.irctc.co.in/nget/train-search">
                    IRCTC
                  </Out>
                  <Out url="https://www.redbus.in/">Bus search</Out>
                </>
              )}
              <Out url="https://www.google.com/travel/flights">Flights</Out>
              <Out url={directions}>Route map</Out>
            </div>
          </section>
          <section className="panel" id="sights">
            <h2>
              <Compass />
              Places to visit
            </h2>
            {guide && (
              <div className="guide-banner">
                <img src={"/images/" + guide.slug + ".webp"} alt="" />
                <div>
                  <b>{guide.name} guide</b>
                  <p>
                    {guide.season} · {guide.food}
                  </p>
                  <Link to={"/destinations/" + guide.slug} className="accent">
                    View guide <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            )}
            <p className="muted">
              {partial ? (
                <>
                  Sightseeing data couldn’t load.{" "}
                  <button className="accent" onClick={retry}>
                    Retry
                  </button>
                </>
              ) : places.length ? (
                "Distances are straight line from " +
                to.name +
                ". Check access and opening times before visiting."
              ) : (
                "We have no indexed sights within 80 km. Try the map links below for more local options."
              )}
            </p>
            <div className="sights">
              {places.slice(0, expanded ? 30 : 6).map((p, i) => (
                <a
                  key={p.name}
                  href={map(p.query)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    {p.name}
                    <small>
                      {p.kind}
                      {p.km !== undefined &&
                        " · " +
                          (p.km < 0.1
                            ? "At destination"
                            : p.km.toFixed(1) + " km")}
                    </small>
                  </div>
                  <ArrowUpRight size={16} />
                </a>
              ))}
            </div>
            {places.length > 6 && (
              <button
                className="accent mt-4"
                onClick={() => setExpanded(!expanded)}
              >
                {expanded
                  ? "Show less"
                  : "Show all " + places.length + " places"}
              </button>
            )}
            <div className="outlinks">
              {[
                "Attractions",
                "Restaurants",
                "Hotels",
                "Railway stations",
                "Airports",
              ].map((s) => (
                <Out key={s} url={map(s + " near " + query)}>
                  {s}
                </Out>
              ))}
            </div>
          </section>
          <Advice to={to} stop={places[0]?.name} />
        </div>
        <aside className="panel budget" id="budget">
          <h2>
            <Wallet />
            Trip budget
          </h2>
          <div className="estimate" aria-live="polite">
            {price(total)}
          </div>
          <p className="muted">
            {shortDate(offset(start, 0), true)} · {days - 1}{" "}
            {days === 2 ? "night" : "nights"} · {people}{" "}
            {people === 1 ? "person" : "people"}
          </p>
          <div className="settings">
            {(
              [
                ["days", "Days", days, 14],
                ["people", "Travellers", people, 20],
              ] as const
            ).map(([key, label, count, max]) => (
              <label key={key}>
                {label}
                <select
                  value={count}
                  onChange={(e) => change(key, e.target.value)}
                >
                  {Array.from({ length: max }, (_, i) => (
                    <option key={i}>{i + 1}</option>
                  ))}
                </select>
              </label>
            ))}
          </div>
          <div className="styles">
            {Object.entries(styles).map(([key, label]) => (
              <button
                key={key}
                aria-pressed={style === key}
                onClick={() => change("style", key)}
              >
                {label}
              </button>
            ))}
          </div>
          <label className="round">
            <input
              type="checkbox"
              checked={round}
              onChange={(e) => change("round", e.target.checked ? "1" : "0")}
            />
            Include return journey
          </label>
          <dl>
            {Object.entries({
              ...costs,
              [modes[selected.mode]]: selected.price,
            }).map(([label, cost]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{price(cost)}</dd>
              </div>
            ))}
          </dl>
          <p className="muted mb-4">
            Per person ·{" "}
            {price([
              Math.round(total[0] / people),
              Math.round(total[1] / people),
            ])}
          </p>
          <Link className="primary w-full" to={journeyUrl(trip, true)}>
            Build itinerary <ArrowRight size={18} />
          </Link>
          <details>
            <summary>How we estimate</summary>
            <p>
              Planning ranges use sample daily rates and two guests per room. We
              allow extra for stays and local travel in selected cities, hill
              regions and islands. Overland journeys use straight-line distance
              × {hills(from) || hills(to) ? "1.55" : "1.25"} with estimated
              fares and speeds. No live prices, timetables or direct services
              are verified. Add a buffer for peak dates, permits, transfers and
              detours. The editor starts with rounded midpoints.
            </p>
          </details>
        </aside>
      </div>
    </div>
  );
}
