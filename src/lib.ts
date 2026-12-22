export type Guide = {
  slug: string;
  name: string;
  state: string;
  category: string;
  budget: number;
  season: string;
  description: string;
  food: string;
  stops: string[];
  source: string;
};
export type Trip = {
  journey?: import("./journey").Journey;
  id?: number;
  revision?: number;
  destination: string;
  travellers: number;
  start: string;
  budget: number;
  itinerary: string[][];
  notes: string;
};
export type Session = {
  user: null | { name: string; email: string };
  saved: string[];
  trips: Trip[];
  token: string;
};

let csrf = "";
export async function api<T>(
  path: string,
  method = "GET",
  data: unknown = {},
): Promise<T> {
  const res = await fetch("/api/" + path, {
    method,
    headers:
      method === "GET"
        ? {}
        : { "Content-Type": "application/json", "X-CSRF-Token": csrf },
    body: method === "GET" ? undefined : JSON.stringify(data),
    signal: AbortSignal.timeout(method === "GET" ? 90000 : 30000),
  });
  if (!res.headers.get("content-type")?.includes("application/json"))
    throw new Error("Cannot reach the travel service. Please retry.");
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || "Please try again.");
  if (json?.token) csrf = json.token;
  return json;
}

export function localDate(date: Date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}
export function offset(start: string, days: number) {
  const date = new Date(start + "T12:00:00");
  date.setDate(date.getDate() + days);
  return date;
}
export function shortDate(date: Date, year = false) {
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: year ? "numeric" : undefined,
  });
}
export function money(cost: number) {
  return "₹" + cost.toLocaleString("en-IN");
}
export function photo(slug: string, wide = false) {
  if (slug === "varanasi" && !wide) slug = "ghats";
  if (wide && ["manali", "jaipur"].includes(slug)) slug += "-wide";
  return "/images/" + slug + ".webp";
}
export function maps(guide: Guide, place: string) {
  return (
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent([place, guide.name, "India"].filter(Boolean).join(", "))
  );
}
export function matches(guide: Guide, query: string) {
  return [guide.name, guide.state, guide.category, ...guide.stops].some((v) =>
    v.toLowerCase().includes(query.trim().toLowerCase()),
  );
}
export function makeTrip(guide: Guide, params: URLSearchParams): Trip {
  const start = params.get("start") || "";
  const valid =
    /^(19|20)\d\d-\d\d-\d\d$/.test(start) &&
    localDate(offset(start, 0)) === start;
  const count = (key: string, max: number, fallback: number) => {
    const value = Number(params.get(key));
    return Number.isInteger(value) && value >= 1 && value <= max
      ? value
      : fallback;
  };
  const days = count("days", 14, 3);
  return {
    destination: guide.slug,
    start: valid ? start : localDate(new Date()),
    travellers: count("people", 20, 2),
    budget: guide.budget,
    itinerary: Array.from({ length: days }, (_, i) =>
      guide.stops.slice(i * 3, i * 3 + 3),
    ),
    notes: "",
  };
}
