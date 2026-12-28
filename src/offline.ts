import type { Trip } from "./lib";
import type { Point } from "./journey";
import type { Report } from "./safetyData";
export type Pack = {
  point: Point;
  trip: Trip;
  reports: Report[];
  updated: number;
  checked?: number;
};
const key = "yatri.active.v1";
export const isConnected = () =>
  navigator.onLine && !document.documentElement.hasAttribute("data-offline");
window.addEventListener("online", () =>
  document.documentElement.removeAttribute("data-offline"),
);
export function readPack(): Pack | undefined {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "null");
    if (
      data?.point?.id &&
      Array.isArray(data?.trip?.itinerary) &&
      Array.isArray(data?.reports)
    )
      return data;
  } catch {
    /* Private browsing or invalid snapshot. */
  }
}
export function writePack(value?: Pack) {
  try {
    if (value) localStorage.setItem(key, JSON.stringify(value));
    else localStorage.removeItem(key);
    window.dispatchEvent(new Event("packchange"));
    return true;
  } catch {
    return false;
  }
}
export function clearTrip(id?: number) {
  if (!id || readPack()?.trip.id === id) writePack();
}
export function availableReports(pack?: Pack) {
  const now = Date.now() / 1000;
  return (
    pack?.reports
      .filter(
        (r) => now - r.posted < 86400 * (r.confirms > r.disputes ? 60 : 14),
      )
      .map((r) => ({
        ...r,
        trusted:
          r.confirms -
            2 * r.disputes -
            Math.floor((now - r.posted) / 86400 / 14) >=
          2,
      })) || []
  );
}
export async function offlineReady() {
  if (!("serviceWorker" in navigator)) return false;
  try {
    if (!isConnected())
      return !!(await navigator.serviceWorker.getRegistration())?.active;
    const reg = await navigator.serviceWorker.register("/sw.js", {
      updateViaCache: "none",
    });
    await navigator.serviceWorker.ready;
    return !!reg.active;
  } catch {
    return false;
  }
}
