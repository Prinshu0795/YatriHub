import { distance, type Point } from "./journey";
export const fraudUrl =
  "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2122832";
export function advice(to: Point) {
  const india = fraudUrl;
  const advisory =
    to.state === "Goa"
      ? [
          "Goa Tourism",
          "https://goatourism.gov.in/wp-content/uploads/2019/09/Advice-Instructions-to-Tourists.pdf",
          "Check a guide’s ID before paying. Ask a tourist assistance booth to verify an unfamiliar operator.",
        ]
      : to.state === "Rajasthan"
        ? [
            "Rajasthan Police",
            "https://police.rajasthan.gov.in/old/Tipstourist.aspx",
            "Decline free rides to shops and unsolicited hotel diversions. Confirm sightseeing rates and the route before boarding.",
          ]
        : /tirupati|tirumala|venkateswara/i.test(to.name)
          ? [
              "TTD advisory",
              "https://newsonair.gov.in/ttd-urges-devotees-to-book-srivari-darshan-only-through-official-website/",
              "Use the temple board’s official portal for darshan. Avoid agents offering guaranteed slots or lookalike sites asking for payment.",
            ]
          : /kedarnath|badrinath|gangotri|yamunotri|haridwar|rishikesh/i.test(
                to.name,
              )
            ? [
                "I4C advisory",
                india,
                "Fake Char Dham helicopter and pilgrimage booking pages can collect payments without issuing tickets. Start from the official pilgrimage portal.",
              ]
            : to.name === "Alappuzha"
              ? [
                  "Kerala Tourism",
                  "https://www.keralatourism.org/houseboat/",
                  "Use the district tourism council’s prepaid houseboat counter to check the quoted rate. Confirm the boat, route and meals before paying.",
                ]
              : null;

  return advisory;
}
export type Coords = { lat: number; lon: number };
export type Report = Coords & {
  id: number;
  category: keyof typeof tactics;
  detail: string;
  posted: number;
  mine: boolean;
  confirms: number;
  disputes: number;
  vote: number;
  score: number;
  trusted: boolean;
  km: number;
};
export const tactics = {
  taxi: [
    "Taxi overcharge",
    "Agree on the total or the meter before you leave. Use the official pickup desk and keep the receipt.",
  ],
  ticket: [
    "Fake ticket counter",
    "Buy at the venue’s marked ticket window or its official site. Avoid agents offering shortcuts.",
  ],
  detour: [
    "False closure",
    "If told the temple, hotel or counter is closed, verify with staff before accepting a detour.",
  ],
  guide: [
    "Unofficial guide",
    "Ask to see ID and confirm the whole group’s fee and duration in writing.",
  ],
  payment: [
    "Payment fraud",
    "Verify the recipient directly. Never share a PIN or one-time code.",
  ],
  other: [
    "Other tactic",
    "Step away and verify the offer at an official help desk.",
  ],
};
export const delhiCab =
  "https://www.newdelhiairport.in/to-and-from-airport/cab-or-taxi/";
export const railway =
  "https://www.gov.uk/foreign-travel-advice/india/safety-and-security";
export type Zone = Coords & {
  name: string;
  radius: number;
  title: string;
  tip: string;
  link: string;
};
export const zones: Zone[] = [
  {
    name: "New Delhi Railway Station",
    lat: 28.6429,
    lon: 77.2195,
    radius: 0.8,
    title: "Ticket touts",
    tip: "Someone may say the counter is closed and offer a replacement ticket. Check with railway staff or IRCTC before leaving the station.",
    link: railway,
  },
  {
    name: "Delhi Airport T3",
    lat: 28.5562,
    lon: 77.1,
    radius: 1.4,
    title: "Unofficial pickups",
    tip: "If a stranger offers a fixed-price ride, use the airport’s designated pickup area or prepaid counter. Verify the car and fare first.",
    link: delhiCab,
  },
  {
    name: "Hawa Mahal",
    lat: 26.924,
    lon: 75.82672,
    radius: 0.85,
    title: "Free rides to shops",
    tip: "A free sightseeing ride can end at a commission shop. Agree on the route and full fare before boarding.",
    link: "https://www.police.rajasthan.gov.in/old/Tipstourist.aspx",
  },
  {
    name: "Taj Mahal",
    lat: 27.17502,
    lon: 78.04207,
    radius: 1.3,
    title: "Unofficial ticket sellers",
    tip: "If offered a shortcut or told the gate is closed, check the official ticket page or the east or west gate ticket window before paying.",
    link: "https://www.tajmahal.gov.in/ticketing.aspx",
  },
  {
    name: "Kedarnath Temple",
    lat: 30.7352,
    lon: 79.0669,
    radius: 2,
    title: "Fake helicopter bookings",
    tip: "A social media ad may lead to a fake payment page. Start at the official pilgrimage portal and verify the operator.",
    link: fraudUrl,
  },
  {
    name: "Tirumala",
    lat: 13.6833,
    lon: 79.347,
    radius: 2,
    title: "Fake darshan slots",
    tip: "Agents may promise guaranteed entry. Use the temple board’s official booking portal.",
    link: "https://newsonair.gov.in/ttd-urges-devotees-to-book-srivari-darshan-only-through-official-website/",
  },
  {
    name: "Baga Beach",
    lat: 15.5553,
    lon: 73.7517,
    radius: 1.6,
    title: "Unlicensed tour offers",
    tip: "Before paying a guide, ask to see identification and confirm the full price at a tourist assistance booth.",
    link: "https://goatourism.gov.in/wp-content/uploads/2019/09/Advice-Instructions-to-Tourists.pdf",
  },
  {
    name: "Alappuzha",
    lat: 9.49,
    lon: 76.3264,
    radius: 4,
    title: "Houseboat deposits",
    tip: "Before paying an unfamiliar agent, check the operator and rate with the district tourism prepaid houseboat counter.",
    link: "https://www.keralatourism.org/houseboat/",
  },
];
export function planned(point: Point, stops: string[] = []) {
  return zones
    .filter(
      (z) =>
        distance(point, z) <= (point.name === "Goa" ? 60 : 22) ||
        (distance(point, z) < 80 &&
          stops.some((s) => s.toLowerCase().includes(z.name.toLowerCase()))),
    )
    .sort((a, b) => distance(a, point) - distance(b, point));
}
export const national = [
  ["112", "Police, ambulance & fire", "https://112.gov.in/"],
  ["1930", "Financial cyber fraud", fraudUrl],
  ["1363", "Tourist assistance", "https://tourism.gov.in/"],
  [
    "139",
    "Railway assistance",
    "https://indianrailways.gov.in/connect/grievance-redressal",
  ],
];
export function contacts(point?: Point) {
  const local: string[][] = [];
  if (point) {
    if (point.state === "Delhi")
      local.push([
        "01123741871",
        "New Delhi station tourist office",
        "https://delhitourism.gov.in/contactus/contactus.html",
      ]);
    if (point.state === "Goa")
      local.push([
        "1364",
        "Goa tourism helpline",
        "https://goatourism.gov.in/blog-list/goa-strengthens-visitor-safety-with-a-comprehensive-tourism-assistance-network/",
      ]);
    if (point.state === "Rajasthan")
      local.push([
        "01412822863",
        "Rajasthan Tourism",
        "https://www.tourism.rajasthan.gov.in/contact-us.html",
      ]);
    if (distance(point, { lat: 27.18, lon: 78.02 }) < 18)
      local.push([
        "9454402764",
        "Agra tourist police",
        "https://agra.nic.in/police/",
      ]);
  }
  return [national[0], ...local, ...national.slice(1)];
}
export const guidePoints: Record<string, Point> = Object.fromEntries(
  (
    [
      ["ja-g1269515", "Jaipur", "Rajasthan", 26.91962, 75.78781],
      ["ma-g1263967", "Manali", "Himachal Pradesh", 32.2574, 77.17481],
      ["go-g1271157", "Goa", "Goa", 15.33333, 74.08333],
      ["vr-g1253079", "Vrindavan", "Uttar Pradesh", 27.58105, 77.69662],
      ["va-g1253405", "Varanasi", "Uttar Pradesh", 25.31668, 83.01041],
      ["ud-g1253986", "Udaipur", "Rajasthan", 24.58584, 73.71346],
      ["ma-g1263364", "Mathura", "Uttar Pradesh", 27.5035, 77.67215],
      ["ha-g1270351", "Haridwar", "Uttarakhand", 29.94791, 78.16025],
      ["ay-g1278094", "Ayodhya", "Uttar Pradesh", 26.79909, 82.2047],
      ["ag-g1279259", "Agra", "Uttar Pradesh", 27.18333, 78.01667],
    ] as const
  ).map(([id, name, state, lat, lon]) => [
    name.toLowerCase(),
    { id, name, state, lat, lon },
  ]),
);
export const priceItems = {
  cab: "Local cab · per km",
  guide: "Local guide · 2 hours",
  magnet: "Souvenir · one fridge magnet",
  keyring: "Souvenir · one keyring",
};
export type Prices = Partial<
  Record<keyof typeof priceItems, { count: number; average: number | null }>
>;
