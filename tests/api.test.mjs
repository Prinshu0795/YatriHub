import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";

const base = process.env.TEST_URL || "http://127.0.0.1:8081";
if (!["localhost", "127.0.0.1"].includes(new URL(base).hostname))
  throw new Error("Run with a local test service");
function client() {
  let token = "",
    cookie = "";
  return async (
    route,
    method = "GET",
    data = {},
    status = 200,
    csrf = token,
  ) => {
    const res = await fetch(base + "/api/" + route, {
      method,
      headers: {
        Cookie: cookie,
        "X-CSRF-Token": csrf,
        "Content-Type": "application/json",
      },
      body: method === "GET" ? undefined : JSON.stringify(data),
    });
    const update = res.headers.get("set-cookie");
    if (update) cookie = update.split(";")[0];
    const json = await res.json();
    assert.equal(
      res.status,
      status,
      method + " " + route + " " + (json?.error || ""),
    );
    if (json?.token) token = json.token;
    return json;
  };
}

test("catalogue, sessions, CSRF, ownership and complete trip lifecycle", async (t) => {
  const alice = client(),
    bob = client();
  const guides = await alice("guides");
  assert.equal(guides.length, 10);
  for (const g of guides) {
    assert.equal(new Set(g.stops).size, 9);
    assert.ok(g.source.startsWith("https://"));
  }
  const credentials = {
    name: "Test Traveller",
    email: randomUUID() + "@example.com",
    password: randomUUID(),
  };
  const other = { ...credentials, email: randomUUID() + "@example.com" };
  const guest = await alice("session");
  assert.equal(guest.user, null);
  await alice("trips", "POST", {}, 401);
  await alice("register", "POST", credentials, 403, "wrong");
  await alice("register", "POST", { ...credentials, email: "bad" }, 422);
  const signed = await alice("register", "POST", credentials, 201);
  t.after(async () => {
    if ((await alice("session")).user)
      await alice("account", "DELETE", credentials);
  });
  assert.notEqual(signed.token, guest.token);
  assert.equal(signed.user.email, credentials.email);
  assert.equal(signed.user.password_hash, undefined);
  await bob("session");
  await bob("register", "POST", credentials, 409);
  await bob("register", "POST", other, 201);
  t.after(async () => {
    if ((await bob("session")).user) await bob("account", "DELETE", other);
  });
  await alice("saved/invalid", "PUT", {}, 404);
  await alice("saved/jaipur", "PUT");
  assert.deepEqual((await alice("saved/jaipur", "PUT")).saved, ["jaipur"]);
  assert.deepEqual((await bob("session")).saved, []);
  const plan = {
    destination: "jaipur",
    start: "2030-04-01",
    travellers: 3,
    budget: 2300,
    itinerary: [["Hawa Mahal"], ["जयपुर", "Lunch"]],
    notes: "A family trip",
  };
  for (const bad of [
    { start: "2030-02-30" },
    { travellers: 0 },
    { budget: -10 },
    { itinerary: [] },
    { itinerary: [[" "]] },
    { itinerary: Array(15).fill([]) },
  ]) {
    await alice("trips", "POST", { ...plan, ...bad }, 422);
  }
  const { id } = await alice("trips", "POST", plan, 201);
  const trip = { ...plan, id, revision: 1 };
  assert.deepEqual((await alice("session")).trips, [trip]);
  assert.deepEqual((await bob("session")).trips, []);
  await bob("trips/" + id, "PUT", trip, 409);
  await bob("trips/" + id, "DELETE", trip, 409);
  await alice("trips/" + id, "PUT", { ...trip, budget: 3700 });
  await alice("trips/" + id, "PUT", trip, 409);
  await alice("trips/" + id, "DELETE", trip, 409);
  assert.equal((await alice("logout", "POST")).user, null);
  await alice(
    "login",
    "POST",
    { ...credentials, password: "invalid-password" },
    401,
  );
  const again = await alice("login", "POST", credentials);
  assert.equal(again.trips[0].budget, 3700);
  assert.deepEqual((await alice("saved/jaipur", "DELETE")).saved, []);
  assert.deepEqual(
    (await alice("trips/" + id, "DELETE", { revision: 2 })).trips,
    [],
  );
  const journey = {
    from: {
      id: "de-g1273294",
      name: "Delhi",
      state: "Delhi",
      lat: 28.65,
      lon: 77.23,
    },
    to: {
      id: "ja-g1269515",
      name: "Jaipur",
      state: "Rajasthan",
      lat: 26.92,
      lon: 75.79,
    },
    mode: "bus",
    style: "budget",
    round: true,
  };
  const route = { ...plan, destination: "india", journey };
  for (const bad of [
    { mode: "other" },
    { to: journey.from },
    { style: "invalid" },
    { round: 1 },
    { from: { ...journey.from, lat: 200 } },
  ]) {
    await alice(
      "trips",
      "POST",
      { ...route, journey: { ...journey, ...bad } },
      422,
    );
  }
  const added = await alice("trips", "POST", route, 201);
  assert.deepEqual((await alice("session")).trips[0].journey, journey);
  await alice("trips/" + added.id, "PUT", {
    ...route,
    revision: 1,
    journey: { ...journey, round: false },
  });
  assert.equal((await alice("session")).trips[0].journey.round, false);
  assert.deepEqual((await bob("session")).trips, []);
  await alice("account", "DELETE", { password: "wrong" }, 422);
  await alice("account", "DELETE", credentials);
  assert.equal((await alice("session")).user, null);
  await alice("login", "POST", credentials, 401);
});
