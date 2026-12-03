# Liuba UI Skill

从视觉参考出发，把网页设计、前端实现和浏览器验收串起来。适用于新建网页、页面改版、组件精修和设计稿还原。

[English](README.md)

## 固定流程

1. **确定范围和首个操作。** 从产品实际入口核对页面、内容与状态，写清用户打开后的前十秒会看到什么、点哪里、得到什么反馈。
2. **锁定参考稿。** 有定稿就直接使用。需要新稿时以原画和现有品牌素材作为生图输入，用 `imagegen-frontend-web` 配合 ImageGen 按实际区块出稿。
3. **还原为网页。** 用 Frontend App Builder 沿用项目技术栈实现，把文字、导航和控件做成前端组件，保留路由、数据和返回位置。
4. **浏览器实拍验收。** 从实际入口刷新页面，按相同视口、数据和状态对照设计稿。点通主要操作，核对适用的纠错和返回路径。
5. **交付。** 提供设计稿、预览入口、实拍与验证过的操作。只要草稿时，交付到设计稿阶段。

[技能说明](SKILL.md)包含局部修改、已有成稿和工具不可用时的处理方式。

## 网页示例

每个示例都包含生成的设计稿、可操作的网页和桌面及手机实拍。[下载源码压缩包](https://github.com/leoliao19911017-stack/liuba-ui-skill/archive/refs/heads/main.zip)，解压后双击各示例目录中的 `index.html` 即可试玩。

### Driftform · 手工陶瓷商品页

挑选釉色和数量、加入购物袋，再查看选中的规格和小计。 [示例文件](examples/driftform/) · [设计稿](examples/driftform/reference.png) · [手机实拍](examples/driftform/mobile.png)

![Driftform 陶瓷商品页的桌面实拍](examples/driftform/desktop.png)

### Daymark · 城市活动目录

按类别缩小活动范围、收藏一项活动，再从收藏列表找回它。 [示例文件](examples/daymark/) · [设计稿](examples/daymark/reference.png) · [手机实拍](examples/daymark/mobile.png)

![Daymark 城市活动目录的桌面实拍](examples/daymark/desktop.png)

### Meterline · 用电监控台

切换时间范围查看对应的用电数据，再从告警列表处理一条记录。 [示例文件](examples/meterline/) · [设计稿](examples/meterline/reference.png) · [手机实拍](examples/meterline/mobile.png)

![Meterline 用电监控台的桌面实拍](examples/meterline/desktop.png)

## 安装与使用

按 [安装命令](README.md#install-for-codex)安装到 Codex 的 `skills/liuba-ui-skill` 目录，开启新会话后调用。

```text
用 $liuba-ui-skill 改版这个活动目录。沿用我提供的品牌素材，做成可操作的网页，并实测筛选、收藏和返回列表。
```

[MIT 许可证](LICENSE)
