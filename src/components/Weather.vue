<template>
  <div class="weather" v-if="weatherData.adCode.city && weatherData.weather.weather">
    <span>{{ weatherData.adCode.city }}&nbsp;</span>
    <span>{{ weatherData.weather.weather }}&nbsp;</span>
    <span>{{ weatherData.weather.temperature }}℃</span>
    <span class="sm-hidden" v-if="weatherData.weather.winddirection">
      &nbsp;{{
        weatherData.weather.winddirection?.endsWith("风")
          ? weatherData.weather.winddirection
          : weatherData.weather.winddirection + "风"
      }}&nbsp;
    </span>
    <span class="sm-hidden" v-if="weatherData.weather.windpower">
      {{ weatherData.weather.windpower
      }}{{ /\d$/.test(weatherData.weather.windpower) ? " 级" : "" }}
    </span>
  </div>
  <div class="weather" v-else>
    <span>{{ isLoading ? "天气数据加载中" : "天气数据获取失败" }}</span>
  </div>
</template>

<script setup>
import { getCurrentWeather } from "@/api";
import { Error } from "@icon-park/vue-next";

const isLoading = ref(true);

// 天气数据
const weatherData = reactive({
  adCode: {
    city: null, // 城市
    adcode: null, // 城市编码
  },
  weather: {
    weather: null, // 天气现象
    temperature: null, // 实时气温
    winddirection: null, // 风向描述
    windpower: null, // 风力级别
  },
});

// 获取天气数据
const getWeatherData = async () => {
  try {
    Object.assign(weatherData, await getCurrentWeather(import.meta.env.VITE_WEATHER_API));
  } catch (error) {
    console.error("天气信息获取失败:" + error);
    onError("天气信息获取失败");
  } finally {
    isLoading.value = false;
  }
};

// 报错信息
const onError = (message) => {
  ElMessage({
    message,
    icon: h(Error, {
      theme: "filled",
      fill: "#efefef",
    }),
  });
  console.error(message);
};

onMounted(() => {
  // 调用获取天气
  getWeatherData();
});
</script>
