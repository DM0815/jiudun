# 深潜禁区

中文单机回合制潜水生存游戏。初始潜点是广西都安的九顿天窗，世界地图提供 3,859 个可选条目。通过中文地区名、原文地名、地形和探索进度查找潜点，切到「精选」即可查看六个区域的 72 个摄影任务。

## 运行

下载完整项目，解压后用现代浏览器打开 `index.html` 即可离线游玩。也可在项目根目录运行 `python3 -m http.server 4173` 并访问对应端口。无需构建或安装依赖。用 Node.js 20+ 运行 `node --test test.cjs` 验证路线。

同一浏览器和地址下，游戏自动保存当前潜水、已完成站点的最高分和最近 100 次日志。浏览器限制本地文件存储时，可通过 HTTP 运行来保存进度。

## 玩法

- 在 1,200 元预算与 9 kg 载重内选配装备。冰下潜水要考虑保温，沉船和洞穴更费电。
- 每次行动消耗若干资源，选择前可预览代价。路线剖面标出当前位置、分岔、交汇和支线。返程基础耗气只计算移动，突发状况会增加消耗。
- 可以随时在普通路段折返。安全出水结算深度和余气，带回目标影像可完成该站。调查支线或完成额外任务能获得更多分数。任一状态归零则本次得分为零。
- 本作采用虚构的水下路线、深度、事件与资源模型。地图仅作游戏选关示意，请勿用于真实潜水或导航。

## 数据与美术

- `data/locations.js` 合并 [Diver Earth (diverearth.com)](https://diverearth.com/open-data) 和 [dive-sites-open](https://github.com/AndreiC79/dive-sites-open) 的开放位置数据，按来源标识去重、精简字段并舍入坐标。各行依次为名称、地区代码、经度、纬度、标签、来源标识和别名。含 [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) 与 Wikidata (CC0) 数据。合并位置数据库以 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。
- `data/expeditions.js` 为精选任务，含逐站资料链接和区域示意坐标，关联重合的开放记录。普通点按标签或名称推断游戏地形，缺少标签时默认开放水域。社区数据覆盖和分类存在局限，可能包含重名、重复或设施点。
- 世界轮廓来自 [Natural Earth 1:110m Land](https://www.naturalearthdata.com/)，公有领域。字体为 [Noto Sans SC](https://github.com/google/fonts/tree/main/ofl/notosanssc) 字符子集，采用 SIL OFL 1.1，见 `assets/OFL.txt`。
- 美术为 AI 生成的场景示意图。八类环境共享主题画面，九顿天窗另有双洞和记录仪场景。站点参数决定各段相对深度、支线、流速和能耗。音效由 Web Audio 实时合成。
