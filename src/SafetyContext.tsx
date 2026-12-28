import {
  createContext,
  useContext,
  useEffect,
  useState,
  useRef,
  type ReactNode,
} from "react";
import { Link } from "react-router-dom";
import {
  ShieldAlert,
  Download,
  WifiOff,
  X,
  ArrowRight,
  Check,
} from "lucide-react";
import { api, type Trip } from "./lib";
import { distance, type Point } from "./journey";
import {
  guidePoints,
  planned,
  zones,
  tactics,
  type Report,
  type Coords,
} from "./safetyData";
import {
  readPack,
  writePack,
  offlineReady,
  availableReports,
  isConnected,
  type Pack,
} from "./offline";
import { useTravel } from "./state";
type Feed = { id: string; reports: Report[]; checked: number };
function useSafetyState() {
  const { session, notify } = useTravel();
  const [pack, setPack] = useState(readPack);
  const [ready, setReady] = useState<boolean>();
  const [online, setOnline] = useState(isConnected);
  const [point, setPoint] = useState<Point | undefined>(pack?.point);
  const [plan, setPlan] = useState<Trip | undefined>(pack?.trip);
  const [feed, setFeed] = useState<Feed>();
  const [issue, setIssue] = useState("");
  const [revision, setRevision] = useState(0);
  const [radar, setRadar] = useState(false);
  const [gps, setGps] = useState<Coords>();
  const [alert, setAlert] = useState("");
  const [status, setStatus] = useState("");
  const [near, setNear] = useState<Report[]>([]);
  const [tick, setTick] = useState(0);
  const lastFix = useRef<Coords | undefined>(undefined);
  const inside = useRef(new Set<string>());
  const current = feed?.id === point?.id ? feed : undefined;
  const stored = point?.id === pack?.point.id ? pack : undefined;
  const reports = current?.reports || availableReports(stored);
  useEffect(() => {
    if (import.meta.env.PROD) void offlineReady().then(setReady);
    else setReady(false);
    const change = () => setPack(readPack());
    const network = () => setOnline(navigator.onLine);
    const clear = () => {
      setPlan(undefined);
      setPoint(undefined);
      setFeed(undefined);
      setRadar(false);
    };
    addEventListener("yatri-signout", clear);
    addEventListener("online", network);
    addEventListener("offline", network);
    addEventListener("packchange", change);
    addEventListener("storage", change);
    return () => {
      removeEventListener("yatri-signout", clear);
      removeEventListener("online", network);
      removeEventListener("offline", network);
      removeEventListener("packchange", change);
      removeEventListener("storage", change);
    };
  }, []);
  useEffect(() => {
    if (!online || !point) return;
    let alive = true;
    const update = async () => {
      try {
        const list = await api<Report[]>(
          "reports?lat=" + point.lat + "&lon=" + point.lon,
        );
        if (!alive) return;
        const checked = Date.now();
        setFeed({ id: point.id, reports: list, checked });
        setIssue("");
        const active = readPack();
        if (active?.point.id === point.id)
          writePack({ ...active, reports: list, checked });
      } catch {
        if (alive)
          setIssue(
            "Couldn’t refresh reports. Check your connection and retry.",
          );
      }
    };
    setIssue("");
    void update();
    const interval = setInterval(() => {
      if (!document.hidden) void update();
    }, 120000);
    return () => {
      alive = false;
      clearInterval(interval);
    };
  }, [point?.id, session.user?.email, revision, online]);
  useEffect(() => {
    if (!radar) {
      setGps(undefined);
      setAlert("");
      setNear([]);
      inside.current.clear();
      lastFix.current = undefined;
      return;
    }
    if (!navigator.geolocation) {
      setRadar(false);
      setStatus("Location isn’t available on this device.");
      return;
    }
    setStatus("Finding your location…");
    const id = navigator.geolocation.watchPosition(
      ({ coords }) => {
        if (coords.accuracy > 500) {
          setStatus(
            "Location is too approximate for alerts. Enable precise location.",
          );
          setGps(undefined);
          return;
        }
        setStatus("Radar on · keep YatriHub open");
        setGps({ lat: coords.latitude, lon: coords.longitude });
      },
      (e) => {
        setStatus(
          e.code === 1
            ? "Location denied. You can still check planned stops."
            : "Waiting for a better GPS fix. Try moving outdoors.",
        );
        setGps(undefined);
        if (e.code === 1) setRadar(false);
      },
      { enableHighAccuracy: true, maximumAge: 10000, timeout: 30000 },
    );
    return () => navigator.geolocation.clearWatch(id);
  }, [radar]);
  // Only send a coarse search centre after explicit opt-in. Exact fixes stay in memory.
  useEffect(() => {
    if (!radar || !online) return;
    const refresh = setInterval(() => {
      lastFix.current = undefined;
      setTick((v) => v + 1);
    }, 120000);
    return () => clearInterval(refresh);
  }, [radar, online]);
  useEffect(() => {
    if (!radar || !gps || !online) return;
    if (gps.lat < 6 || gps.lat > 38 || gps.lon < 67 || gps.lon > 98) return;
    if (lastFix.current && distance(gps, lastFix.current) < 8) return;
    lastFix.current = gps;
    const lat = gps.lat.toFixed(1),
      lon = gps.lon.toFixed(1);
    api<Report[]>("reports?lat=" + lat + "&lon=" + lon)
      .then((list) => {
        if (lastFix.current === gps) setNear(list);
      })
      .catch(() => {
        if (lastFix.current === gps) {
          lastFix.current = undefined;
          setStatus("Radar on · using saved warnings only");
        }
      });
  }, [gps, online, radar, tick]);
  useEffect(() => {
    if (!radar || !gps) return;
    const found = new Map<string, string>();
    for (const z of zones)
      if (distance(gps, z) <= z.radius)
        found.set(z.name, z.name + " · " + z.title + ". " + z.tip);
    const local =
      current && point && distance(point, gps) < 23
        ? reports
        : [...near, ...reports];
    for (const r of local)
      if (r.trusted && distance(gps, r) < 0.65)
        found.set(
          "report" + r.id,
          "Community alert · " +
            tactics[r.category][0] +
            ". " +
            r.detail +
            " " +
            tactics[r.category][1],
        );
    const alerts = [...found]
      .filter(([id]) => !inside.current.has(id))
      .map(([, text]) => text);
    inside.current = new Set(found.keys());
    if (alerts.length) setAlert(alerts.join(" "));
    if (!found.size) setAlert("");
  }, [gps, radar, near, reports, current, point]);
  function choose(p: Point, t?: Trip) {
    setPoint(p);
    setPlan(t);
  }
  function keep(p: Point, t: Trip) {
    const data: Pack = {
      point: p,
      trip: t,
      reports: current?.reports || availableReports(stored),
      checked: current?.checked || stored?.checked,
      updated: Date.now(),
    };
    if (!writePack(data))
      notify("Storage unavailable. Allow site storage and retry.");
    else notify("Itinerary and safety information saved on this device");
  }
  return {
    point,
    choose,
    plan,
    pack,
    online,
    ready,
    keep,
    radar,
    gps,
    status,
    alert,
    setAlert,
    toggle: () => {
      setStatus("");
      setRadar(!radar);
    },
    reports,
    issue,
    checked: current?.checked || stored?.checked,
    refresh: () => setRevision((r) => r + 1),
  };
}
const Safety = createContext<ReturnType<typeof useSafetyState> | null>(null);
export const useSafety = () => useContext(Safety)!;
export function SafetyProvider({ children }: { children: ReactNode }) {
  const value = useSafetyState();
  return (
    <Safety.Provider value={value}>
      {!value.online && (
        <div className="off-notice">
          <WifiOff size={16} />
          Offline · <Link to="/offline">Open travel kit</Link>
        </div>
      )}
      {value.alert && (
        <div role="alert" className="radar-alert">
          <ShieldAlert />
          <span>{value.alert}</span>
          <button
            aria-label="Dismiss proximity alert"
            onClick={() => value.setAlert("")}
          >
            <X />
          </button>
        </div>
      )}
      {children}
    </Safety.Provider>
  );
}
export function TripSafety({
  trip,
  compact = false,
}: {
  trip: Trip;
  compact?: boolean;
}) {
  const target = trip.journey?.to || guidePoints[trip.destination];
  const { choose, keep, pack, ready, reports, point } = useSafety();
  const serialized = JSON.stringify(trip);
  useEffect(() => {
    if (target) choose(target, trip);
  }, [target?.id, serialized]);
  if (!target) return null;
  const saved =
    ready === true &&
    pack?.point.id === target.id &&
    JSON.stringify(pack.trip) === serialized;
  const warnings = planned(target, trip.itinerary.flat());
  const trusted =
    point?.id === target.id ? reports.filter((r) => r.trusted) : [];
  return (
    <div className={"trip-safety " + (compact ? "small" : "")}>
      {warnings.map((warning) => (
        <div key={warning.name} className="trip-alert">
          <ShieldAlert size={19} />
          <div>
            <b>
              Near {warning.name} · {warning.title}
            </b>
            <p>
              {warning.tip}{" "}
              <a href={warning.link} target="_blank" rel="noreferrer">
                Source
              </a>
            </p>
          </div>
        </div>
      ))}
      {!!trusted.length && (
        <div className="trip-alert">
          <ShieldAlert size={19} />
          <div>
            <b>
              {trusted.length} community alert{trusted.length === 1 ? "" : "s"}{" "}
              near {target.name}
            </b>
            <p>
              {trusted[0].detail} {tactics[trusted[0].category][1]}
            </p>
          </div>
        </div>
      )}
      <div className="kit-actions">
        <Link to="/safety" className="accent">
          Safety & prices <ArrowRight size={15} />
        </Link>
        <button
          type="button"
          disabled={!ready || saved}
          className="kit-btn"
          onClick={() => keep(target, trip)}
        >
          {saved ? <Check size={16} /> : <Download size={16} />}
          {saved
            ? "Available offline"
            : pack
              ? "Update offline kit"
              : "Keep offline"}
        </button>
        {pack && (
          <Link className="accent" to="/offline">
            Open kit
          </Link>
        )}
      </div>
      {!saved && (
        <small>
          {ready === false
            ? "Offline storage requires a supported browser and a secure production build."
            : "Saves this plan, notes and warnings on this browser. Replaces the previous kit. Use on a private device."}
        </small>
      )}
    </div>
  );
}
