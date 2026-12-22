import type { Trip } from "./lib";

export type Point = {
  id: string;
  name: string;
  state: string;
  lat: number;
  lon: number;
};
export const styles = {
  budget: "Budget",
  comfort: "Comfort",
  premium: "Premium",
};
export const modes = {
  train: "Train + transfers",
  bus: "Bus",
  car: "Own car",
  taxi: "Private cab",
  flight: "Flight + transfers",
  ferry: "Ferry + transfers",
  local: "Local transit",
};
export type Mode = keyof typeof modes;
export type Journey = {
  from: Point;
  to: Point;
  mode: Mode;
  style: keyof typeof styles;
  round: boolean;
};
export type Range = [number, number];
export const midpoint = ([a, b]: Range) => Math.round((a + b) / 2);
export function distance(
  a: Pick<Point, "lat" | "lon">,
  b: Pick<Point, "lat" | "lon">,
) {
  const rad = Math.PI / 180;
  const h =
    Math.sin(((b.lat - a.lat) * rad) / 2) ** 2 +
    Math.cos(a.lat * rad) *
      Math.cos(b.lat * rad) *
      Math.sin(((b.lon - a.lon) * rad) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(Math.min(h, 1)));
}
export const island = (p: Point) => /Andaman|Lakshadweep/.test(p.state);
export const hills = (p: Point) =>
  /Ladakh|Kashmir|Himachal|Uttarakhand|Sikkim|Arunachal|Meghalaya|Nagaland|Mizoram|Manipur/.test(
    p.state,
  ) || /Munnar|Ooty|Darjeeling|Kodaikanal|Madikeri/.test(p.name);
const range = (n: number, low: number, high: number): Range => [
  Math.round(n * low),
  Math.round(n * high),
];
export function options(
  from: Point,
  to: Point,
  people: number,
  round: boolean,
) {
  const km = distance(from, to),
    steep = hills(from) || hills(to);
  const road = Math.max(1, km * (steep ? 1.55 : 1.25)),
    drive = road / (steep ? 29 : 53);
  const count = round ? 2 : 1;
  const list: { mode: Mode; price: Range; hours: Range; detail: string }[] = [];
  function add(
    mode: Mode,
    units: number,
    lo: number,
    hi: number,
    time: number,
    detail: string,
  ) {
    list.push({
      mode,
      price: range(units * count, lo, hi),
      hours: [Math.max(0.25, time * 0.85), Math.max(0.5, time * 1.35)],
      detail,
    });
  }
  const sea = island(from) || island(to);
  if (!sea) {
    if (km >= 50)
      add(
        "train",
        people,
        120 + road * 0.52,
        500 + road * 1.88,
        1 + road / 55,
        "Check the nearest stations and any onward cab.",
      );
    if (km >= 15 && km < 850)
      add(
        "bus",
        people,
        45 + road * 0.95,
        110 + road * 2.45,
        0.4 + drive * 1.18,
        "Check state services and overnight coaches.",
      );
    if (km < 50)
      add(
        "local",
        people,
        15 + road * 1.4,
        45 + road * 4,
        0.2 + road / 19,
        "Check local buses or shared autos.",
      );
    add(
      "car",
      Math.ceil(people / 4),
      road * 7,
      road * 12,
      drive,
      "Fuel and toll allowance for up to four per car.",
    );
    if (km < 650)
      add(
        "taxi",
        Math.ceil(people / 4),
        120 + road * 13,
        400 + road * 23,
        drive,
        "Up to four per cab. Confirm minimum hire and return charges.",
      );
  }
  if (sea && from.state === to.state)
    add(
      "ferry",
      people,
      250 + km * 4,
      1200 + km * 12,
      1 + km / 25,
      "For separate islands only. Confirm sailings and permits.",
    );
  else if (km >= 275 || sea)
    add(
      "flight",
      people,
      2700 + km * 2.1,
      6800 + km * 4.8,
      4 + km / 680,
      "Includes airport time. Check connecting legs and ground transfers.",
    );
  return list;
}
export function expenses(
  to: Point,
  style: Journey["style"],
  people: number,
  days: number,
) {
  const [room, food, local, entry] = {
    budget: [
      [650, 1400],
      [300, 550],
      [100, 250],
      [50, 200],
    ],
    comfort: [
      [1800, 3500],
      [550, 1000],
      [250, 550],
      [100, 400],
    ],
    premium: [
      [4200, 9500],
      [1200, 2300],
      [500, 1200],
      [300, 900],
    ],
  }[style];
  const factor = island(to)
    ? 1.45
    : /^(Mumbai|Bengaluru|Delhi|New Delhi|Goa|Leh|Manali|Shimla|Gurugram|Srinagar)$/.test(
          to.name,
        ) || hills(to)
      ? 1.25
      : 1;
  const n = people * days;
  return {
    Stay: range(Math.ceil(people / 2) * (days - 1) * factor, room[0], room[1]),
    Meals: range(n, food[0], food[1]),
    "Getting around": range(n * factor, local[0], local[1]),
    Sightseeing: range(n, entry[0], entry[1]),
  };
}
export const sum = (items: Range[]): Range =>
  items.reduce(([a, b], [c, d]) => [a + c, b + d], [0, 0]);
export function fare(t: Trip) {
  const j = t.journey;
  if (!j) return 0;
  const item = options(j.from, j.to, t.travellers, j.round).find(
    (o) => o.mode === j.mode,
  );
  return item ? midpoint(item.price) : 0;
}
export const total = (t: Trip) =>
  t.travellers * t.itinerary.length * t.budget + fare(t);
export function journeyUrl(t: Trip, edit = false) {
  const { from, to, mode, style, round } = t.journey!;
  return (
    "/journey?" +
    new URLSearchParams({
      from: from.id,
      to: to.id,
      mode,
      style,
      round: round ? "1" : "0",
      days: String(t.itinerary.length),
      people: String(t.travellers),
      start: t.start,
      ...(edit ? { edit: "1" } : {}),
    })
  );
}
