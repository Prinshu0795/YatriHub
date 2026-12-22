// Turn the compressed seed files into static search buckets and geographic tiles.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { gunzipSync } from "node:zlib";
const dir = "public/atlas/";
mkdirSync(dir, { recursive: true });
const write = (file, rows) =>
  writeFileSync(dir + file + ".json", JSON.stringify(rows));
const normal = (s) =>
  s
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
const buckets = new Map(),
  tiles = new Map(),
  top = [],
  counts = {};
function add(groups, k, row) {
  if (!groups.has(k)) groups.set(k, []);
  groups.get(k).push(row);
}
const otherNames = {
  g1269320: "Kashmir|Jammu Kashmir",
  g1278647: "Andaman|Andaman Islands|Andaman and Nicobar",
  g1274406: "Cherrapunji|Sohra",
  g1263997: "Mamallapuram",
  g1267154: "Khajuraho",
  g1264793: "Lonavala",
  g1265709: "Kullu",
  g1264540: "Coorg|Kodagu",
  g1270172: "Swaraj Dweep|Havelock",
  g1259385: "Sri Vijaya Puram",
  g1264588: "Margao",
  g1253102: "Vizag",
  g1262117: "Naini Tal",
  g1278149: "Chhatrapati Sambhajinagar",
  g1253993: "Udhagamandalam",
  g1267448: "Vaishno Devi",
  g1254360: "Tirupati Balaji",
  g1277333: "Bangalore|Bengalooru|ಬೆಂಗಳೂರು",
  g1275339: "Bombay|मुंबई",
  g1273294: "Dilli|दिल्ली",
  g1275004: "Calcutta|কলকাতা",
  g1264527: "Madras|சென்னை",
  g1262321: "Mysore",
  g1259425: "Pondicherry|Pondy",
  g1268008: "Kanyakumari",
  g1273467: "Darjeeling",
  g1273874: "Cochin",
  g1260607: "Panaji|Panjim",
  g1270642: "Gurgaon",
  g1278994: "Allahabad",
  g1278985: "Alleppey",
  g1272832: "Dharamshala",
  g1253405: "Benares|Banaras|Kashi|वाराणसी",
  g1267345: "Kedarnath Temple",
  g1271157: "गोवा",
  g1254163: "Trivandrum",
  g1265873: "Kozhikode|Calicut",
  g1269515: "जयपुर",
  g1255231: "Tajmahal|ताज महल",
  g1274220: "Chikkamagaluru",
  g1275841: "Bhopal",
  g1279233: "Ahmedabad|Amdavad",
};
const promoted =
  /^(Taj Mahal|Golden Temple|Hawa Mahal|Red Fort|India Gate|Gateway of India|Charminar|Mysore Palace|Qutb Minar|Qutub Minar|Statue of Unity|Lotus Temple|Amber Fort|Ajanta Caves|Ellora Caves|Meenakshi Temple|Victoria Memorial|City Palace, Jaipur|Jantar Mantar, Jaipur|Humayun's Tomb|Baga Beach|Dudhsagar Falls|Dal Lake|Jagannath Temple, Puri|Konark Sun Temple|Somnath Temple|Vaishno Devi Temple|Brihadisvara Temple|Ranthambore National Park|Jim Corbett National Park|Kaziranga National Park|Periyar National Park)$/i;
for (const file of ["locations", "landmarks", "extras"]) {
  const lines =
    file === "extras"
      ? JSON.parse(readFileSync("data/extras.json")).map((r) =>
          JSON.stringify(r),
        )
      : gunzipSync(readFileSync("data/" + file + ".jsonl.gz"))
          .toString()
          .trim()
          .split("\n");
  counts[file] = lines.length;
  for (const line of lines) {
    const r = JSON.parse(line);
    if (r[6] === "State / UT")
      r[1] = r[1].replace(
        /^(State of |Union Territory of |National Capital Territory of )/,
        "",
      );
    if (r[0] === "g1262117") r[1] = "Nainital";
    if (r[0] === "g1265709") r[1] = "Kullu";
    if (r[0] === "g1260607") r[1] = "Panaji";
    if (r[0] === "g1273467") r[1] = "Darjeeling";
    if (r[0] === "g1268008") r[1] = "Kanyakumari";
    if (r[0] === "g6697164") r[4] = "33.";
    if (promoted.test(r[1]) && r[6] !== "Town") r[5] = Math.max(r[5], 89);
    if (r[0] === "q836531") r[5] = 98;
    if (otherNames[r[0]]) r.push(otherNames[r[0]]);
    const prefix = normal(r[1]).slice(0, 2).padEnd(2, "0");
    r[0] = prefix + "-" + r[0];
    add(buckets, prefix, r);
    if (
      r[5] >= 67 ||
      r[7] ||
      r[6] === "State / UT" ||
      [
        "g1263967",
        "g1270448",
        "g1262463",
        "g1278094",
        "g1253079",
        "g1259385",
      ].includes(r[0].slice(3))
    )
      top.push(r);
    if (
      ![
        "City",
        "Town",
        "Locality",
        "State / UT",
        "Mountain",
        "Pass",
        "Island",
      ].includes(r[6])
    ) {
      add(tiles, Math.floor(r[2] / 4) + "-" + Math.floor(r[3] / 4), r);
    }
  }
}
const highlights = { ...JSON.parse(readFileSync("data/highlights.json")) };
highlights["New Delhi"] = highlights.Delhi;
for (const g of JSON.parse(readFileSync("server/guides.json")))
  highlights[g.name] = g.stops.join("|");
const featured = {};
for (const [name, stops] of Object.entries(highlights)) {
  const city = buckets
    .get(normal(name).slice(0, 2))
    .filter(
      (r) => r[1] === name && ["City", "Town", "State / UT"].includes(r[6]),
    )
    .sort((a, b) => b[5] - a[5])[0];
  if (!city) throw Error("Missing " + name);
  city[5] = Math.max(city[5], 77);
  if (!top.includes(city)) top.push(city);
  featured[city[0]] = stops.split("|");
  city[8] = stops;
}
write("featured", featured);
for (const [k, rows] of buckets)
  write(
    "p-" + k,
    rows.sort((a, b) => b[5] - a[5]),
  );
for (const [k, rows] of tiles) write("t-" + k, rows);
write("index", {
  prefixes: [...buckets.keys()],
  tiles: [...tiles.keys()],
  top: top.sort((a, b) => b[5] - a[5]),
  counts,
});
console.log("Generated India index", counts);
