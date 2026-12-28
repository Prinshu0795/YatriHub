import { createRoot } from "react-dom/client";
import { useEffect, useState, lazy, Suspense } from "react";
import {
  createBrowserRouter,
  RouterProvider,
  Routes,
  Route,
  NavLink,
  Link,
  useLocation,
} from "react-router-dom";
import {
  Compass,
  Map,
  BriefcaseBusiness,
  Heart,
  UserRound,
  ShieldCheck,
  Phone,
} from "lucide-react";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/source-serif-4/standard.css";
import "@fontsource-variable/source-serif-4/standard-italic.css";
import "react-day-picker/style.css";
import "./style.css";
import { Provider, useTravel } from "./state";
import { Home, Browse, Details, Missing } from "./Explore";
import { Planner, Trips } from "./Trips";
import "./journey.css";
import { SafetyProvider, useSafety } from "./SafetyContext";
import { OfflineKit } from "./Help";
import { Assistant } from "./Assistant";
import "./safety.css";
import { isConnected } from "./offline";
const SafetyPage = lazy(() =>
  import("./SafetyPage").then((m) => ({ default: m.SafetyPage })),
);
const JourneyPage = lazy(() => import("./JourneyPage"));

function Header() {
  const { account, session } = useTravel();
  const { radar } = useSafety();
  return (
    <header>
      <div className="wrap bar">
        <Link className="brand" to="/">
          <img src="/mark.svg" alt="" />
          <span>
            Yatri<b>Hub</b>
          </span>
        </Link>
        <nav aria-label="Main">
          <NavLink to="/">
            <Compass />
            Explore
          </NavLink>
          <NavLink to="/destinations">
            <Map />
            Destinations
          </NavLink>
          <NavLink to="/trips">
            <BriefcaseBusiness />
            My trips
          </NavLink>
          <NavLink to="/saved">
            <Heart />
            Saved
          </NavLink>
          <NavLink to="/safety">
            <ShieldCheck />
            {radar ? "Radar on" : "Safety"}
          </NavLink>
        </nav>
        <div className="account-tools">
          <a
            href="tel:112"
            aria-label="Call emergency services 112"
            className="sos"
          >
            <Phone size={16} />
            112
          </a>
          <button className="signin" onClick={() => account()}>
            <UserRound size={18} />
            <span>{session.user ? session.user.name : "Sign in"}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
function App() {
  const { pathname } = useLocation();
  const [offline, setOffline] = useState(!isConnected());
  useEffect(() => {
    const update = () => setOffline(false);
    addEventListener("online", update);
    return () => {
      removeEventListener("online", update);
    };
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title =
      (pathname === "/"
        ? "Discover India"
        : pathname
            .split("/")
            .filter(Boolean)
            .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
            .join(" · ")) + " | YatriHub";
  }, [pathname]);
  return (
    <Provider>
      <SafetyProvider>
        <Header />
        <main>
          {offline && pathname !== "/safety" ? (
            <OfflineKit />
          ) : (
            <Routes>
              <Route path="/" element={<Home />} />
              <Route
                path="/safety"
                element={
                  <Suspense
                    fallback={
                      <p className="wrap page" role="status">
                        Opening safety centre…
                      </p>
                    }
                  >
                    <SafetyPage />
                  </Suspense>
                }
              />
              <Route path="/offline" element={<OfflineKit />} />
              <Route
                path="/journey"
                element={
                  <Suspense
                    fallback={
                      <p className="wrap page" role="status">
                        Planning your journey…
                      </p>
                    }
                  >
                    <JourneyPage />
                  </Suspense>
                }
              />
              <Route path="/destinations" element={<Browse />} />
              <Route path="/saved" element={<Browse saved />} />
              <Route path="/destinations/:slug" element={<Details />} />
              <Route path="/trips" element={<Trips />} />
              <Route path="/trips/:id" element={<Planner />} />
              <Route path="/plan/:slug" element={<Planner />} />
              <Route path="*" element={<Missing />} />
            </Routes>
          )}
        </main>
        <Assistant />
        <footer>
          <div className="wrap flex flex-wrap items-center justify-between gap-4">
            <Link className="brand" to="/">
              <img src="/mark.svg" alt="" />
              <span>
                Yatri<b>Hub</b>
              </span>
            </Link>
            <span className="text-xs">
              Place data adapted from{" "}
              <a className="underline" href="https://www.geonames.org/">
                GeoNames
              </a>{" "}
              (
              <a
                className="underline"
                href="https://creativecommons.org/licenses/by/4.0/"
              >
                CC BY 4.0
              </a>
              ) and{" "}
              <a className="underline" href="https://www.wikidata.org/">
                Wikidata
              </a>{" "}
              (CC0)
            </span>
            <span>© {new Date().getFullYear()} YatriHub</span>
          </div>
        </footer>
      </SafetyProvider>
    </Provider>
  );
}
const router = createBrowserRouter([{ path: "*", element: <App /> }]);
createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />,
);
