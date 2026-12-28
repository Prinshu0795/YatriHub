import { search, around } from "./atlas";
import { money } from "./lib";
import { options, expenses, sum } from "./journey";
import { planned, advice } from "./safetyData";

// Identify travel topics by cosine similarity against example questions. Character
// trigrams let the small offline guide handle misspellings and inflections.
const examples = {
  price: [
    "meter fare ripoff overcharged overpriced quotation market rate cab price guide quote costly",
    "did i pay too much for a souvenir is this a fair deal",
  ],
  budget: [
    "how much should i bring allowance money expenses spending breakdown trip budget total cost rupees",
    "kitna kharcha hoga kitne paise budget",
  ],
  travel: [
    "best way to get there train bus car taxi private cab flight compare travel prices options transport route",
    "how can i reach the destination by rail",
  ],
  places: [
    "suggest landmarks monuments sightseeing places to visit itinerary attraction stops day trip explore",
    "where can i go nearby things to do recommend sights",
  ],
  safety: [
    "scams tricks fraud touts avoid safety precautions common hazards watch out risks warnings tourist traps",
    "keep safe nearby scam alerts",
  ],
  offline: [
    "where can i download my trip offline no internet mobile data wifi access save plan",
  ],
  help: [
    "where is the nearest embassy consulate tourist office hospital help desk safe zone",
  ],
  food: [
    "local cuisine restaurant eat food delicacy special dish street snacks season best month weather",
  ],
};
const words = (q: string) =>
  q
    .toLowerCase()
    .match(/[a-z]+/g)
    ?.filter(
      (w) =>
        w.length > 2 &&
        ![
          "the",
          "for",
          "can",
          "and",
          "how",
          "what",
          "this",
          "with",
          "where",
          "you",
          "from",
          "there",
          "should",
        ].includes(w),
    ) || [];
function features(s: string) {
  const tokens = new Set<string>();
  for (const word of words(s)) {
    const padded = " " + word + " ";
    for (let i = 0; i < padded.length - 2; i++)
      tokens.add(padded.slice(i, i + 3));
  }
  return tokens;
}
const corpus = Object.entries(examples).flatMap(([intent, questions]) =>
  questions.map((q) => ({ intent, terms: features(q) })),
);
export function intent(q: string) {
  const terms = features(q);
  let best = 0.16,
    topic = "";
  for (const doc of corpus) {
    const dot = [...terms].filter((t) => doc.terms.has(t)).length;
    const similarity = dot / Math.sqrt(terms.size * doc.terms.size);
    if (similarity > best) {
      best = similarity;
      topic = doc.intent;
    }
  }
  return topic;
}
async function exact(s: string) {
  const [p, next] = await search(s.trim());
  if (p?.exact && (!next?.exact || p.score - next.score > 8)) return p;
}
export async function askAtlas(q: string) {
  const route = q.match(
    /(?:^|\bfrom\s+)([\p{L} ]{2,50}?)\s+to\s+([\p{L} ]{2,50}?)(?=\s+(?:for|in|by|with|on)\s|[?.!,]|$)/iu,
  );
  if (route) {
    const [from, to] = await Promise.all([
      exact(route[1].split(/\bfrom\b/i).pop()!),
      exact(route[2]),
    ]);
    if (from && to && from.id !== to.id) {
      const days = Math.min(14, Number(q.match(/(\d+)\s*days?/i)?.[1]) || 3);
      const people = Math.min(
        20,
        Number(
          q.match(/(\d+)\s*(?:travellers?|people|persons?|adults?)/i)?.[1],
        ) || 2,
      );
      const ride = options(from, to, people, true)[0];
      const [a, b] = sum([
        ...Object.values(expenses(to, "comfort", people, days)),
        ride.price,
      ]);
      return {
        text:
          from.name +
          " → " +
          to.name +
          " · " +
          days +
          " day(s) for " +
          people +
          " traveller(s)\nAllow " +
          money(a) +
          " – " +
          money(b) +
          " including a return journey by " +
          ride.mode +
          " and comfort-level stays. Check the exact services and fares before you book.",
        link:
          "/journey?" +
          new URLSearchParams({
            from: from.id,
            to: to.id,
            days: String(days),
            people: String(people),
          }),
        label: "View route and costs",
      };
    }
  }
  const match = q.match(
    /\b(?:in|near|around|visit(?:\s+in)?|about)\s+([\p{L} ]{2,45})[?.!]*$/iu,
  );
  if (!match) return;
  const p = await exact(match[1]);
  if (!p) return;
  if (/risk|safety|safe|scam|fraud|avoid/i.test(q)) {
    const tips = [
      advice(p)?.[2],
      ...planned(p).map((z) => z.name + " · " + z.tip),
    ].filter(Boolean);
    return {
      text:
        p.name +
        " · " +
        (tips.join("\n") ||
          "No local bulletin in the travel kit. Confirm the fare before boarding and use official ticket counters."),
      link: "/safety?place=" + p.id,
      label: "See local reports",
    };
  }
  if (!/visit|sight|place|attraction|itinerary|see|to do/i.test(q)) return;
  const { places } = await around(p);
  if (places.length)
    return {
      text:
        p.name +
        " · " +
        places
          .slice(0, 6)
          .map((s) => s.name)
          .join(", ") +
        ". Check current hours and access before setting out.",
    };
}
