# FieldPlotter

Turn raw RTK/GPS survey points into GIS topology lines and CAD drawings — 100% locally in your browser.

`index.html` 是宣传首页（默认英文，支持 en / zh / zh-TW / de / fr / ja 六语言本地切换；`main.html` 为完整应用）；源文件即线上文件，Cloudflare Pages 直连 GitHub 仓库根路径发布（线上地址 `https://fieldplotter.lygntx.eu.org/`，站内链接用 pretty URL `/main`）。

把外业 RTK/GPS 原始测点变成 GIS 拓扑连线与 CAD 图纸——纯静态、无后端、无构建，直接在浏览器本地完成。当前版本 **v2.8**。

## 特性

- **零依赖部署**：纯 HTML/CSS/JS；Leaflet 1.9.4 与 SheetJS 0.20.3 已本地化，无需 npm、无需联网即可运行核心功能。
- **双地图模式**：离线 `Local CAD 网格`（自绘 Canvas 瓦片 + 坐标标尺）；联网 `ESRI 卫星图` / `街道图`（街道图优先 OSM，不可达时自动改用 ESRI World Street Map）。
- **多格式导入**：南方 DAT、PNEZD、PENZD、WGS84 经纬度（可自动识别），支持粘贴文本、选择/拖拽文件、`.xlsx`、`.geojson`、From-To CSV。
- **坐标纠偏**：E/N 互换、`+ΔE/+ΔN` 偏移、米/美制英尺/国际英尺单位、UTM 分带反算，以及**两点卫星校准（Helmert 四参数）**。
- **点线作业**：像素磁吸（半径可调/可关闭）、磁吸悬浮信息窗（含连线预览平距/斜距）、连续连线与实时橡皮筋、撤销上一段、在线改名/编码/删点、点名智能防重叠；Esc 退出连线模式。
- **界面多语言**：zh / zh-TW / en / de / fr / ja，切换即时生效（含 HUD、弹窗、列表等动态文案），偏好存 `localStorage`。
- **高性能**：视口缓存 + rAF 节流 + Canvas 覆盖层增量重绘，内置 3000 点压测样例。
- **6 种导出**：Excel 双表（Points + From-To_Lines）、起止点拓扑 CSV、点位表 CSV、AutoCAD R12 `.dxf`、Google Earth `.kml`、GeoJSON。

## 近期改进（v2.6 → v2.8）

- **街道底图容错（v2.8）**：街道图优先 OSM 瓦片，探测不可达（如国内网络）时自动改用 ESRI World Street Map，不再出现空白底图；下拉选项更名为「街道图」。
- **两点校准更顺手**：选点输入框改为自定义自动补全（点名子串过滤、前缀优先、↑↓/Enter/Esc，取代会卡顿的原生 `datalist`）；A/B 目标可直接录入/粘贴经纬度或用 ΔE/ΔN 米制偏移微调；微调输入未应用前在地图上显示 70% 透明**虚影点**作为落点参考。
- **写回不阻塞地图**：解算后改为页面内确认条（不再用阻塞渲染的 `confirm`），可先平移/缩放核对卫星贴合，再选择「写回坐标 (UTM 米制)」或「保留原坐标」。
- **写回后重复解算修复**：再次移动 A/B 并解算会按新四参数联动全体测点（此前因 `sourceIsLatLon` 提前返回而不动）。
- **米制导出与回导**：Excel / 点位表 CSV 的 `E_Local/N_Local` 固定输出自动选带的 UTM 米制坐标并附 `UTM_Zone`（勾选保留原始坐标时加 `Raw_E/Raw_N`）；回导以 `Lat/Lon`（或度值识别 / `UTM_Zone`）为权威，导出→重读位置一致。
- **默认英文 + 空工程启动**：首次打开不预载样例，点击 `20-pt WGS84 Demo` 载入 20 点 WGS84 演示数据并自动生成三条连线。
- **宣传站**：新增英文首页、隐私页、404、robots、sitemap（独立于主应用，无统计/广告/外部脚本）。

## 快速开始

直接双击打开 `main.html`，或起一个静态服务器：

```bash
uv run python -m http.server 8080
# 浏览器打开 http://localhost:8080/main.html
```

首次打开为空白工程、默认英文界面；点击 **20-pt WGS84 Demo** 载入 20 点 WGS84 演示数据（自动生成 Boundary / Centerline / PowerLine 三条连线并定位到卫星图）。ESRI / 街道图底图瓦片需要联网；其余功能离线可用。`main.html?lang=zh` 可直达中文界面。

## 界面

- **1. 导入与坐标**：样例数据、文本/文件导入、格式与投影参数、两点卫星校准（选点自动补全 / 经纬度 / ΔE·ΔN 微调 / 虚影预览 / 解算）。
- **2. 点线作业**：连线管理、分页点位表（每页 50 条，可搜索）。
- **3. 导出拓扑/CAD**：6 种导出，可选"保留原始采集坐标"（默认开启，仅作用于 DXF / 起止点 CSV / 局部 WKT）。
- **右侧地图**：底图切换、点名显示模式（智能防重叠/全显/仅选中端点/隐藏）、磁吸半径、全图；悬浮信息窗；选中点快捷条。

## 支持的格式

导入（默认自动识别）：

| 格式 | 列顺序 |
| --- | --- |
| 南方 DAT | `点名, 编码, 东坐标E, 北坐标N, 高程Z` |
| PNEZD | `点名, N, E, Z, 编码` |
| PENZD | `点名, E, N, Z, 编码` |
| WGS84 经纬度 | `点名, 纬度Lat, 经度Lon, Z, 编码` |

导出的 Excel 双表、From-To CSV、GeoJSON 可重新导入还原测点与连线。Excel 的 `E_Local/N_Local` 为 UTM 米制，GIS 中按 `UTM_Zone` 列选对应 EPSG（如 `50N` → EPSG:32650），或直接使用 `Lat/Lon`（EPSG:4326）。

## 坐标链路

```
raw*（原始采集） → base*（换轴 + 偏移） → metric*（× 单位系数，米）
                                    ├─ 经纬度来源 / 写回后：由 raw 还原权威经纬度（写回后 raw 为 UTM 米值）
                                    ├─ 已校准（本地基准）：Helmert 四参数 → Web Mercator → WGS84
                                    ├─ 已写回再校准（WGS84 基准）：当前 WGS84 上做相似变换微调
                                    └─ metric 落在 UTM 合理范围：反算 WGS84
```

## 目录结构

```
main.html              # 主应用结构与内联事件
index.html             # 宣传首页（默认英文，六语言本地切换）
js/site-i18n.js        # 宣传首页六语言文案与切换
privacy/index.html     # 英文隐私页
css/main.css           # 主应用主题、布局、HUD
css/site.css           # 宣传站样式
css/leaflet.css        # Leaflet 1.9.4（第三方）
css/images/            # Leaflet 图标
js/main.js             # 全部业务逻辑
js/leaflet.js          # Leaflet 1.9.4（第三方）
js/xlsx.full.min.js    # SheetJS 0.20.3（第三方）
assets/                # favicon / OG 图
LICENSE                # AGPL-3.0
```

## 许可

[GNU AGPL-3.0](LICENSE)。
