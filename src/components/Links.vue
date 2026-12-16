<template>
  <div v-if="siteLinks[0]" class="links">
    <div class="line">
      <Icon :icon="linkIcon" width="20" height="20" />
      <span class="title">网站列表</span>
    </div>
    <!-- 网站列表 -->
    <Swiper
      v-if="siteLinks[0]"
      :modules="[Pagination, Mousewheel]"
      :slides-per-view="1"
      :space-between="40"
      :pagination="{
        el: '.swiper-pagination',
        clickable: true,
        bulletElement: 'div',
      }"
      :mousewheel="true"
    >
      <SwiperSlide v-for="site in siteLinksList" :key="site">
        <el-row class="link-all" :gutter="20">
          <el-col v-for="(item, index) in site" :span="8" :key="item">
            <div
              class="item cards"
              :style="index < 3 ? 'margin-bottom: 20px' : null"
              @click="jumpLink(item)"
            >
              <span class="site-icon" aria-hidden="true">
                <img
                  v-if="siteLogo[item.icon]"
                  :src="siteLogo[item.icon]"
                  class="site-logo"
                  alt=""
                />
                <Icon v-else :icon="siteIcon[item.icon]" width="28" height="28" />
              </span>
              <span ref="linkNames" class="name">{{ item.name }}</span>
            </div>
          </el-col>
        </el-row>
      </SwiperSlide>
      <div class="swiper-pagination" />
    </Swiper>
  </div>
</template>

<script setup>
import { Icon } from "@iconify/vue";
// 图标数据随项目打包，浏览器不需要请求 Iconify API。
import linkIcon from "@iconify-icons/fa-solid/link";
import blogIcon from "@iconify-icons/fa-solid/blog";
import compactDiscIcon from "@iconify-icons/fa-solid/compact-disc";
import cloudIcon from "@iconify-icons/fa-solid/cloud";
import compassIcon from "@iconify-icons/fa-solid/compass";
import bookIcon from "@iconify-icons/fa-solid/book";
import fireIcon from "@iconify-icons/fa-solid/fire";
import laptopCodeIcon from "@iconify-icons/fa-solid/laptop-code";
import fileCodeIcon from "@iconify-icons/fa-solid/file-code";
import toolsIcon from "@iconify-icons/fa-solid/tools";
import newspaperIcon from "@iconify-icons/fa-solid/newspaper";
import googleIcon from "@iconify-icons/fa-brands/google";
import codeIcon from "@iconify-icons/fa-solid/code";
import gamepadIcon from "@iconify-icons/fa-solid/gamepad";
import larkLogo from "@/assets/logo/larksdk.png";
import mleagueLogo from "@/assets/logo/mleague.svg";
import blackMythWukongLogo from "@/assets/logo/black-myth-wukong.svg";
import betterRemoteCommanderLogo from "@/assets/logo/better-remote-commander.svg";
import { mainStore } from "@/store";
import { Swiper, SwiperSlide } from "swiper/vue";
import { Pagination, Mousewheel } from "swiper/modules";
import siteLinks from "@/assets/siteLinks.json";

const store = mainStore();
const linkNames = ref([]);
let linkResizeObserver;

// 平衡换行不会收紧文本框；按实际最长行定宽，让 Flex 居中可见的图文组合。
const fitLinkNames = () => {
  const names = linkNames.value;
  names.forEach((name) => (name.style.width = ""));
  const widths = names.map((name) => {
    // 换算回布局尺寸，避免卡片悬浮或入场缩放影响测量。
    const scale = name.getBoundingClientRect().width / parseFloat(getComputedStyle(name).width);
    if (!scale) return 0;
    const range = document.createRange();
    range.selectNodeContents(name);
    return Math.ceil(
      Math.max(0, ...Array.from(range.getClientRects(), (rect) => rect.width / scale)),
    );
  });
  names.forEach((name, index) => {
    if (widths[index]) name.style.width = `${widths[index]}px`;
  });
};

// 计算网站链接
const siteLinksList = computed(() => {
  const result = [];
  for (let i = 0; i < siteLinks.length; i += 6) {
    const subArr = siteLinks.slice(i, i + 6);
    result.push(subArr);
  }
  return result;
});

// 本地网站标识
const siteLogo = {
  LarkSDK: larkLogo,
  MLeague: mleagueLogo,
  BlackMythWukong: blackMythWukongLogo,
  BetterRemoteCommander: betterRemoteCommanderLogo,
};

// 网站链接图标
const siteIcon = {
  Blog: blogIcon,
  Cloud: cloudIcon,
  CompactDisc: compactDiscIcon,
  Compass: compassIcon,
  Book: bookIcon,
  Fire: fireIcon,
  LaptopCode: laptopCodeIcon,
  FileCode: fileCodeIcon,
  Tools: toolsIcon,
  Newspaper: newspaperIcon,
  Google: googleIcon,
  Code: codeIcon,
  Gamepad: gamepadIcon,
};

// 链接跳转
const jumpLink = (data) => {
  if (data.name === "音乐" && store.musicClick) {
    if (typeof $openList === "function") $openList();
  } else {
    window.open(data.link, "_blank");
  }
};

onMounted(() => {
  console.log(siteLinks);
  linkResizeObserver = new ResizeObserver(fitLinkNames);
  linkNames.value.forEach((name) => linkResizeObserver.observe(name.parentElement));
  document.fonts.ready.then(fitLinkNames);
  document.fonts.addEventListener("loadingdone", fitLinkNames);
});

onBeforeUnmount(() => {
  linkResizeObserver?.disconnect();
  document.fonts.removeEventListener("loadingdone", fitLinkNames);
});
</script>

<style lang="scss" scoped>
.links {
  .line {
    margin: 2rem 0.25rem 1rem;
    font-size: 1.1rem;
    display: flex;
    align-items: center;
    animation: fade 0.5s;
    .title {
      margin-left: 8px;
      font-size: 1.15rem;
      text-shadow: 0 0 5px #00000050;
    }
  }
  .swiper {
    left: -10px;
    width: calc(100% + 20px);
    padding: 5px 10px 0;
    z-index: 0;
    .swiper-slide {
      height: 100%;
    }
    .swiper-pagination {
      margin-top: 12px;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: center;
      :deep(.swiper-pagination-bullet) {
        background-color: #fff;
        width: 20px;
        height: 4px;
        margin: 0 4px;
        border-radius: 4px;
        opacity: 0.2;
        transition: opacity 0.3s;
        &.swiper-pagination-bullet-active {
          opacity: 1;
        }
        &:hover {
          opacity: 1;
        }
      }
    }
  }
  .link-all {
    height: 220px;
    .item {
      height: 100px;
      width: 100%;
      display: flex;
      align-items: center;
      flex-direction: row;
      justify-content: center;
      gap: 8px;
      padding: 0 10px;
      animation: fade 0.5s;
      container-type: inline-size;

      &:hover {
        transform: scale(1.02);
        background: rgb(0 0 0 / 40%);
        transition: 0.3s;
      }

      &:active {
        transform: scale(1);
      }

      .site-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        flex: 0 0 28px;
        width: 28px;
        height: 28px;

        .site-logo {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }
      }

      .name {
        min-width: 0;
        font-size: clamp(0.875rem, 10cqi, 1.15rem);
        line-height: 1.2;
        text-align: left;
        text-wrap: balance;
        overflow-wrap: anywhere;
      }
      @media (max-width: 720px) {
        height: 80px;
      }
      @media (max-width: 460px) {
        // 上下布局为图标和多行名称预留空间。
        height: 100px;
        flex-direction: column;
        .name {
          flex-shrink: 0;
          text-align: center;
        }
      }
    }
    @media (max-width: 720px) {
      height: 180px;
    }
    @media (max-width: 460px) {
      height: 220px;
    }
  }
}
</style>
