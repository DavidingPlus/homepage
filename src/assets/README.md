# assets

`siteLinks.json` 中的 `icon` 对应 `src/components/Links.vue` 的 `siteIcon` 映射。需要添加图标时，可在 [Iconify](https://icon-sets.iconify.design/) 选择图标，安装对应的 `@iconify-icons/<图标集>` 包，在 `Links.vue` 中导入图标数据并添加到 `siteIcon`，然后在 JSON 中使用对应的映射名称。图标数据随项目打包，页面显示时无需请求 Iconify API。

`logo/` 存放网站列表使用的本地标识。

- `MLeague` 使用本地 SVG，图形提取自 [M.LEAGUE 官方标志](https://m-league.jp/assets/media/img/common/logo-row.svg)。

- `BlackMythWukong` 使用本地 SVG，来源于 [B1 ShowInfo 的标识](https://b1.davidingplus.cn/assets/logo.svg)。

- `LarkSDK` 使用本地图片，来源于 [LarkSDK 的标识](http://caiyi.tech/larksdk/lark-logo.png)。
