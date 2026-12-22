import {
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  MapPin,
  Heart,
  Search,
  ChevronLeft,
  ChevronRight,
  Mountain,
  Landmark,
  Waves,
  Flower2,
  Hotel,
  Utensils,
  Car,
  Bath,
  CalendarDays,
  Wallet,
  MapPinned,
} from "lucide-react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { useState } from "react";
import {
  api,
  type Guide,
  maps,
  type Session,
  matches,
  money,
  photo,
} from "./lib";
import { useTravel } from "./state";
import SearchBar from "./Search";

const categories = [
  ["Heritage", Landmark],
  ["Mountains", Mountain],
  ["Beaches", Waves],
  ["Spiritual", Flower2],
] as const;

function Save({ g }: { g: Guide }) {
  const { session, account, setSession, notify, busy } = useTravel();
  const saved = session.saved.includes(g.slug);
  return (
    <button
      className="save circle"
      aria-pressed={saved}
      aria-label={(saved ? "Unsave " : "Save ") + g.name}
      disabled={busy}
      onClick={() =>
        account(async () => {
          setSession(
            await api<Session>("saved/" + g.slug, saved ? "DELETE" : "PUT"),
          );
          notify(g.name + (saved ? " removed from saved places" : " saved"));
        })
      }
    >
      <Heart size={19} fill={saved ? "currentColor" : "none"} />
    </button>
  );
}

function Cards({ items }: { items: Guide[] }) {
  return (
    <div className="cards">
      {items.map((g) => (
        <article key={g.slug} className="card">
          <Link to={"/destinations/" + g.slug}>
            <img src={photo(g.slug)} alt="" loading="lazy" />
            <div>
              <h3>{g.name}</h3>
              <span>
                <MapPin size={15} />
                {g.state === g.name ? "West India" : g.state}
              </span>
            </div>
          </Link>
          <Save g={g} />
        </article>
      ))}
    </div>
  );
}

export function Home() {
  const { guides } = useTravel();
  const [index, setIndex] = useState(0);
  const slides = ["varanasi", "jaipur", "manali"];
  const g = guides.find((g) => g.slug === slides[index])!;
  return (
    <>
      <section className="hero">
        <img
          className="hero-photo"
          key={g.slug}
          src={photo(g.slug, true)}
          fetchPriority="high"
          alt=""
        />
        <div className="wrap hero-inner">
          <h1>
            Discover India,
            <br />
            <em>your way.</em>
          </h1>
          <p>Compare travel costs, discover sights and spot common scams.</p>
          <SearchBar />
          <div className="slider">
            <div className="dots">
              {slides.map((slug, i) => (
                <button
                  key={slug}
                  aria-label={"Show " + slug}
                  aria-pressed={index === i}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
            <Link to={"/destinations/" + g.slug}>
              <MapPin size={17} />
              {g.name}, {g.state}
            </Link>
            <button
              className="circle"
              aria-label="Previous destination"
              onClick={() => setIndex((index + 2) % 3)}
            >
              <ChevronLeft />
            </button>
            <button
              className="circle"
              aria-label="Next destination"
              onClick={() => setIndex((index + 1) % 3)}
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      </section>
      <section className="wrap popular">
        <div className="section-title">
          <h2>Popular destinations</h2>
          <Link to="/destinations" className="accent">
            View all <ArrowRight size={19} />
          </Link>
        </div>
        <Cards items={guides.slice(0, 4)} />
      </section>
      <section className="wrap interests">
        <h2>Explore by interest</h2>
        <div className="cards mt-6">
          {categories.map(([category, Icon]) => (
            <Link
              className="interest"
              key={category}
              to={"/destinations?interest=" + category}
            >
              <Icon />
              {category}
              <ArrowUpRight size={17} />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

export function Empty({
  title,
  message,
  login = false,
}: {
  title: string;
  message: string;
  login?: boolean;
}) {
  const { account } = useTravel();
  return (
    <section className="empty">
      <MapPinned size={40} className="text-orange-600" />
      <h2>{title}</h2>
      <p className="muted">{message}</p>
      {login ? (
        <button className="primary" onClick={() => account()}>
          Sign in
        </button>
      ) : (
        <Link className="primary" to="/destinations">
          Explore destinations
        </Link>
      )}
    </section>
  );
}

export function Browse({ saved = false }: { saved?: boolean }) {
  const { guides, session } = useTravel();
  const [params, setParams] = useSearchParams();
  const q = params.get("q") || "";
  const interest = params.get("interest") || "All";
  const list = saved
    ? guides.filter((g) => session.saved.includes(g.slug))
    : guides;
  const items = list.filter(
    (g) => matches(g, q) && (interest === "All" || g.category === interest),
  );
  function change(key: string, value: string) {
    if (value) params.set(key, value);
    else params.delete(key);
    setParams(params, { replace: true });
  }
  if (saved && !session.user)
    return (
      <Empty
        title="Your saved places"
        message="Sign in to save destinations for later."
        login
      />
    );
  if (saved && !list.length)
    return (
      <Empty
        title="No saved places yet"
        message="Use the heart on a destination to save it here."
      />
    );
  return (
    <section className="wrap page">
      <h1>{saved ? "Saved places" : "Explore destinations"}</h1>
      {!saved && (
        <p className="muted mt-4">
          Browse our illustrated guides or{" "}
          <Link className="accent" to="/">
            plan a route anywhere in India <ArrowRight size={16} />
          </Link>
        </p>
      )}
      <div className="filter">
        <Search size={20} />
        <input
          type="search"
          aria-label="Search destinations"
          placeholder="Search by city, state or attraction"
          value={q}
          onChange={(e) => change("q", e.target.value)}
        />
      </div>
      <div className="flex flex-wrap gap-2 mb-7">
        {["All", ...categories.map((c) => c[0])].map((c) => (
          <button
            key={c}
            className="chip"
            aria-pressed={interest === c}
            onClick={() => change("interest", c)}
          >
            {c}
          </button>
        ))}
      </div>
      {items.length ? (
        <Cards items={items} />
      ) : (
        <div className="panel text-center">
          No matching destinations.{" "}
          <button className="accent" onClick={() => setParams({})}>
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}

export function Details() {
  const { slug } = useParams();
  const { guides } = useTravel();
  const g = guides.find((g) => g.slug === slug);
  if (!g) return <Missing />;
  return (
    <section className="wrap page">
      <Link to="/destinations" className="back">
        <ArrowLeft size={17} />
        All destinations
      </Link>
      <div className="detail">
        <div className="relative">
          <img src={photo(g.slug)} alt={g.name} />
          <Save g={g} />
        </div>
        <div>
          <div className="eyebrow">
            <MapPin size={16} />
            {g.state} / {g.category}
          </div>
          <h1>{g.name}</h1>
          <p className="muted leading-relaxed">{g.description}</p>
          <div className="my-5 grid gap-3 text-sm">
            <span className="line">
              <CalendarDays />
              Suggested season · {g.season}
            </span>
            <span className="line">
              <Utensils />
              Try {g.food}
            </span>
            <span className="line">
              <Wallet />
              Budget idea · {money(g.budget)} per person / day
            </span>
          </div>
          <Link className="primary" to={"/plan/" + g.slug}>
            Plan a trip <ArrowRight size={18} />
          </Link>
        </div>
      </div>
      <h2 className="mt-12 mb-5">Places to visit</h2>
      <div className="stops">
        {g.stops.map((s) => (
          <a key={s} href={maps(g, s)} target="_blank" rel="noreferrer">
            <MapPin />
            {s}
            <ArrowUpRight />
          </a>
        ))}
      </div>
      <h2 className="mt-12 mb-5">Find on Google Maps</h2>
      <div className="cards">
        {(
          [
            ["Hotels", Hotel],
            ["Restaurants", Utensils],
            ["Parking", Car],
            ["Public toilets", Bath],
          ] as const
        ).map(([name, Icon]) => (
          <a
            key={name}
            className="interest"
            href={maps(g, name)}
            target="_blank"
            rel="noreferrer"
          >
            <Icon />
            {name}
            <ArrowUpRight />
          </a>
        ))}
      </div>
      <p className="mt-8 muted text-sm">
        Images are illustrations. Check opening hours and entry requirements
        before visiting.{" "}
        <a href={g.source} className="accent" target="_blank" rel="noreferrer">
          Official tourism guide <ArrowUpRight size={15} />
        </a>
      </p>
    </section>
  );
}
export function Missing() {
  return (
    <Empty
      title="Page not found"
      message="Try another destination or start a new trip."
    />
  );
}
