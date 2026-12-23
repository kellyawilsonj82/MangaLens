![MangaLens 漫画翻译](banner.png)

# MangaLens　v1.0.1

免费的安卓漫画实时翻译工具。让日语、韩语和英语对白直接在画面上显示为简体中文。

改善单张漫画静止时的自动翻译和密集对白识别。重新识别同一页时保留已有译文，减少闪烁。优化模型预热和暂停后的恢复。

[English](README_EN.md)　[官方网站](https://kellyawilsonj82.github.io/MangaLens/)　[版本发布](https://github.com/kellyawilsonj82/MangaLens/releases/tag/v1.0.1)　[安装说明](INSTALLATION.md)　[常见问题](FAQ.md)

<img src="full.png" width="84" alt="MangaLens">　<img src="mini.png" width="84" alt="Mangalens mini">

### [MangaLens · v1.0.1 · 115.9 MiB](https://github.com/kellyawilsonj82/MangaLens/releases/download/v1.0.1/MangaLens-v1.0.1.apk)

Android 10+ · arm64-v8a, armeabi-v7a, x86, x86_64

SHA-256　9cb876620df68c4161e028f7074e234fe9fc60dbbc26db14cac8852910baef26

签名证书　f23092761b4aeb351fe81a1e2d46c22dfbc7cc105434910390e8b922464ad42c

### [Mangalens mini · v1.0.1 · 584.2 MiB](https://github.com/kellyawilsonj82/MangaLens/releases/download/v1.0.1/Mangalens-mini-v1.0.1.apk)

Android 10+ · arm64-v8a, x86_64

SHA-256　263ff19f82a6df090c2119f2aa96697201f8ac06c45686f89f3c946a23eed1a6

签名证书　be2f6e7724250fc5732eddf2a2c92ddb5e8e2809572d60e1b763943422808f49

| 功能 | MangaLens | Mangalens mini |
|---|---|---|
| 使用费用 | 免费 | 免费 |
| 日语、韩语、英语 | 简体中文 | 简体中文 |
| 竖排与右至左 | 支持 | 支持 |
| 实时悬浮和局部翻译 | 支持 | 支持 |
| 作品与人物词库 | 支持 | 支持 |
| 本地翻译 | 备好语言包后 | 首次即可离线 |
| 智能复核 / AI 精译 | 可选 Q4 | 不提供 |
| Google 服务 | 使用 ML Kit | 无需 |
| 首次下载语言包 | 需要 | 已内置 |
| 断网首次使用 | 需先准备 | 支持 |
| APK 大小 | 115.9 MiB | 584.2 MiB |
| 推荐设备 | AI 需 ARM64 | 64 位安卓 |
| 适合 | 希望复核复杂对白 | 希望开箱离线 |

## 阅读效果

<img src="full-home.png" width="22%" alt="原版首页"> <img src="mini-home.png" width="22%" alt="mini 首页"> <img src="ja-original.png" width="22%" alt="原创竖排样页"> <img src="ja-result.png" width="22%" alt="mini 中文覆盖">

下载对应 APK，核对校验值后安装。Windows 可运行 Get-FileHash 加文件名，macOS 使用 shasum -a 256 加文件名。原版请先准备语言包，mini 无需 Google 服务。允许悬浮窗，选语言，点开始实时翻译，优先只共享漫画应用。

原版智能模式可用本地 Q4 复核，权重需单独导入。想断网首用请选 mini。设置中展开高级选项可调右至左和竖排。免费使用，无广告和会员。仓库提供分发文件，未开放应用源码。

仅限 Android 10 及以上。复杂气泡、手写字、人名和语气可能识别或翻译有误。受保护页面可能黑屏。旧 Debug 版签名不同，不能直接覆盖，请先保留旧版并逐部作品导出词库。正式版更新请用同一产品的新包覆盖安装。

[校验清单](SHA256SUMS.txt)　[隐私](PRIVACY.md)　[更新记录](CHANGELOG.md)　[许可与致谢](THIRD_PARTY_NOTICES.md)　[问题反馈](https://github.com/kellyawilsonj82/MangaLens/issues)
