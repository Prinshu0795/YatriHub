import raw from "../data/areas.json";
import { distance, type Point } from "./journey";
const areas: Record<string, string[]> = raw;
type Row = [
  string,
  string,
  number,
  number,
  string,
  number,
  string,
  string?,
  string?,
];
type Index = { top: Row[]; prefixes: string[]; tiles: string[] };
export type Place = Point & {
  district: string;
  kind: string;
  score: number;
  exact?: boolean;
  match?: string;
};
const cache = new Map<string, Promise<unknown>>();
function load<T>(key: string): Promise<T> {
  if (!cache.has(key)) {
    const pending = fetch("/atlas/" + key + ".json", {
      signal: AbortSignal.timeout(18000),
    })
      .then((res) => {
        if (!res.ok) throw Error("Location data unavailable");
        return res.json();
      })
      .catch((e) => {
        cache.delete(key);
        throw e;
      });
    if (cache.size > 18) cache.delete(cache.keys().next().value!);
    cache.set(key, pending);
  }
  return cache.get(key) as Promise<T>;
}
const normal = (s: string) =>
  s
    .normalize("NFKD")
    .toLowerCase()
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^\p{L}\p{N}]/gu, "");
function place([id, name, lat, lon, area, score, kind]: Row): Place {
  const [state, district] = areas[area];
  return { id, name, lat, lon, state, district, score, kind };
}
export const region = (p: Place) =>
  [p.district && p.district !== p.name ? p.district : "", p.state]
    .filter(Boolean)
    .join(", ");
export async function search(text: string) {
  const index = await load<Index>("index");
  const q = normal(text);
  if (!q) return index.top.slice(0, 10).map(place);
  const prefix = q.slice(0, 2);
  const hasMajorMatch = index.top.some(
    (r) =>
      r[5] >= 70 &&
      [r[1], ...(r[7]?.split("|") || [])].some((n) => normal(n) === q),
  );
  const bucket =
    !hasMajorMatch && index.prefixes.includes(prefix)
      ? await load<Row[]>("p-" + prefix)
      : [];
  const matches = new Map<string, { item: Place; rank: number }>();
  for (const rows of [index.top, bucket]) {
    for (const r of rows) {
      if (matches.has(r[0])) continue;
      const name = normal(r[1]);
      const aliases = (r[7]?.split("|") || []).map(normal);
      const exact = name === q || aliases.includes(q);
      const starts = name.startsWith(q) || aliases.some((a) => a.startsWith(q));
      const qualified =
        q.startsWith(name) &&
        areas[r[4]].some((v) => v && (name + normal(v)).startsWith(q));
      const stop =
        q.length >= 3 && r[8]?.split("|").find((n) => normal(n).startsWith(q));
      if (!starts && !qualified && !stop) continue;
      const rank =
        r[5] +
        (exact || qualified
          ? 200
          : stop && normal(stop) === q
            ? 70
            : stop && !starts
              ? -35
              : 0);
      matches.set(r[0], {
        item: {
          ...place(r),
          exact: exact || qualified,
          match: (!starts && stop) || undefined,
        },
        rank,
      });
    }
  }
  return [...matches.values()]
    .sort((a, b) => b.rank - a.rank)
    .slice(0, 25)
    .map((m) => m.item);
}
export async function resolvePlace(id: string) {
  if (!/^[a-z0-9]{2}-[gqy][0-9]+$/.test(id)) throw Error("Invalid place");
  const index = await load<Index>("index");
  const featured = index.top.find((r) => r[0] === id);
  if (featured) return place(featured);
  if (index.prefixes.includes(id.slice(0, 2))) {
    const r = (await load<Row[]>("p-" + id.slice(0, 2))).find(
      (r) => r[0] === id,
    );
    if (r) return place(r);
  }
  throw Error("Unknown place");
}
export type Sight = { name: string; kind: string; km?: number; query: string };
export async function around(to: Place) {
  const [index, featured] = await Promise.all([
    load<Index>("index"),
    load<Record<string, string[]>>("featured"),
  ]);
  const keys = index.tiles.filter((k) => {
    const [i, j] = k.split("-").map(Number);
    return Math.abs(i * 4 + 2 - to.lat) < 3 && Math.abs(j * 4 + 2 - to.lon) < 3;
  });
  const rows = (
    await Promise.all(keys.map((k) => load<Row[]>("t-" + k)))
  ).flat();
  const nearby = rows
    .map(place)
    .map((p) => ({ ...p, km: distance(to, p) }))
    .filter((p) => p.km <= 80 && p.id !== to.id);
  const transit = nearby
    .filter(
      (p) =>
        ["Rail station", "Airport"].includes(p.kind) &&
        !/cabin|panel|yard|siding|block|military|air force/i.test(p.name),
    )
    .sort((a, b) => a.km - b.km);
  const hubs = transit.filter(
    (p, i) => transit.findIndex((t) => t.kind === p.kind) === i,
  );
  const result = new Map<string, Sight>();
  const key = (name: string) =>
    normal(name.split(",")[0]).replace("qutub", "qutb");
  function add(s: Sight) {
    if (!result.has(key(s.name))) result.set(key(s.name), s);
  }
  const popular = featured[to.id];
  if (
    !popular &&
    ![
      "City",
      "Town",
      "State / UT",
      "Locality",
      "Rail station",
      "Airport",
    ].includes(to.kind)
  )
    add({ name: to.name, kind: to.kind, km: 0, query: to.lat + "," + to.lon });
  for (const name of popular || []) {
    const record = nearby
      .filter((p) => key(p.name) === key(name))
      .sort((a, b) => a.km - b.km)[0];
    add(
      record
        ? {
            name,
            kind: record.kind,
            km: record.km,
            query: record.lat + "," + record.lon,
          }
        : {
            name,
            kind: "Local pick",
            query: [name, to.name, to.state, "India"].join(", "),
          },
    );
  }
  const rank = (p: (typeof nearby)[number]) =>
    p.km - (p.score > 80 ? 9 : p.score > 40 ? 2 : 0);
  for (const p of nearby.sort((a, b) => rank(a) - rank(b))) {
    if (["Rail station", "Airport"].includes(p.kind)) continue;
    if (p.km > 30 && result.size >= 6) continue;
    if (key(p.name) !== key(to.name))
      add({ name: p.name, kind: p.kind, km: p.km, query: p.lat + "," + p.lon });
    if (result.size >= 30) break;
  }
  return { places: [...result.values()], hubs };
}
