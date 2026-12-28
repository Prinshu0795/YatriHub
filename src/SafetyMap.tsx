import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Point } from "./journey";
import { zones, tactics, type Report, type Coords } from "./safetyData";
import { safeStops } from "./Help";
export default function SafetyMap({
  point,
  reports,
  pin,
  onPin,
  online,
}: {
  point: Point;
  reports: Report[];
  pin?: Coords;
  onPin: (v: Coords) => void;
  online: boolean;
}) {
  const surface = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | undefined>(undefined);
  const [unavailable, setUnavailable] = useState(false);
  useEffect(() => {
    const m = L.map(surface.current!, {
      scrollWheelZoom: false,
      zoomControl: true,
      attributionControl: true,
    }).setView([point.lat, point.lon], point.name === "Goa" ? 9 : 12);
    map.current = m;
    const tiles = L.tileLayer(
      "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        maxZoom: 19,
        attribution:
          '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      },
    );
    if (online) tiles.addTo(m);
    tiles.on("tileerror", () => setUnavailable(true));
    tiles.on("tileload", () => setUnavailable(false));
    m.on("click", (e) => onPin({ lat: e.latlng.lat, lon: e.latlng.lng }));
    for (const z of zones)
      L.circle([z.lat, z.lon], {
        radius: z.radius * 1000,
        color: "#c45523",
        weight: 2,
        fillOpacity: 0.13,
      })
        .bindPopup(z.name + " · " + z.tip)
        .addTo(m);
    for (const desk of safeStops)
      L.circleMarker([desk.lat, desk.lon], {
        radius: 8,
        color: "white",
        fillColor: "#147568",
        fillOpacity: 1,
        weight: 2,
      })
        .bindPopup(desk.name + " · " + desk.address)
        .addTo(m);
    L.circleMarker([point.lat, point.lon], {
      radius: 5,
      color: "#253b51",
      weight: 3,
      fillColor: "white",
      fillOpacity: 1,
      interactive: false,
    }).addTo(m);
    const observer = new ResizeObserver(() => m.invalidateSize());
    observer.observe(surface.current!);
    return () => {
      observer.disconnect();
      m.remove();
      map.current = undefined;
    };
  }, [point.id, online, onPin]);
  useEffect(() => {
    if (!map.current) return;
    const layer = L.layerGroup().addTo(map.current);
    for (const r of reports) {
      const el = document.createElement("div");
      el.textContent =
        tactics[r.category][0] +
        " · " +
        (r.trusted ? "Community confirmed" : "Unconfirmed") +
        " · " +
        r.detail;
      L.circleMarker([r.lat, r.lon], {
        radius: 9,
        fillColor: r.trusted ? "#b52e3c" : "#6c55a5",
        weight: 2,
        color: "#fff",
        fillOpacity: 1,
      })
        .bindPopup(el)
        .addTo(layer);
    }
    if (pin)
      L.circleMarker([pin.lat, pin.lon], {
        radius: 10,
        color: "#18252c",
        weight: 3,
        fillColor: "#ffd35b",
        fillOpacity: 1,
      })
        .bindTooltip("Report here", { permanent: true, direction: "top" })
        .addTo(layer);
    return () => {
      layer.remove();
    };
  }, [reports, pin, point.id, online]);
  return (
    <>
      <div
        ref={surface}
        className="safety-map"
        aria-label={"Safety map for " + point.name}
      />
      {(!online || unavailable) && (
        <p className="note">
          Map tiles unavailable. Use the text alerts and contacts below.
        </p>
      )}
      <div className="legend">
        <span>Precaution area</span>
        <span>Official desk</span>
        <span>Confirmed</span>
        <span>Unconfirmed</span>
      </div>
    </>
  );
}
