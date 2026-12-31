# FieldPlotter

Turn raw RTK/GPS survey points into GIS topology lines and CAD drawings — 100% locally in your browser.

`index.html` 是英文宣传首页（`main.html` 为完整应用）；源文件即线上文件，GitHub Pages 直接发布。

把外业 RTK/GPS 原始测点变成 GIS 拓扑连线与 CAD 图纸——纯静态、无后端、无构建，直接在浏览器本地完成。当前版本 **v2.3**。

## 特性

- **零依赖部署**：纯 HTML/CSS/JS；Leaflet 1.9.4 与 SheetJS 0.20.3 已本地化，无需 npm、无需联网即可运行核心功能。
- **双地图模式**：离线 `Local CAD 网格`（自绘 Canvas 瓦片 + 坐标标尺）；联网 `ESRI 卫星图` / `OSM 街道图`。
- **多格式导入**：南方 DAT、PNEZD、PENZD、WGS84 经纬度（可自动识别），支持粘贴文本、选择/拖拽文件、`.xlsx`、`.geojson`、From-To CSV。
- **坐标纠偏**：E/N 互换、`+ΔE/+ΔN` 偏移、米/美制英尺/国际英尺单位、UTM 分带反算，以及**两点卫星校准（Helmert 四参数）**。
- **点线作业**：像素磁吸（半径可调/可关闭）、磁吸悬浮信息窗（含连线预览平距/斜距）、连续连线与实时橡皮筋、撤销上一段、在线改名/编码/删点、点名智能防重叠。
- **界面多语言**：zh / zh-TW / en / de / fr / ja，切换即时生效（含 HUD、弹窗、列表等动态文案），偏好存 `localStorage`。
- **高性能**：视口缓存 + rAF 节流 + Canvas 覆盖层增量重绘，内置 3000 点压测样例。
- **6 种导出**：Excel 双表（Points + From-To_Lines）、起止点拓扑 CSV、点位表 CSV、AutoCAD R12 `.dxf`、Google Earth `.kml`、GeoJSON。

## 快速开始

直接双击打开 `main.html`，或起一个静态服务器：

```bash
uv run python -m http.server 8080
# 浏览器打开 http://localhost:8080/main.html
```

首次打开为空白工程、默认英文界面；点击 **20-pt WGS84 Demo** 载入 20 点 WGS84 演示数据（自动生成 Boundary / Centerline / PowerLine 三条连线并定位到卫星图）。ESRI / OSM 底图瓦片需要联网；其余功能离线可用。

## 界面

- **1. 导入与坐标**：样例数据、文本/文件导入、格式与投影参数、两点卫星校准。
- **2. 点线作业**：连线管理、分页点位表（每页 50 条，可搜索）。
- **3. 导出拓扑/CAD**：6 种导出，可选"保留原始采集坐标"（默认开启）。
- **右侧地图**：底图切换、点名显示模式（智能防重叠/全显/仅选中端点/隐藏）、磁吸半径、全图；悬浮信息窗；选中点快捷条。

## 支持的格式

导入（默认自动识别）：

| 格式 | 列顺序 |
| --- | --- |
| 南方 DAT | `点名, 编码, 东坐标E, 北坐标N, 高程Z` |
| PNEZD | `点名, N, E, Z, 编码` |
| PENZD | `点名, E, N, Z, 编码` |
| WGS84 经纬度 | `点名, 纬度Lat, 经度Lon, Z, 编码` |

导出的 Excel 双表、From-To CSV、GeoJSON 可重新导入还原测点与连线。

## 坐标链路

```
raw*（原始采集） → base*（换轴 + 偏移） → metric*（× 单位系数，米）
                                    ├─ 经纬度来源：正算 UTM
                                    ├─ 已校准：Helmert 四参数 → Web Mercator → WGS84
                                    └─ metric 落在 UTM 合理范围：反算 WGS84
```

## 目录结构

```
main.html              # 页面结构与内联事件
css/main.css           # 主题、布局、HUD
css/leaflet.css        # Leaflet 1.9.4（第三方）
css/images/            # Leaflet 图标
js/main.js             # 全部业务逻辑
js/leaflet.js          # Leaflet 1.9.4（第三方）
js/xlsx.full.min.js    # SheetJS 0.20.3（第三方）
LICENSE                # AGPL-3.0
```

## 许可

[GNU AGPL-3.0](LICENSE)。
