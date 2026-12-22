import { createRoot } from "react-dom/client";
import { useEffect } from "react";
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
} from "lucide-react";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/source-serif-4/standard.css";
import "@fontsource-variable/source-serif-4/standard-italic.css";
import "react-day-picker/style.css";
import "./style.css";
import { Provider, useTravel } from "./state";
import { Home, Browse, Details, Missing } from "./Explore";
import { Planner, Trips } from "./Trips";
import JourneyPage from "./JourneyPage";

function Header() {
  const { account, session } = useTravel();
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
        </nav>
        <button className="signin" onClick={() => account()}>
          <UserRound size={18} />
          <span>{session.user ? session.user.name : "Sign in"}</span>
        </button>
      </div>
    </header>
  );
}
function App() {
  const { pathname } = useLocation();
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
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/journey" element={<JourneyPage />} />
          <Route path="/destinations" element={<Browse />} />
          <Route path="/saved" element={<Browse saved />} />
          <Route path="/destinations/:slug" element={<Details />} />
          <Route path="/trips" element={<Trips />} />
          <Route path="/trips/:id" element={<Planner />} />
          <Route path="/plan/:slug" element={<Planner />} />
          <Route path="*" element={<Missing />} />
        </Routes>
      </main>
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
    </Provider>
  );
}
const router = createBrowserRouter([{ path: "*", element: <App /> }]);
createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />,
);
