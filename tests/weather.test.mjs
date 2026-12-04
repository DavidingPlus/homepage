import assert from "node:assert/strict";
import test from "node:test";
import { getCurrentWeather } from "../src/api/index.js";

const weather = {
  city: "北京市",
  adcode: "110000",
  weather: "晴",
  temperature: 0,
  wind_direction: "西风",
  wind_power: "1-2",
};

test("queries UAPI directly without a key and preserves zero degrees", async (t) => {
  const fetch = t.mock.method(globalThis, "fetch", async (url, { signal }) => {
    assert.equal(url, "https://uapis.cn/api/v1/misc/weather");
    assert.ok(signal instanceof AbortSignal);
    return Response.json(weather);
  });
  assert.deepEqual(await getCurrentWeather(), {
    adCode: { city: weather.city, adcode: weather.adcode },
    weather: { weather: "晴", temperature: 0, winddirection: "西风", windpower: "1-2" },
  });
  assert.equal(fetch.mock.callCount(), 1);
});

for (const [apiUrl, expected] of [
  [
    " https://weather.example.com/current?city=beijing ",
    "https://weather.example.com/current?city=beijing",
  ],
  ["  ", "https://uapis.cn/api/v1/misc/weather"],
]) {
  test(`uses the configured URL or the UAPI default: ${JSON.stringify(apiUrl)}`, async (t) => {
    const fetch = t.mock.method(globalThis, "fetch", async (url) => {
      assert.equal(url, expected);
      return Response.json(weather);
    });
    const result = await getCurrentWeather(apiUrl);
    assert.equal(result.weather.temperature, 0);
    assert.equal(fetch.mock.callCount(), 1);
  });
}

for (const [name, response, error] of [
  ["network failure", new TypeError("Failed to fetch"), /Failed to fetch/],
  ["HTTP error", new Response("Unavailable", { status: 503 }), /HTTP 503/],
  ["invalid JSON", new Response("not JSON"), SyntaxError],
  ["missing temperature", Response.json({ ...weather, temperature: "" }), /未返回有效天气/],
  ["missing city", Response.json({ ...weather, city: [] }), /未返回有效天气/],
  ["empty response", Response.json(null), /未返回有效天气/],
]) {
  test(`reports ${name}`, async (t) => {
    t.mock.method(globalThis, "fetch", async () => {
      if (response instanceof Error) throw response;
      return response;
    });
    await assert.rejects(getCurrentWeather(), error);
  });
}

test("aborts a stalled request after eight seconds", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  let requestSignal;
  t.mock.method(globalThis, "fetch", async (url, { signal }) => {
    requestSignal = signal;
    return new Promise((resolve, reject) => {
      signal.addEventListener("abort", () => reject(new Error("Request aborted")), { once: true });
    });
  });
  const result = getCurrentWeather();
  const failure = assert.rejects(result, /Request aborted/);
  t.mock.timers.tick(8000);
  assert.equal(requestSignal.aborted, true);
  await failure;
});
