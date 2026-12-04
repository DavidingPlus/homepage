// import axios from "axios";
import fetchJsonp from "fetch-jsonp";

/**
 * 音乐播放器
 */

// 获取音乐播放列表
export const getPlayerList = async (server, type, id) => {
  const res = await fetch(
    `${import.meta.env.VITE_SONG_API}?server=${server}&type=${type}&id=${id}`,
  );
  const data = await res.json();

  if (data[0].url.startsWith("@")) {
    // eslint-disable-next-line no-unused-vars
    const [handle, jsonpCallback, jsonpCallbackFunction, url] = data[0].url.split("@").slice(1);
    const jsonpData = await fetchJsonp(url).then((res) => res.json());
    const domain = (
      jsonpData.req_0.data.sip.find((i) => !i.startsWith("http://ws")) ||
      jsonpData.req_0.data.sip[0]
    ).replace("http://", "https://");

    return data.map((v, i) => ({
      name: v.name || v.title,
      artist: v.artist || v.author,
      url: domain + jsonpData.req_0.data.midurlinfo[i].purl,
      cover: v.cover || v.pic,
      lrc: v.lrc,
    }));
  } else {
    return data.map((v) => ({
      name: v.name || v.title,
      artist: v.artist || v.author,
      url: v.url,
      cover: v.cover || v.pic,
      lrc: v.lrc,
    }));
  }
};

/**
 * 一言
 */

// 获取一言数据
export const getHitokoto = async () => {
  const res = await fetch(import.meta.env.VITE_HITOKOTO_API?.trim() || "https://v1.hitokoto.cn");
  return await res.json();
};

/**
 * 天气
 */

// 接口需返回 UAPI 格式：https://uapis.cn/docs/api-reference/get-misc-weather
export const getCurrentWeather = async (apiUrl) => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(apiUrl?.trim() || "https://uapis.cn/api/v1/misc/weather", {
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`天气接口请求失败：HTTP ${res.status}`);
    const data = await res.json();
    if (
      typeof data?.city !== "string" ||
      !data.city.trim() ||
      typeof data.weather !== "string" ||
      !data.weather.trim() ||
      !["string", "number"].includes(typeof data.temperature) ||
      String(data.temperature).trim() === "" ||
      !Number.isFinite(Number(data.temperature))
    ) {
      throw new Error("天气接口未返回有效天气");
    }
    return {
      adCode: { city: data.city, adcode: data.adcode },
      weather: {
        weather: data.weather,
        temperature: data.temperature,
        winddirection: data.wind_direction,
        windpower: data.wind_power,
      },
    };
  } finally {
    clearTimeout(timeout);
  }
};
