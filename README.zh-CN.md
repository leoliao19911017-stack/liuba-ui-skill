# Liuba UI Skill

把六爸趣学实际采用的网页设计方法整理成一套固定工作流。适用于新建网页、重做已有页面、精修组件，以及把用户选定的设计稿还原成可操作的网页。

[English](README.md)

## 固定流程

1. **确定范围和首个操作。** 从产品实际入口核对页面、内容与状态，写清用户打开后的前十秒会看到什么、点哪里、得到什么反馈。
2. **锁定参考稿。** 有定稿就直接使用。需要新稿时以原画和现有品牌素材作为生图输入，用 `imagegen-frontend-web` 配合 ImageGen 按实际区块出稿。
3. **还原为网页。** 用 Frontend App Builder 沿用项目技术栈实现，把文字、导航和控件做成前端组件，保留路由、数据和返回位置。
4. **浏览器实拍验收。** 从实际入口刷新页面，按相同视口、数据和状态对照设计稿。点通主要操作，核对适用的纠错和返回路径。
5. **交付。** 提供设计稿、预览入口、实拍与验证过的操作。只要草稿时，交付到设计稿阶段。

[技能说明](SKILL.md)包含局部修改、有现成设计稿和工具不可用时的处理方式。[学习页面案例](references/learning-pages.md)介绍教材书架、活动册和互动课如何套用这套流程。

## 安装与使用

按 [安装命令](README.md#install-for-codex)安装到 Codex 的 `skills/liuba-ui-skill` 目录，开启新会话后调用。

```text
用 $liuba-ui-skill 改版这个课程目录。用我提供的原画出稿并实现，验收从目录进入课程，再返回原书签和滚动位置。
```

Liuba UI Skill 已接替原 Ultra UI Skill，继续使用原仓库地址。如果本机已安装旧版，可在装好新版后把 `ultra-ui-skill` 目录移出技能搜索目录。

已有原画或品牌素材时优先使用它们。没有指定方向时可以参考[风格预设](references/style-presets.md)。[旧版 Mosaic 案例与风格图册](https://github.com/leoliao19911017-stack/ultra-ui-skill/tree/4edcadb63db05a078fb0b4cb19e670ccfa72b81b)仍可从原提交查看。

[MIT 许可证](LICENSE)
