import { Link } from "react-router-dom";
import {
  Phone,
  MapPin,
  ArrowUpRight,
  Trash2,
  WifiOff,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { useSafety } from "./SafetyContext";
import {
  advice,
  contacts,
  delhiCab,
  planned,
  tactics,
  type Coords,
} from "./safetyData";
import { type Point, total, distance } from "./journey";
import { money, shortDate, offset } from "./lib";
import { availableReports, writePack } from "./offline";
import { Modal } from "./state";
export const mapLink = (s: string) =>
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(s);
export const safeStops = [
  {
    name: "Delhi Tourism desk",
    address: "New Delhi Railway Station, Paharganj exit gate 1",
    lat: 28.6429,
    lon: 77.2195,
    url: "https://delhitourism.gov.in/contactus/contactus.html",
  },
  {
    name: "Delhi Tourism travel desk",
    address: "Dilli Haat, INA, Delhi",
    lat: 28.5733,
    lon: 77.2075,
    url: "https://delhitourism.gov.in/contactus/contactus.html",
  },
  {
    name: "Delhi Airport transport",
    address: "Terminal 3, Delhi Airport",
    lat: 28.5562,
    lon: 77.1,
    url: delhiCab,
  },
  {
    name: "Rajasthan Tourism",
    address: "Paryatan Bhawan, M.I. Road, Jaipur",
    lat: 26.9182,
    lon: 75.798,
    url: "https://www.tourism.rajasthan.gov.in/contact-us.html",
  },
  {
    name: "Official ticket window",
    address: "Taj Mahal West Gate, Agra",
    lat: 27.172,
    lon: 78.039,
    url: "https://www.tajmahal.gov.in/ticketing.aspx",
  },
];
export function CallList({ point }: { point?: Point }) {
  return (
    <div className="call-list">
      {contacts(point).map(([num, name, url]) => (
        <div key={num}>
          <a className="dial" href={"tel:" + num}>
            <Phone size={17} />
            <b>{num}</b>
            <span>{name}</span>
          </a>
          <a
            aria-label={name + " source"}
            href={url}
            target="_blank"
            rel="noreferrer"
          >
            <ArrowUpRight size={16} />
          </a>
        </div>
      ))}
    </div>
  );
}
export function Help({ point }: { point?: Point }) {
  const [here, setHere] = useState<Coords>();
  const [message, setMessage] = useState("");
  const locate = () => {
    if (!navigator.geolocation) {
      setMessage("Location unavailable. Search by destination instead.");
      return;
    }
    setMessage("Finding your position…");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setHere({ lat: coords.latitude, lon: coords.longitude });
        setMessage("");
      },
      () =>
        setMessage(
          "Location unavailable. Use the destination search or check your location settings.",
        ),
      { timeout: 12000, maximumAge: 30000 },
    );
  };
  const base = here || point;
  const stops = base ? safeStops.filter((s) => distance(base, s) <= 40) : [];
  const where = base ? base.lat + "," + base.lon : "me";
  return (
    <div className="help-grid">
      <section className="panel">
        <h2>Call for help</h2>
        <p className="muted">
          India-wide helplines
          {point ? " and available contacts for " + point.name : ""}. Calls
          require phone service.
        </p>
        <CallList point={point} />
      </section>
      <section className="panel">
        <h2>Find help nearby</h2>
        <p className="muted">
          {here
            ? "Using your current coordinates"
            : point
              ? "Searching near " + point.name
              : "Choose a location or use your device."}{" "}
          · Map searches open Google Maps and share the search location.
        </p>
        <button
          className="accent my-3"
          onClick={() => (here ? setHere(undefined) : locate())}
        >
          <MapPin size={16} />
          {here ? "Clear location" : "Use my location once"}
        </button>
        {message && <p role="status">{message}</p>}
        <div className="lookup">
          {[
            "Police stations",
            "Hospitals",
            "Embassies and consulates",
            "Tourist information centres",
          ].map((s) => (
            <a
              key={s}
              href={mapLink(s + " near " + where)}
              target="_blank"
              rel="noreferrer"
            >
              {s}
              <ArrowUpRight size={16} />
            </a>
          ))}
        </div>
        <p className="muted">
          Map listings can change. Confirm hours and access with the office. In
          immediate danger, call 112.
        </p>
      </section>
      <section className="panel">
        <h2>Official assistance points</h2>
        <p className="muted">
          Locations from agency directories. Pins are approximate. A listing
          cannot guarantee safety or opening hours.
        </p>
        {stops.map((s) => (
          <div className="desk" key={s.address}>
            <b>{s.name}</b>
            <p>{s.address}</p>
            <div className="outlinks">
              <a
                className="accent"
                href={mapLink(s.address)}
                target="_blank"
                rel="noreferrer"
              >
                Directions
              </a>
              <a
                className="accent"
                href={s.url}
                target="_blank"
                rel="noreferrer"
              >
                Official source
              </a>
            </div>
          </div>
        ))}
        {!stops.length && (
          <p className="mt-3">
            No verified desk listed {base ? "within 40 km" : "for this area"}.{" "}
            <a className="accent" href="tel:1363">
              Call 1363
            </a>{" "}
            to ask for a tourist office.
          </p>
        )}
      </section>
      <section className="panel">
        <h2>Official transport</h2>
        <p className="muted">
          Check the operator’s own booking page. Confirm your pickup, vehicle
          and fare before boarding.
        </p>
        <div className="lookup">
          {[
            [
              "IRCTC train bookings",
              "https://www.irctc.co.in/nget/train-search",
            ],
            [
              "Indian Railways support",
              "https://railmadad.indianrailways.gov.in/",
            ],
            ["Delhi Airport taxi counters", delhiCab],
            ["Delhi Metro", "https://delhimetrorail.com/"],
            ["Rajasthan state buses", "https://rsrtconline.rajasthan.gov.in/"],
            ["Karnataka state buses", "https://ksrtc.in/"],
          ].map(([name, href]) => (
            <a href={href} key={name} target="_blank" rel="noreferrer">
              {name}
              <ArrowUpRight size={16} />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
export function OfflineKit() {
  const { pack, online, ready } = useSafety();
  const [remove, setRemove] = useState(false);
  const point = pack?.point,
    trip = pack?.trip;
  const bulletin = point && advice(point);
  return (
    <section className="wrap page safe-page">
      <div className="section-title">
        <h1>Offline travel kit</h1>
        <Link className="accent" to="/safety">
          Safety centre <ShieldCheck size={18} />
        </Link>
      </div>
      <div className="help-grid">
        <div className="panel">
          {trip && pack && point ? (
            <>
              <h2>
                {trip.journey ? trip.journey.from.name + " → " : ""}
                {point.name}
              </h2>
              <p className="muted">
                Saved {new Date(pack.updated).toLocaleString("en-IN")} ·{" "}
                {trip.travellers} travelling · {money(total(trip))}
              </p>
              {trip.itinerary.map((day, i) => (
                <div className="desk" key={i}>
                  <b>
                    Day {i + 1} · {shortDate(offset(trip.start, i), true)}
                  </b>
                  {day.map((s, j) => (
                    <p key={j}>{s}</p>
                  ))}
                  {!day.length && <p>Open day</p>}
                </div>
              ))}
              {trip.notes && (
                <p className="whitespace-pre-wrap mt-3">{trip.notes}</p>
              )}
              <button
                className="danger mt-5 inline-flex gap-2"
                onClick={() => setRemove(true)}
              >
                <Trash2 size={17} />
                Remove from device
              </button>
            </>
          ) : (
            <>
              <h2>
                <WifiOff />
                No offline trip yet
              </h2>
              <p>
                Choose “Keep offline” from your journey or itinerary while
                connected. It stores one plan, including notes, on this browser.
              </p>
              <Link className="accent mt-4" to="/">
                Plan a trip
              </Link>
            </>
          )}
          {ready === false && (
            <p className="note mt-3">
              This browser could not prepare offline access.
            </p>
          )}
        </div>
        <div className="panel">
          <h2>Emergency contacts</h2>
          <p className="muted">Phone service is required to call.</p>
          <CallList point={point} />
        </div>
        <div className="panel">
          <h2>Scam precautions</h2>
          {bulletin && <p className="note">{bulletin[2]}</p>}
          {point &&
            planned(point, trip?.itinerary.flat()).map((z) => (
              <div className="desk" key={z.name}>
                <b>
                  {z.name} · {z.title}
                </b>
                <p>{z.tip}</p>
              </div>
            ))}
          {["taxi", "ticket", "detour", "payment"].map((k) => (
            <div key={k} className="desk">
              <b>{tactics[k as keyof typeof tactics][0]}</b>
              <p>{tactics[k as keyof typeof tactics][1]}</p>
            </div>
          ))}
        </div>
        <div className="panel">
          <h2>Saved community reports</h2>
          <p className="muted">
            {pack?.checked
              ? "Last checked " + new Date(pack.checked).toLocaleString("en-IN")
              : "No report update saved."}{" "}
            {online ? "" : "Offline. Updates require internet access."}
          </p>
          {availableReports(pack).map((r) => (
            <div className="desk" key={r.id}>
              <b>
                {tactics[r.category][0]} ·{" "}
                {r.trusted ? "Community confirmed" : "Unconfirmed"}
              </b>
              <p>{r.detail}</p>
              <p>{tactics[r.category][1]}</p>
            </div>
          ))}
          {!availableReports(pack).length && (
            <p className="mt-3">
              No current reports saved. Stay alert even where there are no
              reports.
            </p>
          )}
        </div>
      </div>
      {remove && (
        <Modal title="Remove offline kit?" close={() => setRemove(false)}>
          <p>This clears the browser copy. Your account trips stay saved.</p>
          <button
            className="primary mt-5"
            onClick={() => {
              writePack();
              setRemove(false);
            }}
          >
            Remove kit
          </button>
        </Modal>
      )}
    </section>
  );
}
