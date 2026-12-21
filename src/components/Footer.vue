<template>
  <footer id="footer" :class="store.footerBlur ? 'blur' : null">
    <div class="footer-main">
      <Transition name="fade" mode="out-in">
        <div v-if="!store.playerState || !store.playerLrcShow" class="power">
          <span>
            <span :class="startYear < fullYear ? 'c-hidden' : 'hidden'">Copyright&nbsp;</span>
            &copy;
            <span v-if="startYear < fullYear" class="site-start">
              {{ startYear }}
              -
            </span>
            {{ fullYear }}
            <a :href="siteUrl">{{ siteAuthor }}</a>
          </span>
          <!-- 以下信息请不要修改哦 -->
          <span class="hidden">
            &amp;&nbsp;Made&nbsp;by
            <a :href="config.github" target="_blank">
              {{ config.author }}
            </a>
          </span>
        </div>
        <div v-else class="lrc">
          <Transition name="fade" mode="out-in">
            <div class="lrc-all" :key="store.getPlayerLrc">
              <music-one theme="filled" size="18" fill="#efefef" />
              <span class="lrc-text text-hidden" v-html="store.getPlayerLrc" />
              <music-one theme="filled" size="18" fill="#efefef" />
            </div>
          </Transition>
        </div>
      </Transition>
    </div>
    <!-- 站点备案 -->
    <div v-if="siteIcp || siteMpsUrl" class="filings">
      <a v-if="siteIcp" class="filing" href="https://beian.miit.gov.cn" target="_blank">
        {{ siteIcp }}
      </a>
      <a
        v-if="siteMpsUrl"
        class="filing"
        :href="siteMpsUrl"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img src="/images/icon/mps.png" alt="" width="16" height="16" />
        {{ siteMps }}
      </a>
    </div>
  </footer>
</template>

<script setup>
import { MusicOne } from "@icon-park/vue-next";
import { mainStore } from "@/store";
import config from "@/../package.json";

const store = mainStore();
const fullYear = new Date().getFullYear();

// 加载配置数据
// const siteStartDate = ref(import.meta.env.VITE_SITE_START);
const startYear = ref(
  import.meta.env.VITE_SITE_START?.length >= 4
    ? import.meta.env.VITE_SITE_START.substring(0, 4)
    : null,
);
const siteIcp = import.meta.env.VITE_SITE_ICP?.trim();
const siteMps = import.meta.env.VITE_SITE_MPS?.trim();
const siteMpsCode = import.meta.env.VITE_SITE_MPS_CODE?.trim();
const siteMpsUrl =
  siteMps && siteMpsCode
    ? `https://beian.mps.gov.cn/#/query/webSearch?code=${encodeURIComponent(siteMpsCode)}`
    : "";
const siteAuthor = ref(import.meta.env.VITE_SITE_AUTHOR);
const siteUrl = computed(() => {
  const url = import.meta.env.VITE_SITE_URL;
  if (!url) return "https://www.imsyy.top";
  // 判断协议前缀
  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    return "//" + url;
  }
  return url;
});
</script>

<style lang="scss" scoped>
#footer {
  width: 100%;
  position: absolute;
  bottom: 0;
  left: 0;
  height: 46px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  line-height: 1.125;
  text-align: center;
  z-index: 0;
  font-size: 14px;
  // 文字不换行
  word-break: keep-all;
  white-space: nowrap;
  .footer-main {
    min-width: 0;
    max-width: 100%;
  }
  .power {
    animation: fade 0.3s;
  }
  .filings,
  .filing {
    display: flex;
    align-items: center;
    flex-shrink: 0;
  }
  .filings {
    gap: 8px;
  }
  .filings::before,
  .filing + .filing::before {
    content: "";
    width: 1px;
    height: 12px;
    background: rgb(255 255 255 / 25%);
  }
  .filing {
    gap: 4px;
    & + .filing::before {
      margin-right: 4px;
    }
  }
  .lrc {
    padding: 0 8px;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    .lrc-all {
      min-width: 0;
      display: flex;
      flex-direction: row;
      justify-content: center;
      align-items: center;
      .lrc-text {
        margin: 0 8px;
      }
      .i-icon {
        width: var(--footer-lyric-icon-size, 18px);
        height: var(--footer-lyric-icon-size, 18px);
        flex-shrink: 0;
        display: inherit;
        :deep(svg) {
          width: 100%;
          height: 100%;
        }
      }
    }
  }
  &.blur {
    backdrop-filter: blur(10px);
    background: rgb(0 0 0 / 25%);
    font-size: 16px;
  }
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.15s ease-in-out;
  }
  @media (max-width: 720px) {
    font-size: 0.9rem;
    &.blur {
      font-size: 0.9rem;
    }
  }
  // 为两种备案预留完整的一行。
  @media (max-width: 880px) {
    flex-direction: column;
    gap: 2px;
    .filings::before {
      display: none;
    }
  }
  @media (max-width: 400px) {
    .filings {
      font-size: min(0.9rem, 3.5vw);
    }
  }
  @media (max-width: 560px) {
    .c-hidden {
      display: none;
    }
  }
  @media (max-width: 480px) {
    .hidden {
      display: none;
    }
  }
}

// 播放进度条固定在窗口底部，给它留出点击区域。
:global(body:has(> .music-progress) #footer:has(.filings)) {
  padding-bottom: 16px;
  @media (max-width: 880px) {
    padding-bottom: 17px;
    gap: 0;
    line-height: 13px;
    --footer-lyric-icon-size: 13px;
  }
}
</style>
