import {
  CalendarDays,
  MapPin,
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
import { localDate, matches, shortDate, type Guide } from "./lib";
import { useTravel } from "./state";

export default function SearchBar() {
  const { guides } = useTravel();
  const [open, setOpen] = useState("");
  const [where, setWhere] = useState("");
  const [range, setRange] = useState<DateRange>();
  const [people, setPeople] = useState(2);
  const root = useRef<HTMLFormElement>(null);
  const navigate = useNavigate();
  const results = guides.filter((g) => matches(g, where));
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
  function pick(g: Guide) {
    setWhere(g.name);
    setOpen("");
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
      onSubmit={(e) => {
        e.preventDefault();
        const g =
          results.find(
            (g) => g.name.toLowerCase() === where.trim().toLowerCase(),
          ) || (results.length === 1 ? results[0] : undefined);
        if (!where.trim() || !g) {
          setOpen("where");
          root.current?.querySelector("input")?.focus();
          return;
        }
        const params = new URLSearchParams({ people: String(people) });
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
        navigate("/plan/" + g.slug + "?" + params);
      }}
    >
      <div className="segment where">
        <MapPin />
        <label>
          Destination
          <input
            value={where}
            aria-label="Destination"
            placeholder="Where to?"
            autoComplete="off"
            onClick={() => setOpen("where")}
            onFocus={() => setOpen("where")}
            onChange={(e) => {
              setWhere(e.target.value);
              setOpen("where");
            }}
          />
        </label>
        {where && (
          <button
            type="button"
            aria-label="Clear destination"
            onClick={() => {
              setWhere("");
              root.current?.querySelector("input")?.focus();
            }}
          >
            <X size={16} />
          </button>
        )}
        {open === "where" && (
          <div className="popover choices">
            <strong>
              {where ? "Matching destinations" : "Popular destinations"}
            </strong>
            {!results.length && (
              <p className="muted p-3">
                No match. Try a city, state or attraction.
              </p>
            )}
            {results.map((g) => (
              <button type="button" key={g.slug} onClick={() => pick(g)}>
                <MapPin size={18} />
                {g.name}
                <small>{g.state}</small>
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="segment when">
        <button
          type="button"
          aria-expanded={open === "when"}
          onClick={() => setOpen(open === "when" ? "" : "when")}
        >
          <CalendarDays />
          <span>
            Travel dates<small>{dates}</small>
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
      <button className="primary">
        <Search size={20} />
        Plan trip
      </button>
    </form>
  );
}
