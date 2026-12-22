import {
  CalendarDays,
  MapPin,
  CircleDot,
  ArrowLeftRight,
  Users,
  Minus,
  Plus,
  Search,
  ChevronDown,
  X,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { DayPicker, type DateRange } from "react-day-picker";
import { useNavigate } from "react-router-dom";
import { localDate, shortDate } from "./lib";
import { search, region, type Place } from "./atlas";
type Field = "from" | "to";
type Selection = { text: string; place?: Place };
const labels = { from: "Source", to: "Destination" };

export default function SearchBar() {
  const [open, setOpen] = useState("");
  const [fields, setFields] = useState<Record<Field, Selection>>({
    from: { text: "" },
    to: { text: "" },
  });
  const [results, setResults] = useState<Place[]>([]);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [active, setActive] = useState(-1);
  const [pending, setPending] = useState(false);
  const request = useRef(0);
  const query = open === "from" || open === "to" ? fields[open].text : "";
  useEffect(() => {
    let current = true;
    setResults([]);
    setActive(-1);
    if (open !== "from" && open !== "to") return;
    setStatus("Finding places…");
    const timer = setTimeout(
      () =>
        search(query)
          .then((list) => {
            if (!current) return;
            setResults(list);
            setStatus(
              list.length
                ? ""
                : "No match. Try a nearby town or a different spelling.",
            );
          })
          .catch(() => {
            if (current)
              setStatus(
                "Couldn’t load places. Check your connection and try again.",
              );
          }),
      80,
    );
    return () => {
      current = false;
      clearTimeout(timer);
    };
  }, [query, open]);
  const [range, setRange] = useState<DateRange>();
  const [people, setPeople] = useState(2);
  const root = useRef<HTMLFormElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open)
      root.current
        ?.querySelector(".popover")
        ?.scrollIntoView({ block: "nearest" });
  }, [open]);
  useEffect(() => {
    const outside = (e: Event) => {
      if (!root.current?.contains(e.target as Node)) setOpen("");
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, []);
  function change(k: Field, text: string, place?: Place) {
    request.current++;
    setPending(false);
    setError("");
    setFields((prev) => ({ ...prev, [k]: { text, place } }));
    setOpen(place ? "" : k);
  }
  function focus(k: Field) {
    root.current?.querySelector<HTMLInputElement>("[name=" + k + "]")?.focus();
    setOpen(k);
  }
  function location(k: Field) {
    const visible = open === k;
    const value = fields[k].text;
    return (
      <div className={"segment where " + k}>
        {k === "from" ? <CircleDot /> : <MapPin />}
        <label>
          {k === "from" ? "From" : "To"}
          <input
            name={k}
            aria-label={labels[k]}
            value={value}
            placeholder={k === "from" ? "Starting city" : "Destination"}
            autoComplete="off"
            maxLength={120}
            role="combobox"
            aria-expanded={visible}
            aria-controls={visible ? "places" : undefined}
            aria-autocomplete="list"
            aria-activedescendant={
              visible && active >= 0 ? "option-" + active : undefined
            }
            onClick={() => setOpen(k)}
            onFocus={(e) => {
              e.target.select();
              setOpen(k);
            }}
            onChange={(e) => change(k, e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault();
                setOpen(k);
                if (!results.length) return;
                const i =
                  e.key === "ArrowDown"
                    ? (active + 1) % results.length
                    : active < 1
                      ? results.length - 1
                      : active - 1;
                setActive(i);
                document
                  .getElementById("option-" + i)
                  ?.scrollIntoView({ block: "nearest" });
              } else if (e.key === "Enter" && visible && results[active]) {
                e.preventDefault();
                change(k, results[active].name, results[active]);
              }
            }}
          />
        </label>
        {value && (
          <button
            type="button"
            aria-label={"Clear " + labels[k].toLowerCase()}
            onClick={() => {
              change(k, "");
              focus(k);
            }}
          >
            <X size={15} />
          </button>
        )}
        {visible && (
          <div className="popover choices">
            <strong>
              {error ||
                status ||
                (value ? "Matching places" : "Popular places")}
            </strong>
            <div
              id="places"
              role="listbox"
              aria-label={labels[k] + " suggestions"}
            >
              {results.map((p, i) => (
                <button
                  type="button"
                  key={p.id}
                  id={"option-" + i}
                  role="option"
                  aria-selected={active === i}
                  onClick={() => change(k, p.name, p)}
                >
                  <MapPin size={17} />
                  <span>
                    {p.match ? p.name + " · " + p.match : p.name}
                    <small>
                      {p.kind} · {region(p)}
                    </small>
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }
  const dates = range?.from
    ? shortDate(range.from) +
      (range.to && range.from < range.to ? " – " + shortDate(range.to) : "")
    : "Add dates";
  return (
    <form
      className="searchbar"
      ref={root}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen("");
      }}
      onSubmit={async (e) => {
        e.preventDefault();
        const id = ++request.current;
        setPending(true);
        setError("");
        const chosen: Place[] = [];
        for (const k of ["from", "to"] as const) {
          const field = fields[k];
          let p = field.place;
          if (!p && field.text.trim()) {
            try {
              const [first, next] = await search(field.text);
              if (id !== request.current) return;
              if (
                first &&
                first.exact &&
                (!next?.exact ||
                  (first.score >= 50 && first.score - next.score > 8))
              )
                p = first;
            } catch {
              setPending(false);
              focus(k);
              setError("Couldn’t load places. Try again.");
              return;
            }
          }
          if (!p || p.id === chosen[0]?.id) {
            setPending(false);
            focus(k);
            setError(
              p
                ? "Choose a different destination."
                : "Choose a " + labels[k].toLowerCase() + " from the list.",
            );
            return;
          }
          chosen.push(p);
        }
        const params = new URLSearchParams({
          from: chosen[0].id,
          to: chosen[1].id,
          people: String(people),
        });
        if (range?.from) {
          params.set("start", localDate(range.from));
          params.set(
            "days",
            String(
              1 +
                Math.round(
                  ((range.to || range.from).getTime() - range.from.getTime()) /
                    86400000,
                ),
            ),
          );
        }
        navigate("/journey?" + params);
      }}
    >
      {location("from")}
      <button
        type="button"
        aria-label="Swap places"
        className="swap"
        onClick={() => {
          request.current++;
          setPending(false);
          setFields({ from: fields.to, to: fields.from });
          setOpen("");
          setError("");
        }}
      >
        <ArrowLeftRight size={16} />
      </button>
      {location("to")}
      <div className="segment when">
        <button
          type="button"
          aria-expanded={open === "when"}
          onClick={() => setOpen(open === "when" ? "" : "when")}
        >
          <CalendarDays />
          <span>
            Dates<small>{dates}</small>
          </span>
        </button>
        {open === "when" && (
          <div className="popover dates">
            <strong>Choose up to 14 days</strong>
            <DayPicker
              mode="range"
              selected={range}
              defaultMonth={range?.from}
              onSelect={setRange}
              resetOnSelect
              max={13}
              disabled={{ before: new Date() }}
            />
            <div className="flex items-center justify-between">
              <button type="button" onClick={() => setRange(undefined)}>
                Clear
              </button>
              <button
                type="button"
                className="accent"
                onClick={() => setOpen("")}
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
      <div className="segment people">
        <button
          type="button"
          aria-expanded={open === "people"}
          onClick={() => setOpen(open === "people" ? "" : "people")}
        >
          <Users />
          <span>
            Travellers
            <small>
              {people} {people === 1 ? "traveller" : "travellers"}
            </small>
          </span>
          <ChevronDown size={16} className="chevron" />
        </button>
        {open === "people" && (
          <div className="popover flex gap-3 items-center">
            <strong>Travellers</strong>
            <button
              className="circle"
              type="button"
              aria-label="Remove traveller"
              disabled={people === 1}
              onClick={() => setPeople(people - 1)}
            >
              <Minus size={16} />
            </button>
            {people}
            <button
              className="circle"
              type="button"
              aria-label="Add traveller"
              disabled={people === 20}
              onClick={() => setPeople(people + 1)}
            >
              <Plus size={16} />
            </button>
          </div>
        )}
      </div>
      <button className="primary" disabled={pending}>
        <Search size={20} />
        {pending ? "Finding…" : "Plan trip"}
      </button>
    </form>
  );
}
