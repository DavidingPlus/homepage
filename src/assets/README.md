# assets

`siteLinks.json` 中的 `icon` 对应 `src/components/Links.vue` 的 `siteIcon` 映射。需要添加图标时，可在 [Iconify](https://icon-sets.iconify.design/) 选择图标，安装对应的 `@iconify-icons/<图标集>` 包，在 `Links.vue` 中导入图标数据并添加到 `siteIcon`，然后在 JSON 中使用对应的映射名称。图标数据随项目打包，页面显示时无需请求 Iconify API。
