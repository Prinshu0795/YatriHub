import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Trash2,
  Plus,
  MapPin,
  Printer,
  CalendarDays,
  Users,
  Wallet,
  Check,
  Route,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  Link,
  useBlocker,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import {
  api,
  type Trip,
  type Guide,
  type Session,
  makeTrip,
  photo,
  offset,
  shortDate,
  money,
  maps,
} from "./lib";
import { useTravel, Modal } from "./state";
import { Empty, Missing } from "./Explore";
import { TripSafety } from "./SafetyContext";
import { clearTrip, readPack, writePack } from "./offline";
import { fare, total, modes, journeyUrl, type Point } from "./journey";

export function routeGuide(to: Point, stops: string[]): Guide {
  return {
    name: to.name,
    state: to.state,
    stops: [...new Set(stops)],
    slug: "india",
    category: "",
    budget: 0,
    season: "",
    description: "",
    food: "",
    source: "",
  };
}

export function Trips() {
  const { session, guides } = useTravel();
  if (!session.user)
    return (
      <Empty
        title="My trips"
        message="Sign in to see your itineraries and travel notes."
        login
      />
    );
  if (!session.trips.length)
    return (
      <Empty
        title="Your first trip starts here"
        message="Choose a destination and save a plan to see it here."
      />
    );
  return (
    <section className="wrap page">
      <div className="section-title">
        <h1>My trips</h1>
        <Link className="accent" to="/">
          <Plus size={18} />
          New trip
        </Link>
      </div>
      <div className="grid gap-4">
        {session.trips.map((t) => {
          const g = guides.find((g) => g.slug === t.destination);
          return (
            <Link key={t.id} className="trip-row" to={"/trips/" + t.id}>
              {g ? (
                <img alt="" src={photo(g.slug)} />
              ) : (
                <Route className="mx-3 text-orange" />
              )}
              <div>
                <h3>
                  {t.journey
                    ? t.journey.from.name + " → " + t.journey.to.name
                    : g?.name}
                </h3>
                <p>
                  {shortDate(offset(t.start, 0), true)} · {t.itinerary.length}{" "}
                  {t.itinerary.length === 1 ? "day" : "days"}
                </p>
                <p>
                  {t.travellers}{" "}
                  {t.travellers === 1 ? "traveller" : "travellers"} ·{" "}
                  {money(total(t))}
                </p>
              </div>
              <ArrowRight className="ml-auto" />
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export function Planner() {
  const { id, slug } = useParams();
  const { guides, session } = useTravel();
  const [params] = useSearchParams();
  if (id && !session.user)
    return (
      <Empty title="Private trip" message="Sign in to view your plan." login />
    );
  const original = session.trips.find((t) => String(t.id) === id);
  const guide = original?.journey
    ? routeGuide(original.journey.to, original.itinerary.flat())
    : guides.find((g) => g.slug === (slug || original?.destination));
  if (!guide || (!original && id)) return <Missing />;
  return (
    <Editor
      key={String(id || slug) + "-" + original?.revision}
      g={guide}
      initial={original || makeTrip(guide, params)}
    />
  );
}

export function Editor({ g, initial }: { g: Guide; initial: Trip }) {
  const { account, busy, setSession, notify } = useTravel();
  const navigate = useNavigate();
  const [trip, setTrip] = useState(initial);
  const [confirm, setConfirm] = useState<number | "trip">();
  const { id, itinerary, travellers, budget, start, revision } = trip;
  const changed = JSON.stringify(trip) !== JSON.stringify(initial);
  const blocker = useBlocker(
    ({ nextLocation }) => changed && !nextLocation.state?.finished,
  );
  useEffect(() => {
    if (!changed) return;
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = true;
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [changed]);
  function update(data: Partial<Trip>) {
    setTrip((prev) => ({ ...prev, ...data }));
  }
  function setDay(day: number, stops: string[]) {
    update({
      itinerary: itinerary.map((current, i) => (i === day ? stops : current)),
    });
  }
  function save() {
    if (itinerary.some((day) => day.some((s) => !s.trim()))) {
      notify("Enter a place or remove the blank stop.");
      return;
    }
    account(async () => {
      const result = await api<{ id: number }>(
        id ? "trips/" + id : "trips",
        id ? "PUT" : "POST",
        trip,
      );
      const session = await api<Session>("session");
      const pack = readPack();
      const stored = session.trips.find((t) => t.id === result.id);
      const sameDraft =
        !id &&
        pack &&
        !pack.trip.id &&
        pack.trip.start === initial.start &&
        pack.trip.destination === initial.destination &&
        pack.trip.journey?.from.id === initial.journey?.from.id &&
        pack.trip.journey?.to.id === initial.journey?.to.id;
      const stale =
        pack &&
        stored &&
        (pack.trip.id === result.id || sameDraft) &&
        !writePack({ ...pack, trip: stored, updated: Date.now() });
      setSession(session);
      navigate("/trips/" + result.id, {
        replace: true,
        state: { finished: true },
      });
      notify(
        stale
          ? "Online trip saved. Please update the offline kit."
          : "Trip saved",
      );
    });
  }
  function remove() {
    if (confirm === "trip") {
      account(async () => {
        const data = await api<Session>("trips/" + id, "DELETE", { revision });
        clearTrip(id);
        navigate("/trips", { replace: true, state: { finished: true } });
        setSession(data);
        notify("Trip deleted");
      });
    } else update({ itinerary: itinerary.filter((_, i) => i !== confirm) });
    setConfirm(undefined);
  }
  return (
    <section className="wrap page">
      <Link
        className="back"
        to={
          id
            ? "/trips"
            : initial.journey
              ? journeyUrl(initial)
              : "/destinations/" + g.slug
        }
      >
        <ArrowLeft size={17} />
        {id
          ? "My trips"
          : initial.journey
            ? "Trip overview"
            : g.name + " guide"}
      </Link>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          save();
        }}
      >
        <div className="section-title">
          <h1>{g.name} itinerary</h1>
          <div className="flex gap-2 actions">
            <button
              type="button"
              className="circle"
              title="Print itinerary"
              aria-label="Print itinerary"
              onClick={() => window.print()}
            >
              <Printer size={18} />
            </button>
            <button
              className="primary"
              disabled={busy || Boolean(id && !changed)}
            >
              <Check size={18} />
              {id ? (changed ? "Save changes" : "Saved") : "Save trip"}
            </button>
          </div>
        </div>
        <TripSafety trip={trip} compact />
        <div className="editor">
          <aside className="panel">
            {trip.journey ? (
              <div className="mb-5">
                <b>
                  {trip.journey.from.name} → {trip.journey.to.name}
                </b>
                <p className="muted text-sm my-2">
                  {modes[trip.journey.mode]} ·{" "}
                  {trip.journey.round ? "Return" : "One way"} ·{" "}
                  {money(fare(trip))}
                </p>
                <Link className="accent" to={journeyUrl(initial)}>
                  View route and costs
                </Link>
              </div>
            ) : (
              <img
                alt=""
                className="rounded-xl w-full h-36 object-cover mb-5"
                src={photo(g.slug)}
              />
            )}
            <label>
              <span className="line">
                <CalendarDays />
                Start date
              </span>
              <input
                type="date"
                required
                min="1900-01-01"
                max="2100-12-31"
                value={start}
                onChange={(e) => update({ start: e.target.value })}
              />
            </label>
            <label>
              <span className="line">
                <Users />
                Travellers
              </span>
              <input
                type="number"
                required
                min={1}
                max={20}
                value={travellers || ""}
                onChange={(e) => update({ travellers: Number(e.target.value) })}
              />
            </label>
            <label>
              <span className="line">
                <Wallet />
                Daily budget per person (₹)
              </span>
              <input
                type="number"
                required
                min={1}
                max={1000000}
                value={budget || ""}
                onChange={(e) => update({ budget: Number(e.target.value) })}
              />
            </label>
            <hr className="border-stone-200 my-4" />
            <div className="flex items-center justify-between">
              Total budget{" "}
              <strong className="text-xl">{money(total(trip))}</strong>
            </div>
            <p className="muted text-sm mt-2">
              Your estimate for {itinerary.length}{" "}
              {itinerary.length === 1 ? "day" : "days"} including stays, meals
              and local travel.{" "}
              {trip.journey
                ? "Includes the journey estimate shown above."
                : "Excludes travel to " + g.name + "."}
            </p>
            {id && (
              <button
                className="danger mt-6"
                type="button"
                onClick={() => setConfirm("trip")}
              >
                Delete trip
              </button>
            )}
          </aside>
          <div className="grid gap-5 min-w-0">
            <datalist id="suggestions">
              {g.stops.map((stop) => (
                <option key={stop}>{stop}</option>
              ))}
            </datalist>
            {itinerary.map((day, i) => {
              const move = (j: number, delta: number) => {
                const next = day.slice();
                next.splice(j + delta, 0, ...next.splice(j, 1));
                setDay(i, next);
              };
              const route = day
                .filter((s) => s.trim())
                .map((s) => encodeURIComponent(s + ", " + g.name + ", India"));
              return (
                <div key={i} className="panel day">
                  <div className="flex items-center gap-3 mb-5">
                    <h3>Day {i + 1}</h3>
                    <span className="muted text-sm">
                      {start && shortDate(offset(start, i), true)}
                    </span>
                    {itinerary.length > 1 && (
                      <button
                        type="button"
                        aria-label={"Remove day " + (i + 1)}
                        className="ml-auto"
                        onClick={() => setConfirm(i)}
                      >
                        <Trash2 size={17} />
                      </button>
                    )}
                  </div>
                  {day.map((stop, j) => (
                    <div className="activity" key={j}>
                      <a
                        className="accent"
                        href={maps(g, stop)}
                        aria-label={"Find " + stop + " on map"}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <MapPin size={18} />
                      </a>
                      <input
                        list="suggestions"
                        required
                        placeholder="Enter a place"
                        aria-label={"Day " + (i + 1) + " stop " + (j + 1)}
                        value={stop}
                        maxLength={120}
                        onChange={(e) =>
                          setDay(
                            i,
                            day.map((s, k) => (k === j ? e.target.value : s)),
                          )
                        }
                      />
                      <span className="print-only">{stop}</span>
                      <button
                        type="button"
                        aria-label="Move up"
                        disabled={j === 0}
                        onClick={() => move(j, -1)}
                      >
                        <ArrowUp />
                      </button>
                      <button
                        type="button"
                        aria-label="Move down"
                        disabled={j === day.length - 1}
                        onClick={() => move(j, 1)}
                      >
                        <ArrowDown />
                      </button>
                      <button
                        type="button"
                        aria-label={"Remove " + stop}
                        onClick={() =>
                          setDay(
                            i,
                            day.filter((_, k) => k !== j),
                          )
                        }
                      >
                        <X />
                      </button>
                    </div>
                  ))}
                  <div className="flex justify-between mt-4 gap-2 flex-wrap">
                    <button
                      type="button"
                      className="accent"
                      disabled={day.length >= 10}
                      onClick={() => setDay(i, [...day, ""])}
                    >
                      <Plus size={17} />
                      Add stop
                    </button>
                    {route.length >= 2 && (
                      <a
                        className="line text-sm"
                        href={
                          "https://www.google.com/maps/dir/" + route.join("/")
                        }
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Route />
                        View route
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
            {itinerary.length < 14 && (
              <button
                type="button"
                className="add"
                onClick={() => update({ itinerary: [...itinerary, []] })}
              >
                <Plus size={18} />
                Add day
              </button>
            )}
            <label className="panel">
              Travel notes
              <textarea
                placeholder="Ideas, reservations or reminders…"
                rows={4}
                value={trip.notes}
                maxLength={4000}
                onChange={(e) => update({ notes: e.target.value })}
              />
              <span className="print-only whitespace-pre-wrap">
                {trip.notes}
              </span>
            </label>
            <button
              className="primary justify-self-end"
              disabled={busy || Boolean(id && !changed)}
            >
              {id ? (changed ? "Save changes" : "Saved") : "Save trip"}
            </button>
          </div>
        </div>
      </form>
      {blocker.state === "blocked" && (
        <Modal title="Discard changes?" close={blocker.reset}>
          <p className="muted mb-6">
            You have unsaved itinerary changes. Leaving this page will discard
            them.
          </p>
          <div className="flex gap-5 justify-end items-center">
            <button onClick={blocker.reset}>Keep editing</button>
            <button className="primary" onClick={blocker.proceed}>
              Discard
            </button>
          </div>
        </Modal>
      )}
      {confirm !== undefined && (
        <Modal
          title={
            confirm === "trip"
              ? "Delete trip?"
              : "Remove day " + (confirm + 1) + "?"
          }
          close={() => setConfirm(undefined)}
        >
          <p className="muted mb-6">
            {confirm === "trip"
              ? "This removes the entire itinerary and notes from your account."
              : "This removes the day and its stops from your itinerary."}
          </p>
          <div className="flex gap-6 justify-end items-center">
            <button onClick={() => setConfirm(undefined)}>Cancel</button>
            <button className="primary" onClick={remove}>
              Confirm
            </button>
          </div>
        </Modal>
      )}
    </section>
  );
}
