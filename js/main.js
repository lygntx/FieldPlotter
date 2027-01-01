/* =========================================================================
 * 1. 多语言 (zh / zh-TW / en / de / fr / ja)
 *    - HTML 静态文案: data-i18n / data-i18n-placeholder
 *    - JS 动态文案: 用 t(键, { 变量: 值 }) 取文案
 *    - 切换语言后由 refreshLocalizedUI() 重绘所有动态生成的文案
 * ========================================================================= */
const I18N = {
  zh: {
    app_title: "FieldPlotter v2.8 — 高性能 RTK 测绘绘图 & GIS 拓扑工具",
    stats_badge: "{points} 点 · {lines} 线",
    draw_toggle_off: "✏️ 连线模式：关",
    draw_toggle_on: "✏️ 连线模式：开",
    tab_import: "1. 导入与坐标",
    tab_work: "2. 点线作业",
    tab_export: "3. 导出拓扑/CAD",
    quick_samples: "测试数据快速加载",
    import_data: "导入外业数据 / 存档回导",
    sample_wgs84_20: "20点 WGS84 演示",
    sample_austin30: "30点UTM(Austin)",
    sample_bench3000: "⚡ 3000点压测",
    dropzone: "点击选择或拖拽文件 (.dat, .csv, .txt, .xlsx, .geojson)",
    raw_input_label: "或直接粘贴坐标文本：",
    raw_input_ph: "支持：南方DAT (点名,编码,Y东,X北,高程)、PNEZD、PENZD、WGS84经纬度...",
    append_mode: "连续作业 (追加到现有工程)",
    btn_parse_load: "解析并加载到地图",
    btn_clear: "清空",
    crs_params_title: "坐标系与投影参数",
    label_format: "数据格式",
    fmt_auto: "自动识别 (Auto)",
    fmt_south_dat: "南方 DAT (点,码,E,N,Z)",
    fmt_pnezd: "PNEZD (点,N,E,Z,码)",
    fmt_penzd: "PENZD (点,E,N,Z,码)",
    fmt_latlon: "WGS84 (点,Lat,Lon,Z,码)",
    label_unit: "单位",
    unit_m: "米 (Meter)",
    unit_usft: "美制英尺 (US ft)",
    unit_ft: "国际英尺 (Intl ft)",
    label_utm_zone: "UTM 分带 (1-60)",
    label_hemi: "南北半球",
    hemi_n: "北半球 (N)",
    hemi_s: "南半球 (S)",
    swap_en: "E / N 坐标互换 (修正XY颠倒)",
    offset_e: "加东偏移 +ΔE (m)",
    offset_n: "加北偏移 +ΔN (m)",
    btn_reproject: "重新计算坐标并刷新",
    calib_title: "🛰️ 两点卫星校准 (Helmert 2D)",
    btn_reset: "重置",
    calib_note: "针对 5 位数局部坐标/带旋转的地方坐标：切到 ESRI 卫星图后，选 2 个距离最远的点在卫星图上点选实际位置即可。",
    btn_pick_a: "地图拾取 A",
    btn_pick_b: "地图拾取 B",
    calib_a_none: "A 目标位置：未拾取",
    calib_b_none: "B 目标位置：未拾取",
    calib_info_a: "A 目标位置：{lat}, {lon}",
    calib_info_b: "B 目标位置：{lat}, {lon}",
    btn_solve_helmert: "解算四参数并贴合卫星图",
    calib_pt_ph: "输入点名自动补全…",
    calib_no_match: "无匹配点",
    calib_more_matches: "还有 {n} 个匹配，继续输入缩小范围",
    confirm_update_coords: "已按四参数贴合卫星图。可平移/缩放检查点位与卫星影像是否对齐；确认后 E/N 写回为 UTM 米制，并保留 WGS84 经纬度。",
    btn_writeback_yes: "写回坐标 (UTM 米制)",
    btn_writeback_no: "保留原坐标",
    calib_tune_note: "点击拾取后，可在下方直接录入经纬度，或输入 ΔE / ΔN（米）微调 A、B 目标位置。",
    calib_lat_ph: "纬度 (十进制度)",
    calib_lon_ph: "经度 (十进制度)",
    calib_de_ph: "ΔE 东偏移(米)",
    calib_dn_ph: "ΔN 北偏移(米)",
    btn_apply_calib_ll: "应用经纬度",
    btn_apply_offset: "偏移调整",
    alert_calib_latlon_invalid: "经纬度无效：纬度需在 -90~90、经度需在 -180~180，且为十进制度（可在纬度框粘贴“纬度, 经度”）。",
    alert_calib_offset_need_target: "请先在地图拾取或录入该控制点的经纬度，再按偏移量调整。",
    helmert_none: "当前状态：未校准",
    helmert_solved: "已校准 · 旋转 {rot}° · 比例 {scale}",
    crs_local_badge: "Local CAD Grid (局部平面)",
    crs_geo_badge: "WGS84 (地理投影)",
    crs_geo_calib_badge: "WGS84 (已两点卫星校准)",
    lines_title: "拓扑连线管理 (From → To)",
    btn_new_line: "+ 新建线",
    btn_draw_on: "✏️ 开启连续连线",
    btn_draw_off: "⏹ 结束当前连线",
    btn_undo: "↩ 撤销上一段",
    points_title: "点位列表 (分页极速模式)",
    search_ph: "搜索点名 / 编码...",
    th_name: "点名",
    th_desc: "编码",
    th_e: "E (东/Y)",
    th_n: "N (北/X)",
    th_op: "操作",
    btn_prev: "◀ 上页",
    btn_next: "下页 ▶",
    btn_delete_short: "删",
    lines_empty: "暂无线路。点击“开启连续连线”后在地图上点选点位即可连接。",
    line_meta: "段数: {segs} · 2D长: {d2} m · 3D长: {d3} m",
    page_info: "共 {n} 点 · 第 {page}/{pages} 页",
    export_options_title: "导出精度与格式选项",
    keep_raw: "DXF / 起止点 CSV / 局部WKT 保留原始采集坐标（Excel、点位表固定输出 UTM 米制投影）",
    export_gis_title: "GIS 拓扑表格与存档",
    btn_export_excel: "📊 Excel 双表 (.xlsx)",
    btn_export_fromto: "🔗 起止点拓扑 CSV",
    btn_export_geojson: "🌐 GeoJSON (存档)",
    export_cad_title: "CAD / Google Earth / CSV",
    btn_export_dxf: "📐 AutoCAD R12 (.dxf)",
    btn_export_points_csv: "📄 点位表 CSV",
    btn_export_kml: "🌍 Google Earth (.kml)",
    toolbar_basemap: "底图:",
    map_local: "📐 Local CAD 网格",
    map_esri: "🛰️ ESRI 卫星图",
    map_osm: "🗺️ 街道图",
    btn_fit: "🔍 全图",
    toolbar_label: "点名:",
    label_auto: "智能防重叠",
    label_all: "视口全显",
    label_minimal: "仅选中/端点",
    label_off: "隐藏",
    toolbar_snap: "磁吸:",
    snap_off: "关闭",
    sel_selected: "已选点:",
    sel_name_ph: "点名",
    sel_desc_ph: "编码",
    btn_save: "保存",
    btn_line_from: "从该点连线",
    btn_delete: "删除",
    btn_cancel: "取消",
    calib_banner: "🎯 请在卫星图上点击对应控制点位置...",
    hud_unprojected: "未投影 (Local Grid)",
    hud_snapped: "已吸附 · {px}px",
    hud_z: "Z (高程)",
    hud_preview_line: "📏 连线预览: {from} → {to}<br/>平距 {d2} m · 斜距 {d3} m",
    hud_preview_start: "✏️ 点击即可作为起点开始连线",
    alert_need_satellite: "请先将底图切换为 ESRI 卫星图或街道图后再拾取地理坐标！",
    alert_need_two_points: "至少需要 2 个测点才能进行两点校准！",
    alert_pick_two_controls: "请选择两个不同的控制点 A 和 B！",
    alert_pick_targets: "请先在卫星图上分别拾取 A 和 B 的目标位置！",
    alert_coincident: "两个局部控制点重合，无法解算！",
    alert_sheetjs_read: "SheetJS 库未加载，请检查网络或本地 libs",
    alert_sheetjs_xlsx: "SheetJS 未加载，无法导出 .xlsx",
    alert_no_lines: "暂无连线数据可导出！",
    alert_no_geo_kml: "当前点位处于未校准的 Local Grid，请先校准或设置投影带后再导出 KML！",
    app_credit: "© 2026 FieldPlotter v2.8 · lygntx",
    app_custom: "有偿定制服务：lygntx77@qq.com",
  },
  'zh-TW': {
    app_title: "FieldPlotter v2.8 — 高效能 RTK 測繪繪圖 & GIS 拓撲工具",
    stats_badge: "{points} 點 · {lines} 線",
    draw_toggle_off: "✏️ 連線模式：關",
    draw_toggle_on: "✏️ 連線模式：開",
    tab_import: "1. 匯入與座標",
    tab_work: "2. 點線作業",
    tab_export: "3. 匯出拓撲/CAD",
    quick_samples: "測試資料快速載入",
    import_data: "匯入外業資料 / 存檔還原",
    sample_wgs84_20: "20點 WGS84 示範資料",
    sample_austin30: "30點UTM(Austin)",
    sample_bench3000: "⚡ 3000點壓測",
    dropzone: "點擊選擇或拖曳檔案 (.dat, .csv, .txt, .xlsx, .geojson)",
    raw_input_label: "或直接貼上座標文字：",
    raw_input_ph: "支援：南方DAT (點名,編碼,Y東,X北,高程)、PNEZD、PENZD、WGS84經緯度...",
    append_mode: "連續作業 (附加到現有工程)",
    btn_parse_load: "解析並載入到地圖",
    btn_clear: "清除",
    crs_params_title: "座標系與投影參數",
    label_format: "資料格式",
    fmt_auto: "自動辨識 (Auto)",
    fmt_south_dat: "南方 DAT (點,碼,E,N,Z)",
    fmt_pnezd: "PNEZD (點,N,E,Z,碼)",
    fmt_penzd: "PENZD (點,E,N,Z,碼)",
    fmt_latlon: "WGS84 (點,Lat,Lon,Z,碼)",
    label_unit: "單位",
    unit_m: "公尺 (Meter)",
    unit_usft: "美制英尺 (US ft)",
    unit_ft: "國際英尺 (Intl ft)",
    label_utm_zone: "UTM 分帶 (1-60)",
    label_hemi: "南北半球",
    hemi_n: "北半球 (N)",
    hemi_s: "南半球 (S)",
    swap_en: "E / N 座標互換 (修正XY顛倒)",
    offset_e: "加東偏移 +ΔE (m)",
    offset_n: "加北偏移 +ΔN (m)",
    btn_reproject: "重新計算座標並更新",
    calib_title: "🛰️ 兩點衛星校正 (Helmert 2D)",
    btn_reset: "重設",
    calib_note: "針對 5 位數局部座標／帶旋轉的地方座標：切到 ESRI 衛星圖後，選 2 個距離最遠的點在衛星圖上點選實際位置即可。",
    btn_pick_a: "地圖拾取 A",
    btn_pick_b: "地圖拾取 B",
    calib_a_none: "A 目標位置：未拾取",
    calib_b_none: "B 目標位置：未拾取",
    calib_info_a: "A 目標位置：{lat}, {lon}",
    calib_info_b: "B 目標位置：{lat}, {lon}",
    btn_solve_helmert: "解算四參數並貼合衛星圖",
    calib_pt_ph: "輸入點名自動補全…",
    calib_no_match: "無符合的點",
    calib_more_matches: "還有 {n} 個符合，繼續輸入縮小範圍",
    confirm_update_coords: "已依四參數貼合衛星圖。可平移/縮放檢查點位與衛星影像是否對齊；確認後 E/N 寫回為 UTM 米制，並保留 WGS84 經緯度。",
    btn_writeback_yes: "寫回座標 (UTM 米制)",
    btn_writeback_no: "保留原座標",
    calib_tune_note: "點擊拾取後，可在下方直接錄入經緯度，或輸入 ΔE / ΔN（米）微調 A、B 目標位置。",
    calib_lat_ph: "緯度 (十進制度)",
    calib_lon_ph: "經度 (十進制度)",
    calib_de_ph: "ΔE 東偏移(米)",
    calib_dn_ph: "ΔN 北偏移(米)",
    btn_apply_calib_ll: "套用經緯度",
    btn_apply_offset: "偏移調整",
    alert_calib_latlon_invalid: "經緯度無效：緯度需在 -90~90、經度需在 -180~180，且為十進制度（可在緯度框貼上「緯度, 經度」）。",
    alert_calib_offset_need_target: "請先在地圖拾取或錄入該控制點的經緯度，再按偏移量調整。",
    helmert_none: "目前狀態：未校正",
    helmert_solved: "已校正 · 旋轉 {rot}° · 比例 {scale}",
    crs_local_badge: "Local CAD Grid (局部平面)",
    crs_geo_badge: "WGS84 (地理投影)",
    crs_geo_calib_badge: "WGS84 (已兩點衛星校正)",
    lines_title: "拓撲連線管理 (From → To)",
    btn_new_line: "+ 新增線",
    btn_draw_on: "✏️ 開啟連續連線",
    btn_draw_off: "⏹ 結束目前連線",
    btn_undo: "↩ 復原上一段",
    points_title: "點位列表 (分頁極速模式)",
    search_ph: "搜尋點名 / 編碼...",
    th_name: "點名",
    th_desc: "編碼",
    th_e: "E (東/Y)",
    th_n: "N (北/X)",
    th_op: "操作",
    btn_prev: "◀ 上頁",
    btn_next: "下頁 ▶",
    btn_delete_short: "刪",
    lines_empty: "尚無連線。點擊「開啟連續連線」後在地圖上點選點位即可連接。",
    line_meta: "段數: {segs} · 2D長: {d2} m · 3D長: {d3} m",
    page_info: "共 {n} 點 · 第 {page}/{pages} 頁",
    export_options_title: "匯出精度與格式選項",
    keep_raw: "DXF / 起止點 CSV / 局部WKT 保留原始採集座標（Excel、點位表固定輸出 UTM 米制投影）",
    export_gis_title: "GIS 拓撲表格與存檔",
    btn_export_excel: "📊 Excel 雙表 (.xlsx)",
    btn_export_fromto: "🔗 起訖點拓撲 CSV",
    btn_export_geojson: "🌐 GeoJSON (存檔)",
    export_cad_title: "CAD / Google Earth / CSV",
    btn_export_dxf: "📐 AutoCAD R12 (.dxf)",
    btn_export_points_csv: "📄 點位表 CSV",
    btn_export_kml: "🌍 Google Earth (.kml)",
    toolbar_basemap: "底圖:",
    map_local: "📐 Local CAD 網格",
    map_esri: "🛰️ ESRI 衛星圖",
    map_osm: "🗺️ 街道圖",
    btn_fit: "🔍 全圖",
    toolbar_label: "點名:",
    label_auto: "智慧防重疊",
    label_all: "視口全顯",
    label_minimal: "僅選取/端點",
    label_off: "隱藏",
    toolbar_snap: "磁吸:",
    snap_off: "關閉",
    sel_selected: "已選點:",
    sel_name_ph: "點名",
    sel_desc_ph: "編碼",
    btn_save: "儲存",
    btn_line_from: "從該點連線",
    btn_delete: "刪除",
    btn_cancel: "取消",
    calib_banner: "🎯 請在衛星圖上點擊對應控制點位置...",
    hud_unprojected: "未投影 (Local Grid)",
    hud_snapped: "已吸附 · {px}px",
    hud_z: "Z (高程)",
    hud_preview_line: "📏 連線預覽: {from} → {to}<br/>平距 {d2} m · 斜距 {d3} m",
    hud_preview_start: "✏️ 點擊即可作為起點開始連線",
    alert_need_satellite: "請先將底圖切換為 ESRI 衛星圖或街道圖後再拾取地理座標！",
    alert_need_two_points: "至少需要 2 個測點才能進行兩點校正！",
    alert_pick_two_controls: "請選擇兩個不同的控制點 A 和 B！",
    alert_pick_targets: "請先在衛星圖上分別拾取 A 和 B 的目標位置！",
    alert_coincident: "兩個局部控制點重合，無法解算！",
    alert_sheetjs_read: "SheetJS 庫未載入，請檢查網路或本地 libs",
    alert_sheetjs_xlsx: "SheetJS 未載入，無法匯出 .xlsx",
    alert_no_lines: "尚無連線資料可匯出！",
    alert_no_geo_kml: "目前點位處於未校正的 Local Grid，請先校正或設定投影帶後再匯出 KML！",
    app_credit: "© 2026 FieldPlotter v2.8 · lygntx",
    app_custom: "有償定製服務：lygntx77@qq.com",
  },
  en: {
    app_title: "FieldPlotter v2.8 — RTK Survey Plotter & GIS Export",
    stats_badge: "{points} pts · {lines} lines",
    draw_toggle_off: "✏️ Line mode: OFF",
    draw_toggle_on: "✏️ Line mode: ON",
    tab_import: "1. Import & CRS",
    tab_work: "2. Points & Lines",
    tab_export: "3. Export Topology/CAD",
    quick_samples: "Quick Sample Datasets",
    import_data: "Import Survey / Project Files",
    sample_wgs84_20: "20-pt WGS84 Demo",
    sample_austin30: "30-pt UTM (Austin)",
    sample_bench3000: "⚡ 3000-pt Stress Test",
    dropzone: "Click or drop a file (.dat, .csv, .txt, .xlsx, .geojson)",
    raw_input_label: "Or paste coordinate text:",
    raw_input_ph: "Supports: South DAT (name,code,E,N,Z), PNEZD, PENZD, WGS84 lat/lon...",
    append_mode: "Continuous mode (append to project)",
    btn_parse_load: "Parse & Load to Map",
    btn_clear: "Clear",
    crs_params_title: "CRS & Projection Parameters",
    label_format: "Data format",
    fmt_auto: "Auto-detect",
    fmt_south_dat: "South DAT (name,code,E,N,Z)",
    fmt_pnezd: "PNEZD (name,N,E,Z,code)",
    fmt_penzd: "PENZD (name,E,N,Z,code)",
    fmt_latlon: "WGS84 (name,lat,lon,Z,code)",
    label_unit: "Unit",
    unit_m: "Meters (m)",
    unit_usft: "US survey feet (US ft)",
    unit_ft: "International feet (Intl ft)",
    label_utm_zone: "UTM zone (1-60)",
    label_hemi: "Hemisphere",
    hemi_n: "Northern (N)",
    hemi_s: "Southern (S)",
    swap_en: "Swap E / N (fix swapped X/Y)",
    offset_e: "East offset +ΔE (m)",
    offset_n: "North offset +ΔN (m)",
    btn_reproject: "Recompute & Refresh",
    calib_title: "🛰️ 2-Point Satellite Calibration (Helmert 2D)",
    btn_reset: "Reset",
    calib_note: "For 5-digit local or rotated coordinates: switch to the ESRI satellite basemap, pick the 2 farthest points, then click their actual positions on the map.",
    btn_pick_a: "Pick A on Map",
    btn_pick_b: "Pick B on Map",
    calib_a_none: "A target: not picked",
    calib_b_none: "B target: not picked",
    calib_info_a: "A target: {lat}, {lon}",
    calib_info_b: "B target: {lat}, {lon}",
    btn_solve_helmert: "Solve 4 Parameters & Snap to Satellite",
    calib_pt_ph: "Type a point name to autocomplete…",
    calib_no_match: "No matching points",
    calib_more_matches: "{n} more matches — keep typing to narrow down",
    confirm_update_coords: "Fitted to the satellite map with the 4-parameter transform. Pan/zoom to check the alignment; on confirm, E/N are written back as UTM metres and the WGS84 latitude/longitude is kept.",
    btn_writeback_yes: "Write back coords (UTM m)",
    btn_writeback_no: "Keep original coords",
    calib_tune_note: "After picking on the map, type latitude/longitude directly, or enter ΔE / ΔN (metres) to fine-tune target A/B.",
    calib_lat_ph: "Latitude (decimal degrees)",
    calib_lon_ph: "Longitude (decimal degrees)",
    calib_de_ph: "ΔE east offset (m)",
    calib_dn_ph: "ΔN north offset (m)",
    btn_apply_calib_ll: "Apply lat/lon",
    btn_apply_offset: "Apply offset",
    alert_calib_latlon_invalid: "Invalid coordinates: latitude must be -90..90 and longitude -180..180 in decimal degrees (you can paste “lat, lon” into the latitude field).",
    alert_calib_offset_need_target: "Pick the target on the map or enter its latitude/longitude first, then apply the offset.",
    helmert_none: "Status: not calibrated",
    helmert_solved: "Calibrated · rotation {rot}° · scale {scale}",
    crs_local_badge: "Local CAD Grid (local plane)",
    crs_geo_badge: "WGS84 (geographic)",
    crs_geo_calib_badge: "WGS84 (2-point calibrated)",
    lines_title: "Topology Lines (From → To)",
    btn_new_line: "+ New Line",
    btn_draw_on: "✏️ Start Continuous Line",
    btn_draw_off: "⏹ End Current Line",
    btn_undo: "↩ Undo Last Segment",
    points_title: "Points (paged fast mode)",
    search_ph: "Search name / code...",
    th_name: "Name",
    th_desc: "Code",
    th_e: "E (East/Y)",
    th_n: "N (North/X)",
    th_op: "Actions",
    btn_prev: "◀ Prev",
    btn_next: "Next ▶",
    btn_delete_short: "Del",
    lines_empty: "No lines yet. Click \"Start Continuous Line\" and pick points on the map to connect them.",
    line_meta: "Segments: {segs} · 2D: {d2} m · 3D: {d3} m",
    page_info: "{n} points · page {page}/{pages}",
    export_options_title: "Export Precision & Format Options",
    keep_raw: "Keep raw survey coordinates in DXF / From-To CSV / local WKT (Excel and points table always export UTM metric projection)",
    export_gis_title: "GIS Topology Tables & Archive",
    btn_export_excel: "📊 Excel Workbook (.xlsx)",
    btn_export_fromto: "🔗 From-To Topology CSV",
    btn_export_geojson: "🌐 GeoJSON (archive)",
    export_cad_title: "CAD / Google Earth / CSV",
    btn_export_dxf: "📐 AutoCAD R12 (.dxf)",
    btn_export_points_csv: "📄 Points CSV",
    btn_export_kml: "🌍 Google Earth (.kml)",
    toolbar_basemap: "Basemap:",
    map_local: "📐 Local CAD Grid",
    map_esri: "🛰️ ESRI Satellite",
    map_osm: "🗺️ Street Map",
    btn_fit: "🔍 Fit All",
    toolbar_label: "Labels:",
    label_auto: "Smart anti-overlap",
    label_all: "All in viewport",
    label_minimal: "Selected/endpoints only",
    label_off: "Hidden",
    toolbar_snap: "Snap:",
    snap_off: "Off",
    sel_selected: "Selected:",
    sel_name_ph: "Name",
    sel_desc_ph: "Code",
    btn_save: "Save",
    btn_line_from: "Draw Line From Here",
    btn_delete: "Delete",
    btn_cancel: "Cancel",
    calib_banner: "🎯 Click the corresponding control point position on the satellite map...",
    hud_unprojected: "Not projected (Local Grid)",
    hud_snapped: "Snapped · {px}px",
    hud_z: "Z (elevation)",
    hud_preview_line: "📏 Preview: {from} → {to}<br/>2D {d2} m · 3D {d3} m",
    hud_preview_start: "✏️ Click to use as the line start point",
    alert_need_satellite: "Switch the basemap to ESRI Satellite or Street Map before picking geographic coordinates!",
    alert_need_two_points: "At least 2 points are required for 2-point calibration!",
    alert_pick_two_controls: "Select two different control points A and B!",
    alert_pick_targets: "Pick the target positions for A and B on the satellite map first!",
    alert_coincident: "The two local control points coincide; cannot solve!",
    alert_sheetjs_read: "SheetJS not loaded; check the network or local libs",
    alert_sheetjs_xlsx: "SheetJS not loaded; cannot export .xlsx",
    alert_no_lines: "No line data to export!",
    alert_no_geo_kml: "Points are in an uncalibrated Local Grid; calibrate or set the UTM zone before exporting KML!",
    app_credit: "© 2026 FieldPlotter v2.8 · lygntx",
    app_custom: "Paid customization: lygntx77@qq.com",
  },
  de: {
    app_title: "FieldPlotter v2.8 — Hochleistungs-RTK-Vermessungsplotter & GIS-Topologie-Tool",
    stats_badge: "{points} Pkt. · {lines} Linien",
    draw_toggle_off: "✏️ Linienmodus: Aus",
    draw_toggle_on: "✏️ Linienmodus: Ein",
    tab_import: "1. Import & Koordinaten",
    tab_work: "2. Punkte & Linien",
    tab_export: "3. Export Topologie/CAD",
    quick_samples: "Beispieldaten laden",
    import_data: "Messdaten / Projekt importieren",
    sample_wgs84_20: "20-Pkt.-WGS84-Demo",
    sample_austin30: "30-Pkt.-UTM (Austin)",
    sample_bench3000: "⚡ 3000-Pkt.-Stresstest",
    dropzone: "Datei auswählen oder ablegen (.dat, .csv, .txt, .xlsx, .geojson)",
    raw_input_label: "Oder Koordinatentext einfügen:",
    raw_input_ph: "Unterstützt: South-DAT (Name,Code,E,N,Z), PNEZD, PENZD, WGS84 Lat/Lon...",
    append_mode: "Fortlaufender Modus (an Projekt anhängen)",
    btn_parse_load: "Parsen & auf Karte laden",
    btn_clear: "Leeren",
    crs_params_title: "Koordinatensystem & Projektion",
    label_format: "Datenformat",
    fmt_auto: "Automatisch (Auto)",
    fmt_south_dat: "South-DAT (Name,Code,E,N,Z)",
    fmt_pnezd: "PNEZD (Name,N,E,Z,Code)",
    fmt_penzd: "PENZD (Name,E,N,Z,Code)",
    fmt_latlon: "WGS84 (Name,Lat,Lon,Z,Code)",
    label_unit: "Einheit",
    unit_m: "Meter (m)",
    unit_usft: "US-Vermessungsfuß (US ft)",
    unit_ft: "Internationaler Fuß (Intl ft)",
    label_utm_zone: "UTM-Zone (1-60)",
    label_hemi: "Hemisphäre",
    hemi_n: "Nord (N)",
    hemi_s: "Süd (S)",
    swap_en: "E / N tauschen (X/Y vertauscht)",
    offset_e: "Ost-Versatz +ΔE (m)",
    offset_n: "Nord-Versatz +ΔN (m)",
    btn_reproject: "Neu berechnen & aktualisieren",
    calib_title: "🛰️ 2-Punkt-Satellitenkalibrierung (Helmert 2D)",
    btn_reset: "Zurücksetzen",
    calib_note: "Für 5-stellige lokale oder gedrehte Koordinaten: zur ESRI-Satellitenkarte wechseln, die 2 am weitesten entfernten Punkte wählen und ihre tatsächliche Position auf der Karte anklicken.",
    btn_pick_a: "A auf Karte wählen",
    btn_pick_b: "B auf Karte wählen",
    calib_a_none: "Ziel A: nicht gewählt",
    calib_b_none: "Ziel B: nicht gewählt",
    calib_info_a: "Ziel A: {lat}, {lon}",
    calib_info_b: "Ziel B: {lat}, {lon}",
    btn_solve_helmert: "4 Parameter lösen & an Satellit anpassen",
    calib_pt_ph: "Punktnamen eingeben (Autovervollständigung)…",
    calib_no_match: "Keine Treffer",
    calib_more_matches: "{n} weitere Treffer – weiter tippen zum Eingrenzen",
    confirm_update_coords: "Mit der 4-Parameter-Transformation an die Satellitenkarte angepasst. Zoom/Verschieben zum Prüfen der Übereinstimmung; nach Bestätigung werden E/N als UTM-Meter geschrieben, WGS84 Breite/Länge bleibt erhalten.",
    btn_writeback_yes: "Koordinaten schreiben (UTM m)",
    btn_writeback_no: "Original behalten",
    calib_tune_note: "Nach dem Klicken können Sie Breite/Länge direkt eingeben oder ΔE / ΔN (Meter) eingeben, um Ziel A/B fein zu verschieben.",
    calib_lat_ph: "Breite (Dezimalgrad)",
    calib_lon_ph: "Länge (Dezimalgrad)",
    calib_de_ph: "ΔE Ost-Offset (m)",
    calib_dn_ph: "ΔN Nord-Offset (m)",
    btn_apply_calib_ll: "Koordinaten übernehmen",
    btn_apply_offset: "Offset anwenden",
    alert_calib_latlon_invalid: "Ungültige Koordinaten: Breite -90..90, Länge -180..180 in Dezimalgrad („Breite, Länge“ kann in das Breitenfeld eingefügt werden).",
    alert_calib_offset_need_target: "Bitte Ziel auf der Karte wählen oder Breite/Länge eingeben, dann Offset anwenden.",
    helmert_none: "Status: nicht kalibriert",
    helmert_solved: "Kalibriert · Drehung {rot}° · Maßstab {scale}",
    crs_local_badge: "Local CAD Grid (lokale Ebene)",
    crs_geo_badge: "WGS84 (geografisch)",
    crs_geo_calib_badge: "WGS84 (2-Punkt-kalibriert)",
    lines_title: "Topologie-Linien (From → To)",
    btn_new_line: "+ Neue Linie",
    btn_draw_on: "✏️ Durchgehende Linie starten",
    btn_draw_off: "⏹ Aktuelle Linie beenden",
    btn_undo: "↩ Letztes Segment rückgängig",
    points_title: "Punktliste (seitenweise, schnell)",
    search_ph: "Name / Code suchen...",
    th_name: "Name",
    th_desc: "Code",
    th_e: "E (Ost/Y)",
    th_n: "N (Nord/X)",
    th_op: "Aktion",
    btn_prev: "◀ Zurück",
    btn_next: "Weiter ▶",
    btn_delete_short: "Löschen",
    lines_empty: "Noch keine Linien. Auf \"Durchgehende Linie starten\" klicken und Punkte auf der Karte anklicken.",
    line_meta: "Segmente: {segs} · 2D: {d2} m · 3D: {d3} m",
    page_info: "{n} Punkte · Seite {page}/{pages}",
    export_options_title: "Exportgenauigkeit & Formatoptionen",
    keep_raw: "Roh-Koordinaten in DXF / Von-Bis-CSV / lokalem WKT beibehalten (Excel und Punktetabelle exportieren immer UTM-Meterprojektion)",
    export_gis_title: "GIS-Topologietabellen & Archiv",
    btn_export_excel: "📊 Excel-Arbeitsmappe (.xlsx)",
    btn_export_fromto: "🔗 From-To-Topologie-CSV",
    btn_export_geojson: "🌐 GeoJSON (Archiv)",
    export_cad_title: "CAD / Google Earth / CSV",
    btn_export_dxf: "📐 AutoCAD R12 (.dxf)",
    btn_export_points_csv: "📄 Punktetabelle CSV",
    btn_export_kml: "🌍 Google Earth (.kml)",
    toolbar_basemap: "Basiskarte:",
    map_local: "📐 Local-CAD-Raster",
    map_esri: "🛰️ ESRI-Satellit",
    map_osm: "🗺️ Straßenkarte",
    btn_fit: "🔍 Alles anzeigen",
    toolbar_label: "Namen:",
    label_auto: "Intelligente Überlappungsvermeidung",
    label_all: "Alle im Sichtbereich",
    label_minimal: "Nur Auswahl/Endpunkte",
    label_off: "Ausgeblendet",
    toolbar_snap: "Fang:",
    snap_off: "Aus",
    sel_selected: "Ausgewählt:",
    sel_name_ph: "Name",
    sel_desc_ph: "Code",
    btn_save: "Speichern",
    btn_line_from: "Linie von hier ziehen",
    btn_delete: "Löschen",
    btn_cancel: "Abbrechen",
    calib_banner: "🎯 Bitte die entsprechende Passpunktposition auf der Satellitenkarte anklicken...",
    hud_unprojected: "Nicht projiziert (Local Grid)",
    hud_snapped: "Gefangen · {px}px",
    hud_z: "Z (Höhe)",
    hud_preview_line: "📏 Vorschau: {from} → {to}<br/>2D {d2} m · 3D {d3} m",
    hud_preview_start: "✏️ Klicken, um hier eine Linie zu starten",
    alert_need_satellite: "Bitte zuerst die Basiskarte auf ESRI-Satellit oder Straßenkarte umstellen, bevor geografische Koordinaten gewählt werden!",
    alert_need_two_points: "Für die 2-Punkt-Kalibrierung sind mindestens 2 Punkte erforderlich!",
    alert_pick_two_controls: "Bitte zwei verschiedene Passpunkte A und B wählen!",
    alert_pick_targets: "Bitte zuerst die Zielpositionen für A und B auf der Satellitenkarte wählen!",
    alert_coincident: "Die beiden lokalen Passpunkte fallen zusammen; keine Lösung möglich!",
    alert_sheetjs_read: "SheetJS nicht geladen; Netzwerk oder lokale Bibliotheken prüfen",
    alert_sheetjs_xlsx: "SheetJS nicht geladen; .xlsx-Export nicht möglich",
    alert_no_lines: "Keine Liniendaten zum Export!",
    alert_no_geo_kml: "Punkte liegen in einem unkalibrierten Local Grid; vor dem KML-Export kalibrieren oder UTM-Zone setzen!",
    app_credit: "© 2026 FieldPlotter v2.8 · lygntx",
    app_custom: "Individuelle Anpassung (kostenpflichtig): lygntx77@qq.com",
  },
  fr: {
    app_title: "FieldPlotter v2.8 — Traceur RTK haute performance & outil de topologie SIG",
    stats_badge: "{points} pts · {lines} lignes",
    draw_toggle_off: "✏️ Mode ligne : OFF",
    draw_toggle_on: "✏️ Mode ligne : ON",
    tab_import: "1. Import & coordonnées",
    tab_work: "2. Points & lignes",
    tab_export: "3. Export topologie/CAO",
    quick_samples: "Jeux de données test",
    import_data: "Importer levés / projets",
    sample_wgs84_20: "Démo WGS84 20 pts",
    sample_austin30: "UTM 30 pts (Austin)",
    sample_bench3000: "⚡ Test de charge 3000 pts",
    dropzone: "Cliquez ou déposez un fichier (.dat, .csv, .txt, .xlsx, .geojson)",
    raw_input_label: "Ou collez le texte des coordonnées :",
    raw_input_ph: "Formats : DAT South (nom,code,E,N,Z), PNEZD, PENZD, lat/lon WGS84...",
    append_mode: "Mode continu (ajouter au projet)",
    btn_parse_load: "Analyser et charger sur la carte",
    btn_clear: "Vider",
    crs_params_title: "Système de coordonnées & projection",
    label_format: "Format des données",
    fmt_auto: "Détection auto (Auto)",
    fmt_south_dat: "DAT South (nom,code,E,N,Z)",
    fmt_pnezd: "PNEZD (nom,N,E,Z,code)",
    fmt_penzd: "PENZD (nom,E,N,Z,code)",
    fmt_latlon: "WGS84 (nom,lat,lon,Z,code)",
    label_unit: "Unité",
    unit_m: "Mètres (m)",
    unit_usft: "Pieds US (US ft)",
    unit_ft: "Pieds internationaux (Intl ft)",
    label_utm_zone: "Fuseau UTM (1-60)",
    label_hemi: "Hémisphère",
    hemi_n: "Nord (N)",
    hemi_s: "Sud (S)",
    swap_en: "Inverser E / N (corriger X/Y)",
    offset_e: "Décalage Est +ΔE (m)",
    offset_n: "Décalage Nord +ΔN (m)",
    btn_reproject: "Recalculer et actualiser",
    calib_title: "🛰️ Calage satellite 2 points (Helmert 2D)",
    btn_reset: "Réinitialiser",
    calib_note: "Pour des coordonnées locales à 5 chiffres ou tournées : passez au fond satellite ESRI, choisissez les 2 points les plus éloignés, puis cliquez leur position réelle sur la carte.",
    btn_pick_a: "Choisir A sur la carte",
    btn_pick_b: "Choisir B sur la carte",
    calib_a_none: "Cible A : non choisie",
    calib_b_none: "Cible B : non choisie",
    calib_info_a: "Cible A : {lat}, {lon}",
    calib_info_b: "Cible B : {lat}, {lon}",
    btn_solve_helmert: "Calculer les 4 paramètres et caler sur le satellite",
    calib_pt_ph: "Saisir un nom de point (autocomplétion)…",
    calib_no_match: "Aucun point correspondant",
    calib_more_matches: "{n} autres résultats — continuez à saisir pour affiner",
    confirm_update_coords: "Calé sur l’image satellite par transformation à 4 paramètres. Zoomez/déplacez pour vérifier l’alignement ; après confirmation, E/N sont écrits en mètres UTM et la latitude/longitude WGS84 est conservée.",
    btn_writeback_yes: "Écrire les coordonnées (m UTM)",
    btn_writeback_no: "Conserver l’original",
    calib_tune_note: "Après le clic sur la carte, saisissez directement latitude/longitude ou ΔE / ΔN (mètres) pour ajuster finement la cible A/B.",
    calib_lat_ph: "Latitude (degrés décimaux)",
    calib_lon_ph: "Longitude (degrés décimaux)",
    calib_de_ph: "ΔE décalage est (m)",
    calib_dn_ph: "ΔN décalage nord (m)",
    btn_apply_calib_ll: "Appliquer lat/lon",
    btn_apply_offset: "Appliquer le décalage",
    alert_calib_latlon_invalid: "Coordonnées invalides : latitude -90..90, longitude -180..180 en degrés décimaux (vous pouvez coller « lat, lon » dans le champ latitude).",
    alert_calib_offset_need_target: "Choisissez la cible sur la carte ou saisissez sa latitude/longitude avant d’appliquer le décalage.",
    helmert_none: "Statut : non calibré",
    helmert_solved: "Calé · rotation {rot}° · échelle {scale}",
    crs_local_badge: "Local CAD Grid (plan local)",
    crs_geo_badge: "WGS84 (géographique)",
    crs_geo_calib_badge: "WGS84 (calé 2 points)",
    lines_title: "Lignes topologiques (From → To)",
    btn_new_line: "+ Nouvelle ligne",
    btn_draw_on: "✏️ Démarrer la ligne continue",
    btn_draw_off: "⏹ Terminer la ligne en cours",
    btn_undo: "↩ Annuler le dernier segment",
    points_title: "Points (mode paginé rapide)",
    search_ph: "Rechercher nom / code...",
    th_name: "Nom",
    th_desc: "Code",
    th_e: "E (Est/Y)",
    th_n: "N (Nord/X)",
    th_op: "Action",
    btn_prev: "◀ Préc.",
    btn_next: "Suiv. ▶",
    btn_delete_short: "Suppr.",
    lines_empty: "Aucune ligne. Cliquez sur « Démarrer la ligne continue » et sélectionnez des points sur la carte.",
    line_meta: "Segments : {segs} · 2D : {d2} m · 3D : {d3} m",
    page_info: "{n} points · page {page}/{pages}",
    export_options_title: "Options de précision et de format",
    keep_raw: "Conserver les coordonnées brutes dans DXF / CSV From-To / WKT local (Excel et le tableau des points exportent toujours la projection métrique UTM)",
    export_gis_title: "Tables topologiques SIG & archive",
    btn_export_excel: "📊 Classeur Excel (.xlsx)",
    btn_export_fromto: "🔗 CSV topologie From-To",
    btn_export_geojson: "🌐 GeoJSON (archive)",
    export_cad_title: "CAO / Google Earth / CSV",
    btn_export_dxf: "📐 AutoCAD R12 (.dxf)",
    btn_export_points_csv: "📄 CSV des points",
    btn_export_kml: "🌍 Google Earth (.kml)",
    toolbar_basemap: "Fond :",
    map_local: "📐 Grille CAO locale",
    map_esri: "🛰️ Satellite ESRI",
    map_osm: "🗺️ Plan des rues",
    btn_fit: "🔍 Tout voir",
    toolbar_label: "Étiquettes :",
    label_auto: "Anti-chevauchement intelligent",
    label_all: "Tout afficher",
    label_minimal: "Sélection/extrémités uniquement",
    label_off: "Masquer",
    toolbar_snap: "Aimant :",
    snap_off: "Désactivé",
    sel_selected: "Sélection :",
    sel_name_ph: "Nom",
    sel_desc_ph: "Code",
    btn_save: "Enregistrer",
    btn_line_from: "Tracer une ligne depuis ce point",
    btn_delete: "Supprimer",
    btn_cancel: "Annuler",
    calib_banner: "🎯 Cliquez la position du point de contrôle correspondant sur la carte satellite...",
    hud_unprojected: "Non projeté (Local Grid)",
    hud_snapped: "Aimanté · {px}px",
    hud_z: "Z (altitude)",
    hud_preview_line: "📏 Aperçu : {from} → {to}<br/>2D {d2} m · 3D {d3} m",
    hud_preview_start: "✏️ Cliquez pour commencer une ligne ici",
    alert_need_satellite: "Passez d'abord le fond sur Satellite ESRI ou Plan des rues avant de choisir des coordonnées géographiques !",
    alert_need_two_points: "Il faut au moins 2 points pour le calage 2 points !",
    alert_pick_two_controls: "Sélectionnez deux points de contrôle différents A et B !",
    alert_pick_targets: "Choisissez d'abord les positions cibles de A et B sur la carte satellite !",
    alert_coincident: "Les deux points de contrôle locaux coïncident ; calcul impossible !",
    alert_sheetjs_read: "SheetJS non chargé ; vérifiez le réseau ou les libs locales",
    alert_sheetjs_xlsx: "SheetJS non chargé ; export .xlsx impossible",
    alert_no_lines: "Aucune donnée de ligne à exporter !",
    alert_no_geo_kml: "Les points sont dans une grille locale non calibrée ; calibrez ou définissez le fuseau UTM avant d'exporter en KML !",
    app_credit: "© 2026 FieldPlotter v2.8 · lygntx",
    app_custom: "Développement sur mesure (payant) : lygntx77@qq.com",
  },
  ja: {
    app_title: "FieldPlotter v2.8 — 高性能RTK測量作図＆GISトポロジーツール",
    stats_badge: "{points}点 · {lines}線",
    draw_toggle_off: "✏️ ライン接続モード：OFF",
    draw_toggle_on: "✏️ ライン接続モード：ON",
    tab_import: "1. 読込と座標",
    tab_work: "2. 点とライン",
    tab_export: "3. トポロジー/CAD出力",
    quick_samples: "サンプルデータ読込",
    import_data: "測量データ・案件読込",
    sample_wgs84_20: "WGS84 20点デモ",
    sample_austin30: "UTM 30点 (Austin)",
    sample_bench3000: "⚡ 3000点負荷テスト",
    dropzone: "クリックまたはドラッグでファイル選択 (.dat, .csv, .txt, .xlsx, .geojson)",
    raw_input_label: "または座標テキストを直接貼り付け：",
    raw_input_ph: "対応：南方DAT (点名,コード,Y東,X北,標高)、PNEZD、PENZD、WGS84緯度経度...",
    append_mode: "連続作業（既存プロジェクトに追加）",
    btn_parse_load: "解析してマップに読み込み",
    btn_clear: "クリア",
    crs_params_title: "座標系と投影パラメータ",
    label_format: "データ形式",
    fmt_auto: "自動判別 (Auto)",
    fmt_south_dat: "南方DAT (点名,コード,E,N,Z)",
    fmt_pnezd: "PNEZD (点名,N,E,Z,コード)",
    fmt_penzd: "PENZD (点名,E,N,Z,コード)",
    fmt_latlon: "WGS84 (点名,緯度,経度,Z,コード)",
    label_unit: "単位",
    unit_m: "メートル (m)",
    unit_usft: "米国測量フィート (US ft)",
    unit_ft: "国際フィート (Intl ft)",
    label_utm_zone: "UTMゾーン (1-60)",
    label_hemi: "南北半球",
    hemi_n: "北半球 (N)",
    hemi_s: "南半球 (S)",
    swap_en: "E / N 座標入替（XY逆転を修正）",
    offset_e: "東オフセット +ΔE (m)",
    offset_n: "北オフセット +ΔN (m)",
    btn_reproject: "再計算して更新",
    calib_title: "🛰️ 2点衛星キャリブレーション (Helmert 2D)",
    btn_reset: "リセット",
    calib_note: "5桁のローカル座標や回転した地方座標向け：ESRI衛星図に切り替え、最も離れた2点を選び、衛星図上で実際の位置をクリックします。",
    btn_pick_a: "マップでAを選択",
    btn_pick_b: "マップでBを選択",
    calib_a_none: "A 目標位置：未取得",
    calib_b_none: "B 目標位置：未取得",
    calib_info_a: "A 目標位置：{lat}, {lon}",
    calib_info_b: "B 目標位置：{lat}, {lon}",
    btn_solve_helmert: "4パラメータを算出して衛星図に合わせる",
    calib_pt_ph: "点名を入力して自動補完…",
    calib_no_match: "一致する点なし",
    calib_more_matches: "他に {n} 件の候補があります。入力を続けて絞り込んでください",
    confirm_update_coords: "4パラメータ変換で衛星図に合わせました。ズーム・移動して位置合わせを確認してください。確定すると E/N を UTM メートルで書き戻し、WGS84 緯度経度は保持します。",
    btn_writeback_yes: "座標を書き戻す (UTM m)",
    btn_writeback_no: "元の座標を保持",
    calib_tune_note: "地図でクリックした後、緯度・経度を直接入力するか、ΔE / ΔN（メートル）で A/B の目標位置を微調整できます。",
    calib_lat_ph: "緯度（十進度）",
    calib_lon_ph: "経度（十進度）",
    calib_de_ph: "ΔE 東西オフセット (m)",
    calib_dn_ph: "ΔN 南北オフセット (m)",
    btn_apply_calib_ll: "緯度経度を適用",
    btn_apply_offset: "オフセット適用",
    alert_calib_latlon_invalid: "座標が無効です：緯度は -90～90、経度は -180～180 の十進度で入力してください（緯度欄に「緯度, 経度」を貼り付け可）。",
    alert_calib_offset_need_target: "先に地図で目標をクリックするか緯度・経度を入力してから、オフセットを適用してください。",
    helmert_none: "状態：未キャリブレーション",
    helmert_solved: "キャリブレーション済 · 回転 {rot}° · 縮尺 {scale}",
    crs_local_badge: "Local CAD Grid（ローカル平面）",
    crs_geo_badge: "WGS84（地理投影）",
    crs_geo_calib_badge: "WGS84（2点キャリブレーション済）",
    lines_title: "トポロジーライン管理 (From → To)",
    btn_new_line: "+ 新規ライン",
    btn_draw_on: "✏️ 連続ライン開始",
    btn_draw_off: "⏹ 現在のラインを終了",
    btn_undo: "↩ 最後の区間を取消",
    points_title: "点位一覧（ページ分割高速モード）",
    search_ph: "点名 / コード検索...",
    th_name: "点名",
    th_desc: "コード",
    th_e: "E (東/Y)",
    th_n: "N (北/X)",
    th_op: "操作",
    btn_prev: "◀ 前へ",
    btn_next: "次へ ▶",
    btn_delete_short: "削除",
    lines_empty: "ラインなし。「連続ライン開始」をクリックし、マップ上の点を選んで接続します。",
    line_meta: "区間数: {segs} · 2D長: {d2} m · 3D長: {d3} m",
    page_info: "全 {n} 点 · {page}/{pages} ページ",
    export_options_title: "出力精度と形式オプション",
    keep_raw: "DXF / 起終点CSV / ローカルWKTで元の測量座標を保持（Excel・点一覧は常にUTMメートル投影で出力）",
    export_gis_title: "GISトポロジー表とアーカイブ",
    btn_export_excel: "📊 Excel 2シート (.xlsx)",
    btn_export_fromto: "🔗 起終点トポロジーCSV",
    btn_export_geojson: "🌐 GeoJSON（アーカイブ）",
    export_cad_title: "CAD / Google Earth / CSV",
    btn_export_dxf: "📐 AutoCAD R12 (.dxf)",
    btn_export_points_csv: "📄 点位表CSV",
    btn_export_kml: "🌍 Google Earth (.kml)",
    toolbar_basemap: "背景地図:",
    map_local: "📐 ローカルCADグリッド",
    map_esri: "🛰️ ESRI衛星画像",
    map_osm: "🗺️ 道路地図",
    btn_fit: "🔍 全体表示",
    toolbar_label: "点名:",
    label_auto: "重なり自動回避",
    label_all: "表示範囲をすべて表示",
    label_minimal: "選択点/端点のみ",
    label_off: "非表示",
    toolbar_snap: "スナップ:",
    snap_off: "オフ",
    sel_selected: "選択点:",
    sel_name_ph: "点名",
    sel_desc_ph: "コード",
    btn_save: "保存",
    btn_line_from: "この点からライン作成",
    btn_delete: "削除",
    btn_cancel: "キャンセル",
    calib_banner: "🎯 衛星図上で対応する基準点の位置をクリックしてください...",
    hud_unprojected: "未投影（Local Grid）",
    hud_snapped: "スナップ · {px}px",
    hud_z: "Z (標高)",
    hud_preview_line: "📏 プレビュー: {from} → {to}<br/>2D {d2} m · 3D {d3} m",
    hud_preview_start: "✏️ クリックでこの点からライン開始",
    alert_need_satellite: "先に背景地図をESRI衛星画像または道路地図に切り替えてから地理座標を取得してください！",
    alert_need_two_points: "2点キャリブレーションには2点以上の測点が必要です！",
    alert_pick_two_controls: "異なる2つの基準点AとBを選択してください！",
    alert_pick_targets: "先に衛星図上でAとBの目標位置を取得してください！",
    alert_coincident: "2つのローカル基準点が一致しているため算出できません！",
    alert_sheetjs_read: "SheetJSが読み込まれていません。ネットワークまたはローカルライブラリを確認してください",
    alert_sheetjs_xlsx: "SheetJSが読み込まれていないため.xlsxを出力できません",
    alert_no_lines: "出力できるラインデータがありません！",
    alert_no_geo_kml: "点が未キャリブレーションのLocal Gridにあります。KML出力前にキャリブレーションまたはUTMゾーンを設定してください！",
    app_credit: "© 2026 FieldPlotter v2.8 · lygntx",
    app_custom: "有償カスタマイズ：lygntx77@qq.com",
  }
};

const LANG_HTML = { zh: 'zh-CN', 'zh-TW': 'zh-TW', en: 'en', de: 'de', fr: 'fr', ja: 'ja' };
let currentLang = 'en';

/** 取当前语言文案；缺失时回退中文，再回退 key 本身。vars 用 {name} 占位，单趟替换，替换值内的 {x} 不再二次解析。 */
function t(key, vars) {
  const dict = I18N[currentLang] || I18N.zh;
  const s = dict[key] != null ? dict[key] : (I18N.zh[key] != null ? I18N.zh[key] : key);
  if (!vars) return s;
  return s.replace(/\{(\w+)\}/g, (m, k) => (Object.prototype.hasOwnProperty.call(vars, k) ? String(vars[k]) : m));
}

/** 翻译 HTML 中的静态文案：data-i18n（textContent）、data-i18n-placeholder（placeholder）。 */
function applyStaticTranslations() {
  document.documentElement.lang = LANG_HTML[currentLang] || 'en';
  document.title = t('app_title');
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.getAttribute('data-i18n'));
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
  });
}

/** 重绘所有由 JS 动态生成、含文案的界面区域。 */
function refreshLocalizedUI() {
  updateCrsBadge();
  updateDrawModeUI();
  updateCalibUI();
  updateStatsUI();
  renderPointsTable();
  renderLinesList();
  hideHoverCard();
}

function setLanguage(lang) {
  if (!I18N[lang]) lang = 'en';
  currentLang = lang;
  try { localStorage.setItem('fp_lang', lang); } catch (e) {}
  applyStaticTranslations();
  refreshLocalizedUI();
}

/* =========================================================================
 * 2. 核心数据结构与状态
 * ========================================================================= */
const state = {
  points: [],          // { id, name, desc, rawE, rawN, z, baseE, baseN, metricE, metricN, lat, lon, hasGeo }
  pointMap: new Map(), // id -> point
  lines: [],           // { id, name, pointIds: [] }
  activeLineId: null,
  selectedPointId: null,
  snappedPoint: null,
  snapDistPx: 0,
  drawMode: false,
  mouseContainerPt: null,

  // 地图与模式状态
  mapMode: 'local',    // 'local' | 'geo'
  baseMapType: 'local',// 'local' | 'esri' | 'osm'
  map: null,
  canvasRenderer: null,
  pointsLayer: null,
  linesLayer: null,
  overlayLayer: null,
  baseTileLayer: null,
  markerById: new Map(),
  lineLayerById: new Map(),

  // 视口点缓存（实现 <0.2ms 磁吸查询与 60fps 渲染）
  viewportCache: [],   // { pt, x, y }

  // 点表分页
  page: 1,
  pageSize: 50,
  searchQuery: '',

  // 校准状态
  helmert: null,       // { a, b, tx, ty, scale, rotDeg, basisGeo, applied }
  pickTarget: null,    // 'A' | 'B' | null
  calibTargetA: null,  // { lat, lon }
  calibTargetB: null,  // { lat, lon }
  calibPreview: { A: null, B: null } // 微调输入未应用前的虚影目标 { lat, lon } | null
};

let uidSeq = 1;
const nextUid = (prefix) => `${prefix}_${uidSeq++}`;

/* =========================================================================
 * 3. WGS84 <-> UTM & Web Mercator & Helmert 数学模块
 * ========================================================================= */
const WGS84_A = 6378137.0;
const WGS84_F = 1 / 298.257223563;
const K0 = 0.9996;
const E2 = 2 * WGS84_F - WGS84_F * WGS84_F;
const EP2 = E2 / (1 - E2);

function unitToMeterFactor(unit) {
  if (unit === 'usft') return 1200 / 3937;
  if (unit === 'ft') return 0.3048;
  return 1.0;
}

function utmToLatLon(easting, northing, zone, isSouth) {
  const x = easting - 500000.0;
  const y = isSouth ? (northing - 10000000.0) : northing;
  const m = y / K0;
  const mu = m / (WGS84_A * (1 - E2 / 4 - 3 * E2 * E2 / 64 - 5 * Math.pow(E2, 3) / 256));
  const e1 = (1 - Math.sqrt(1 - E2)) / (1 + Math.sqrt(1 - E2));
  const j1 = 3 * e1 / 2 - 27 * Math.pow(e1, 3) / 32;
  const j2 = 21 * e1 * e1 / 16 - 55 * Math.pow(e1, 4) / 32;
  const j3 = 151 * Math.pow(e1, 3) / 96;
  const j4 = 1097 * Math.pow(e1, 4) / 512;
  const fp = mu + j1 * Math.sin(2 * mu) + j2 * Math.sin(4 * mu) + j3 * Math.sin(6 * mu) + j4 * Math.sin(8 * mu);

  const sinFp = Math.sin(fp), cosFp = Math.cos(fp), tanFp = Math.tan(fp);
  const c1 = EP2 * cosFp * cosFp;
  const t1 = tanFp * tanFp;
  const r1 = WGS84_A * (1 - E2) / Math.pow(1 - E2 * sinFp * sinFp, 1.5);
  const n1 = WGS84_A / Math.sqrt(1 - E2 * sinFp * sinFp);
  const d = x / (n1 * K0);

  const q1 = n1 * tanFp / r1;
  const q2 = d * d / 2;
  const q3 = (5 + 3 * t1 + 10 * c1 - 4 * c1 * c1 - 9 * EP2) * Math.pow(d, 4) / 24;
  const q4 = (61 + 90 * t1 + 298 * c1 + 45 * t1 * t1 - 252 * EP2 - 3 * c1 * c1) * Math.pow(d, 6) / 720;
  const lat = (fp - q1 * (q2 - q3 + q4)) * 180 / Math.PI;

  const q5 = d;
  const q6 = (1 + 2 * t1 + c1) * Math.pow(d, 3) / 6;
  const q7 = (5 - 2 * c1 + 28 * t1 - 3 * c1 * c1 + 8 * EP2 + 24 * t1 * t1) * Math.pow(d, 5) / 120;
  const lon0 = (zone - 1) * 6 - 180 + 3;
  const lon = lon0 + ((q5 - q6 + q7) / cosFp) * 180 / Math.PI;
  return { lat, lon };
}

function latLonToUtm(lat, lon, forcedZone) {
  const zone = forcedZone || (Math.floor((lon + 180) / 6) + 1);
  const isSouth = lat < 0;
  const latRad = lat * Math.PI / 180;
  const lonRad = lon * Math.PI / 180;
  const lon0Rad = ((zone - 1) * 6 - 180 + 3) * Math.PI / 180;

  const n = WGS84_A / Math.sqrt(1 - E2 * Math.sin(latRad) * Math.sin(latRad));
  const t = Math.tan(latRad) * Math.tan(latRad);
  const c = EP2 * Math.cos(latRad) * Math.cos(latRad);
  const a = Math.cos(latRad) * (lonRad - lon0Rad);

  const m = WGS84_A * (
    (1 - E2 / 4 - 3 * E2 * E2 / 64 - 5 * Math.pow(E2, 3) / 256) * latRad -
    (3 * E2 / 8 + 3 * E2 * E2 / 32 + 45 * Math.pow(E2, 3) / 1024) * Math.sin(2 * latRad) +
    (15 * E2 * E2 / 256 + 45 * Math.pow(E2, 3) / 1024) * Math.sin(4 * latRad) -
    (35 * Math.pow(E2, 3) / 3072) * Math.sin(6 * latRad)
  );

  const easting = K0 * n * (a + (1 - t + c) * Math.pow(a, 3) / 6 + (5 - 18 * t + t * t + 72 * c - 58 * EP2) * Math.pow(a, 5) / 120) + 500000.0;
  let northing = K0 * (m + n * Math.tan(latRad) * (a * a / 2 + (5 - t + 9 * c + 4 * c * c) * Math.pow(a, 4) / 24 + (61 - 58 * t + t * t + 600 * c - 330 * EP2) * Math.pow(a, 6) / 720));
  if (isSouth) northing += 10000000.0;
  return { easting, northing, zone, isSouth };
}

function latLonToMercator(lat, lon) {
  const x = WGS84_A * lon * Math.PI / 180;
  const clampedLat = Math.max(-85.05112878, Math.min(85.05112878, lat));
  const y = WGS84_A * Math.log(Math.tan(Math.PI / 4 + (clampedLat * Math.PI / 180) / 2));
  return { x, y };
}

function mercatorToLatLon(x, y) {
  const lon = (x / WGS84_A) * 180 / Math.PI;
  const lat = (2 * Math.atan(Math.exp(y / WGS84_A)) - Math.PI / 2) * 180 / Math.PI;
  return { lat, lon };
}

/* =========================================================================
 * 4. Local CAD 网格底图图层 + 高性能 Canvas 标注/磁吸/橡皮筋层
 * ========================================================================= */
const LocalCadGridLayer = L.GridLayer.extend({
  createTile(coords) {
    const tile = document.createElement('canvas');
    const size = this.getTileSize();
    tile.width = size.x;
    tile.height = size.y;
    const ctx = tile.getContext('2d');

    ctx.fillStyle = '#0b1120';
    ctx.fillRect(0, 0, size.x, size.y);

    // 主副 CAD 网格线
    ctx.strokeStyle = 'rgba(51, 65, 85, 0.42)';
    ctx.lineWidth = 1;
    const step = 64;
    ctx.beginPath();
    for (let x = 0; x <= size.x; x += step) { ctx.moveTo(x, 0); ctx.lineTo(x, size.y); }
    for (let y = 0; y <= size.y; y += step) { ctx.moveTo(0, y); ctx.lineTo(size.x, y); }
    ctx.stroke();

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
    ctx.strokeRect(0, 0, size.x, size.y);

    // 瓦片中心大致工程坐标标尺
    const map = this._map;
    if (map) {
      const centerPt = map.unproject([coords.x * size.x + 8, coords.y * size.y + 14], coords.z);
      ctx.fillStyle = 'rgba(148, 163, 184, 0.45)';
      ctx.font = '10px ui-monospace, monospace';
      ctx.fillText(`E:${centerPt.lng.toFixed(1)} N:${centerPt.lat.toFixed(1)}`, 6, 14);
    }
    return tile;
  }
});

/**
 * 自定义高性能 Canvas 叠加层：
 * 1. 仅绘制当前视口内的点名，并用像素网格进行碰撞避让（防重叠，60fps）
 * 2. 绘制当前选中点高亮环
 * 3. 绘制鼠标 16px 磁吸准星光环
 * 4. 连线模式下绘制实时橡皮筋预览线与长度标签
 */
const CanvasOverlayLayer = L.Layer.extend({
  onAdd(map) {
    this._map = map;
    this._canvas = L.DomUtil.create('canvas', 'fp-canvas-overlay');
    map.getPanes().overlayPane.appendChild(this._canvas);
    map.on('moveend zoomend resize', this._reset, this);
    map.on('zoomstart', this._hideDuringZoom, this);
    this._reset();
  },
  onRemove(map) {
    map.off('moveend zoomend resize', this._reset, this);
    map.off('zoomstart', this._hideDuringZoom, this);
    L.DomUtil.remove(this._canvas);
  },
  _hideDuringZoom() {
    if (this._canvas) this._canvas.style.opacity = '0';
  },
  _reset() {
    if (!this._map || !this._canvas) return;
    this._canvas.style.opacity = '1';
    const size = this._map.getSize();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this._dpr = dpr;
    this._size = size;
    this._canvas.width = Math.round(size.x * dpr);
    this._canvas.height = Math.round(size.y * dpr);
    this._canvas.style.width = size.x + 'px';
    this._canvas.style.height = size.y + 'px';

    const topLeft = this._map.containerPointToLayerPoint([0, 0]);
    L.DomUtil.setPosition(this._canvas, topLeft);

    rebuildViewportCache();
    this.redraw();
  },
  redraw() {
    if (!this._map || !this._canvas) return;
    const ctx = this._canvas.getContext('2d');
    const dpr = this._dpr || 1;
    const w = this._size ? this._size.x : this._map.getSize().x;
    const h = this._size ? this._size.y : this._map.getSize().y;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // 1. 绘制视口点名（防重叠）
    const labelMode = document.getElementById('label-mode-select').value;
    if (labelMode !== 'off') {
      const activeLine = getActiveLine();
      const activeLinePtSet = activeLine ? new Set(activeLine.pointIds) : null;

      // 空间栅格防重叠表
      const cellW = 54, cellH = 18;
      const cols = Math.ceil(w / cellW) + 1;
      const occupied = labelMode === 'auto' ? new Uint8Array(cols * (Math.ceil(h / cellH) + 1)) : null;

      ctx.font = '600 11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.textBaseline = 'middle';

      const cache = state.viewportCache;
      let drawnCount = 0;
      const maxAutoLabels = 320;

      for (let i = 0; i < cache.length; i++) {
        const item = cache[i];
        const pt = item.pt;
        const isSpecial = (state.selectedPointId === pt.id) ||
                          (state.snappedPoint && state.snappedPoint.id === pt.id) ||
                          (activeLinePtSet && activeLinePtSet.has(pt.id));

        if (labelMode === 'minimal' && !isSpecial) continue;

        if (labelMode === 'auto' && !isSpecial) {
          if (drawnCount >= maxAutoLabels) continue;
          const gx = Math.floor((item.x + 8) / cellW);
          const gy = Math.floor((item.y - 10) / cellH);
          if (gx < 0 || gy < 0) continue;
          const idx = gy * cols + gx;
          if (occupied[idx]) continue;
          occupied[idx] = 1;
        }

        const tx = item.x + 8;
        const ty = item.y - 8;
        ctx.lineWidth = 3;
        ctx.strokeStyle = 'rgba(11, 18, 32, 0.88)';
        ctx.strokeText(pt.name, tx, ty);
        ctx.fillStyle = isSpecial ? '#fde047' : '#e2e8f0';
        ctx.fillText(pt.name, tx, ty);
        drawnCount++;
      }
    }

    // 2. 绘制当前选中点光环
    if (state.selectedPointId) {
      const selPt = state.pointMap.get(state.selectedPointId);
      const ll = selPt ? getPointLatLng(selPt) : null;
      if (ll) {
        const cp = this._map.latLngToContainerPoint(ll);
        ctx.beginPath();
        ctx.arc(cp.x, cp.y, 9, 0, Math.PI * 2);
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2.2;
        ctx.stroke();
      }
    }

    // 3. 连线模式：橡皮筋实时预览线
    if (state.drawMode) {
      const activeLine = getActiveLine();
      if (activeLine && activeLine.pointIds.length > 0) {
        const lastPt = state.pointMap.get(activeLine.pointIds[activeLine.pointIds.length - 1]);
        const lastLL = lastPt ? getPointLatLng(lastPt) : null;
        if (lastLL) {
          const p1 = this._map.latLngToContainerPoint(lastLL);
          let p2 = null;
          if (state.snappedPoint) {
            const snapLL = getPointLatLng(state.snappedPoint);
            if (snapLL) p2 = this._map.latLngToContainerPoint(snapLL);
          } else if (state.mouseContainerPt) {
            p2 = state.mouseContainerPt;
          }
          if (p2) {
            ctx.save();
            ctx.beginPath();
            ctx.setLineDash([6, 5]);
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = state.snappedPoint ? '#22d3ee' : '#fde047';
            ctx.lineWidth = 2;
            ctx.stroke();
            ctx.restore();
          }
        }
      }
    }

    // 4. 磁吸准星光环
    if (state.snappedPoint) {
      const snapLL = getPointLatLng(state.snappedPoint);
      if (snapLL) {
        const sp = this._map.latLngToContainerPoint(snapLL);
        ctx.save();
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, 11, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(34, 211, 238, 0.16)';
        ctx.fill();
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 2;
        ctx.stroke();

        // 十字准星短线
        ctx.beginPath();
        ctx.moveTo(sp.x - 15, sp.y); ctx.lineTo(sp.x - 6, sp.y);
        ctx.moveTo(sp.x + 6, sp.y);  ctx.lineTo(sp.x + 15, sp.y);
        ctx.moveTo(sp.x, sp.y - 15); ctx.lineTo(sp.x, sp.y - 6);
        ctx.moveTo(sp.x, sp.y + 6);  ctx.lineTo(sp.x, sp.y + 15);
        ctx.strokeStyle = 'rgba(34, 211, 238, 0.85)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.restore();
      }
    }

    // 5. 卫星校准临时拾取点 A / B
    const calibList = [];
    if (state.calibTargetA) calibList.push({ label: 'A', target: state.calibTargetA, color: '#f97316' });
    if (state.calibTargetB) calibList.push({ label: 'B', target: state.calibTargetB, color: '#a855f7' });    if (calibList.length > 0) {
      const pts = calibList.map(m => ({
        label: m.label,
        color: m.color,
        p: this._map.latLngToContainerPoint([m.target.lat, m.target.lon])
      }));

      // A-B 连接虚线
      if (pts.length === 2) {
        ctx.save();
        ctx.beginPath();
        ctx.setLineDash([6, 5]);
        ctx.moveTo(pts[0].p.x, pts[0].p.y);
        ctx.lineTo(pts[1].p.x, pts[1].p.y);
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.9)';
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.restore();
      }

      ctx.font = '700 12px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      for (const item of pts) {
        const x = item.p.x, y = item.p.y;
        ctx.beginPath();
        ctx.arc(x, y, 13, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x, y, 6.5, 0, Math.PI * 2);
        ctx.fillStyle = item.color;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#ffffff';
        ctx.stroke();

        ctx.lineWidth = 3;
        ctx.strokeStyle = 'rgba(11, 18, 32, 0.88)';
        ctx.strokeText(item.label, x, y - 18);
        ctx.fillStyle = '#ffffff';
        ctx.fillText(item.label, x, y - 18);
      }
      ctx.textAlign = 'start';
    }

    // 6. 校准微调虚影点（输入 ΔE/ΔN 或经纬度后、未应用前的候选位置，70% 透明）
    for (const g of [{ label: 'A', color: '#fb923c', target: state.calibTargetA, ghost: state.calibPreview.A },
                     { label: 'B', color: '#c084fc', target: state.calibTargetB, ghost: state.calibPreview.B }]) {
      if (!g.ghost) continue;
      const gp = this._map.latLngToContainerPoint([g.ghost.lat, g.ghost.lon]);
      ctx.save();
      ctx.globalAlpha = 0.7;

      // 由已应用目标指向虚影的位移线
      if (g.target) {
        const tp = this._map.latLngToContainerPoint([g.target.lat, g.target.lon]);
        ctx.beginPath();
        ctx.setLineDash([4, 4]);
        ctx.moveTo(tp.x, tp.y);
        ctx.lineTo(gp.x, gp.y);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.setLineDash([]);
      }

      ctx.beginPath();
      ctx.arc(gp.x, gp.y, 10, 0, Math.PI * 2);
      ctx.setLineDash([4, 3]);
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(gp.x, gp.y, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = g.color;
      ctx.fill();

      ctx.font = '700 12px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(11, 18, 32, 0.88)';
      ctx.strokeText(`${g.label}′`, gp.x, gp.y - 16);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(`${g.label}′`, gp.x, gp.y - 16);
      ctx.textAlign = 'start';
      ctx.restore();
    }
  }
});

/* =========================================================================
 * 5. 地图初始化与模式切换 (Local CRS.Simple <-> Geo EPSG3857)
 * ========================================================================= */
/* 街道底图瓦片源：优先 OSM；探测不可达（如部分网络封锁 OSM）时自动改用 ESRI World Street Map */
const STREET_TILE_SOURCES = [
  {
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap contributors',
    probe: 'https://tile.openstreetmap.org/0/0/0.png'
  },
  {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: 'ESRI World Street Map'
  }
];
let streetSourceIndex = null;
let streetProbePromise = null;

function probeTileUrl(url, timeoutMs) {
  return new Promise((resolve) => {
    let settled = false;
    const img = new Image();
    const finish = (ok) => {
      if (settled) return;
      settled = true;
      img.onload = null;
      img.onerror = null;
      resolve(ok);
    };
    const timer = setTimeout(() => { finish(false); img.src = ''; }, timeoutMs);
    img.onload = () => { clearTimeout(timer); finish(true); };
    img.onerror = () => { clearTimeout(timer); finish(false); };
    img.src = url;
  });
}

function resolveStreetSourceIndex() {
  if (streetSourceIndex !== null) return Promise.resolve(streetSourceIndex);
  if (!streetProbePromise) {
    streetProbePromise = probeTileUrl(STREET_TILE_SOURCES[0].probe, 2000).then((ok) => {
      streetSourceIndex = ok ? 0 : 1;
      return streetSourceIndex;
    });
  }
  return streetProbePromise;
}

function removeTileLayerSafe(map, layer) {
  if (layer && map && map.hasLayer(layer)) map.removeLayer(layer);
}

function addStreetTileLayer(map, sourceIdx) {
  const src = STREET_TILE_SOURCES[sourceIdx];
  const layer = L.tileLayer(src.url, { maxNativeZoom: 18, maxZoom: 22, attribution: src.attribution });
  state.baseTileLayer = layer;
  layer.addTo(map);

  // 连续多个瓦片加载失败且尚未加载成功过：按序切到下一个备用源（会话内记住结果）
  let errors = 0;
  let loaded = 0;
  layer.on('tileload', () => { loaded++; errors = 0; });
  layer.on('tileerror', () => {
    if (loaded > 0 || state.map !== map || state.baseTileLayer !== layer) return;
    errors++;
    const next = sourceIdx + 1;
    if (errors < 3 || next >= STREET_TILE_SOURCES.length) return;
    streetSourceIndex = next;
    removeTileLayerSafe(map, layer);
    addStreetTileLayer(map, next);
  });
}

function createStreetTileLayer(map) {
  resolveStreetSourceIndex().then((idx) => {
    if (state.map !== map) return;
    addStreetTileLayer(map, idx);
  });
}

function initMap(isLocal, targetBaseType) {
  if (state.map) {
    state.map.off();
    state.map.remove();
    state.map = null;
  }
  state.markerById.clear();
  state.lineLayerById.clear();
  state.viewportCache = [];

  state.mapMode = isLocal ? 'local' : 'geo';
  state.baseMapType = targetBaseType || (isLocal ? 'local' : 'esri');
  document.getElementById('basemap-select').value = state.baseMapType;

  updateCrsBadge();

  const mapOpts = isLocal
    ? { crs: L.CRS.Simple, minZoom: -12, maxZoom: 12, preferCanvas: true, zoomControl: true, attributionControl: false }
    : { crs: L.CRS.EPSG3857, minZoom: 2, maxZoom: 22, preferCanvas: true, zoomControl: true };

  state.map = L.map('map', mapOpts);
  state.canvasRenderer = L.canvas({ padding: 0.5 });

  // 底图加载
  if (state.baseMapType === 'local') {
    state.baseTileLayer = new LocalCadGridLayer({ maxZoom: 12, minZoom: -12 }).addTo(state.map);
    state.map.setView([0, 0], 1);
  } else if (state.baseMapType === 'esri') {
    state.baseTileLayer = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      { maxNativeZoom: 18, maxZoom: 22, attribution: 'ESRI World Imagery' }
    ).addTo(state.map);
    state.map.setView([31.23, 121.47], 4);
  } else {
    state.map.setView([31.23, 121.47], 4);
    state.baseTileLayer = null;
    createStreetTileLayer(state.map);
  }

  // 图层分离：线层、点层、Canvas 标注磁吸层
  state.linesLayer = L.layerGroup().addTo(state.map);
  state.pointsLayer = L.layerGroup().addTo(state.map);
  state.overlayLayer = new CanvasOverlayLayer().addTo(state.map);

  // 绑定地图交互事件（通过 requestAnimationFrame 节流）
  let rafScheduled = false;
  state.map.on('mousemove', (e) => {
    state.mouseContainerPt = e.containerPoint;
    if (!rafScheduled) {
      rafScheduled = true;
      requestAnimationFrame(() => {
        rafScheduled = false;
        handleMapHover();
      });
    }
  });
  state.map.on('mouseout', () => {
    state.mouseContainerPt = null;
    state.snappedPoint = null;
    hideHoverCard();
    if (state.overlayLayer) state.overlayLayer.redraw();
  });
  state.map.on('click', handleMapClick);

  renderAllPointsAndLines();
  fitAllPoints();
}

function updateCrsBadge() {
  const badge = document.getElementById('crs-status-badge');
  if (!badge) return;
  if (state.mapMode === 'local') {
    badge.textContent = t('crs_local_badge');
    badge.className = 'badge warn';
  } else {
    badge.textContent = t(state.helmert ? 'crs_geo_calib_badge' : 'crs_geo_badge');
    badge.className = 'badge ok';
  }
}

function switchBaseMap(type) {
  if (type === 'local') {
    initMap(true, 'local');
  } else {
    // 切到卫星图前，如果点还没有地理坐标且未设置偏移，先给出友好提示，但允许用户切过去看图并做两点校准
    const hasAnyGeo = state.points.some(p => p.hasGeo);
    initMap(false, type);
    if (!hasAnyGeo && state.points.length > 0) {
      // 默认聚焦到中国东部或世界视图方便手动拖拽查找测区
      state.map.setView([32.0, 119.0], 6);
    }
  }
}

function getPointLatLng(pt) {
  if (!pt) return null;
  if (state.mapMode === 'local') {
    return [pt.baseN, pt.baseE];
  }
  return pt.hasGeo ? [pt.lat, pt.lon] : null;
}

/* =========================================================================
 * 6. 视口缓存与像素磁吸算法
 * ========================================================================= */
function rebuildViewportCache() {
  if (!state.map) return;
  const bounds = state.map.getBounds().pad(0.12);
  const cache = [];
  for (let i = 0; i < state.points.length; i++) {
    const pt = state.points[i];
    const ll = getPointLatLng(pt);
    if (!ll) continue;
    if (bounds.contains(ll)) {
      const cp = state.map.latLngToContainerPoint(ll);
      cache.push({ pt, x: cp.x, y: cp.y });
    }
  }
  state.viewportCache = cache;
}

function findNearestPointInRadius(containerPt, radiusPx) {
  if (!containerPt || radiusPx <= 0) return null;
  const r2 = radiusPx * radiusPx;
  let bestPt = null;
  let bestD2 = r2;
  const cache = state.viewportCache;
  for (let i = 0; i < cache.length; i++) {
    const item = cache[i];
    const dx = item.x - containerPt.x;
    const dy = item.y - containerPt.y;
    const d2 = dx * dx + dy * dy;
    if (d2 <= bestD2) {
      bestD2 = d2;
      bestPt = item.pt;
    }
  }
  return bestPt ? { pt: bestPt, distPx: Math.sqrt(bestD2) } : null;
}

function handleMapHover() {
  if (!state.map || !state.mouseContainerPt) return;
  const snapR = parseInt(document.getElementById('snap-radius-select').value, 10) || 0;
  const hit = findNearestPointInRadius(state.mouseContainerPt, snapR);
  state.snappedPoint = hit ? hit.pt : null;
  state.snapDistPx = hit ? hit.distPx : 0;

  if (state.snappedPoint) {
    state.map.getContainer().style.cursor = state.pickTarget ? 'crosshair' : 'pointer';
    showHoverCard(state.snappedPoint, state.snapDistPx, state.mouseContainerPt);
  } else {
    state.map.getContainer().style.cursor = (state.drawMode || state.pickTarget) ? 'crosshair' : '';
    hideHoverCard();
  }
  if (state.overlayLayer) state.overlayLayer.redraw();
}

// HUD / 点表显示的 E/N：有 WGS84 的点统一显示 UTM 米制，纯局部点显示原始采集坐标
function displayMetricEN(p) {
  const utm = pointMetricUtm(p);
  if (utm) return { e: utm.easting, n: utm.northing };
  return { e: p.rawE, n: p.rawN };
}

function showHoverCard(pt, distPx, mousePt) {
  const card = document.getElementById('hover-info-card');
  const coordGeo = pt.hasGeo ? `${pt.lat.toFixed(7)}, ${pt.lon.toFixed(7)}` : t('hud_unprojected');
  const en = displayMetricEN(pt);

  let previewHtml = '';
  if (state.drawMode) {
    const activeLine = getActiveLine();
    if (activeLine && activeLine.pointIds.length > 0) {
      const prevPt = state.pointMap.get(activeLine.pointIds[activeLine.pointIds.length - 1]);
      if (prevPt && prevPt.id !== pt.id) {
        const d2 = calcDist2D(prevPt, pt);
        const d3 = calcDist3D(prevPt, pt);
        previewHtml = `<div class="hud-preview">${t('hud_preview_line', { from: escapeHtml(prevPt.name), to: escapeHtml(pt.name), d2: d2.toFixed(3), d3: d3.toFixed(3) })}</div>`;
      }
    } else {
      previewHtml = `<div class="hud-preview">${t('hud_preview_start')}</div>`;
    }
  }

  card.innerHTML = `
    <div class="hud-header">
      <span class="hud-name">${escapeHtml(pt.name)}${pt.desc ? ` <small style="color:#94a3b8">[${escapeHtml(pt.desc)}]</small>` : ''}</span>
      <span class="hud-snap-tag">${t('hud_snapped', { px: distPx.toFixed(0) })}</span>
    </div>
    <div class="hud-grid">
      <span class="hud-k">${t('th_e')}</span><span class="hud-v">${en.e.toFixed(3)}</span>
      <span class="hud-k">${t('th_n')}</span><span class="hud-v">${en.n.toFixed(3)}</span>
      <span class="hud-k">${t('hud_z')}</span><span class="hud-v">${pt.z.toFixed(3)} m</span>
      <span class="hud-k">WGS84</span><span class="hud-v">${coordGeo}</span>
    </div>
    ${previewHtml}
  `;

  card.style.display = 'block';
  const wrap = document.querySelector('.map-wrap');
  const maxW = wrap.clientWidth;
  const maxH = wrap.clientHeight;
  const cw = card.offsetWidth || 240;
  const ch = card.offsetHeight || 130;

  let left = mousePt.x + 18;
  let top = mousePt.y + 18;
  if (left + cw + 12 > maxW) left = mousePt.x - cw - 16;
  if (top + ch + 12 > maxH) top = mousePt.y - ch - 16;
  card.style.left = Math.max(8, left) + 'px';
  card.style.top = Math.max(8, top) + 'px';
}

function hideHoverCard() {
  document.getElementById('hover-info-card').style.display = 'none';
}

/* =========================================================================
 * 7. 地图点击交互 (拾取校准点 / 吸附连线 / 选中点)
 * ========================================================================= */
function handleMapClick(e) {
  // 1) 若正在拾取卫星校准点
  if (state.pickTarget) {
    if (state.mapMode !== 'geo') {
      alert(t('alert_need_satellite'));
      return;
    }
    const target = { lat: e.latlng.lat, lon: e.latlng.lng };
    if (state.pickTarget === 'A') {
      state.calibTargetA = target;
      clearCalibOffsetInputs('A');
      state.calibPreview.A = null;
    } else {
      state.calibTargetB = target;
      clearCalibOffsetInputs('B');
      state.calibPreview.B = null;
    }
    updateCalibUI();
    cancelPickCalib();
    if (state.overlayLayer) state.overlayLayer.redraw();
    return;
  }

  // 2) 检查点击位置的吸附点
  const snapR = Math.max(12, parseInt(document.getElementById('snap-radius-select').value, 10) || 16);
  const hit = findNearestPointInRadius(e.containerPoint, snapR);
  if (!hit) {
    if (!state.drawMode) clearSelectedPoint();
    return;
  }

  const pt = hit.pt;
  if (state.drawMode) {
    appendPointToActiveLine(pt.id);
  } else {
    selectPoint(pt.id);
  }
}

function selectPoint(ptId) {
  const pt = state.pointMap.get(ptId);
  if (!pt) return;
  state.selectedPointId = ptId;
  document.getElementById('sel-pt-name').value = pt.name;
  document.getElementById('sel-pt-desc').value = pt.desc;
  document.getElementById('selected-point-bar').style.display = 'flex';
  if (state.overlayLayer) state.overlayLayer.redraw();
}

function clearSelectedPoint() {
  state.selectedPointId = null;
  document.getElementById('selected-point-bar').style.display = 'none';
  if (state.overlayLayer) state.overlayLayer.redraw();
}

function saveSelectedPointEdit() {
  if (!state.selectedPointId) return;
  const pt = state.pointMap.get(state.selectedPointId);
  if (!pt) return;
  pt.name = document.getElementById('sel-pt-name').value.trim() || pt.name;
  pt.desc = document.getElementById('sel-pt-desc').value.trim();
  renderPointsTable();
  renderLinesList();
  if (state.overlayLayer) state.overlayLayer.redraw();
}

function deleteSelectedPoint() {
  if (!state.selectedPointId) return;
  deletePointById(state.selectedPointId);
  clearSelectedPoint();
}

function startLineFromSelected() {
  if (!state.selectedPointId) return;
  if (!state.drawMode) toggleDrawMode(true);
  const line = createNewLine();
  appendPointToActiveLine(state.selectedPointId, line.id);
}

/* =========================================================================
 * 8. 增量渲染点线 & 局部更新
 * ========================================================================= */
function renderAllPointsAndLines() {
  if (!state.map) return;
  state.pointsLayer.clearLayers();
  state.linesLayer.clearLayers();
  state.markerById.clear();
  state.lineLayerById.clear();

  // 使用 L.canvas() 渲染圆点（interactive: false 零事件绑定开销）
  for (let i = 0; i < state.points.length; i++) {
    const pt = state.points[i];
    const ll = getPointLatLng(pt);
    if (!ll) continue;
    const marker = L.circleMarker(ll, {
      renderer: state.canvasRenderer,
      radius: 4.5,
      color: '#0f172a',
      weight: 1.2,
      fillColor: '#38bdf8',
      fillOpacity: 0.92,
      interactive: false
    });
    marker.addTo(state.pointsLayer);
    state.markerById.set(pt.id, marker);
  }

  for (let i = 0; i < state.lines.length; i++) {
    renderSingleLineLayer(state.lines[i]);
  }

  rebuildViewportCache();
  if (state.overlayLayer) state.overlayLayer.redraw();
  updateStatsUI();
}

function renderSingleLineLayer(line) {
  const existing = state.lineLayerById.get(line.id);
  if (existing) state.linesLayer.removeLayer(existing);

  const coords = [];
  for (let i = 0; i < line.pointIds.length; i++) {
    const pt = state.pointMap.get(line.pointIds[i]);
    const ll = getPointLatLng(pt);
    if (ll) coords.push(ll);
  }
  if (coords.length < 2) return;

  const isActive = line.id === state.activeLineId;
  const poly = L.polyline(coords, {
    renderer: state.canvasRenderer,
    color: isActive ? '#f59e0b' : '#22c55e',
    weight: isActive ? 3 : 2.2,
    opacity: 0.9,
    interactive: false
  }).addTo(state.linesLayer);
  state.lineLayerById.set(line.id, poly);
}

function fitAllPoints() {
  if (!state.map || state.points.length === 0) return;
  const latlngs = [];
  for (let i = 0; i < state.points.length; i++) {
    const ll = getPointLatLng(state.points[i]);
    if (ll) latlngs.push(ll);
  }
  if (latlngs.length === 0) return;
  const bounds = L.latLngBounds(latlngs);
  const maxZ = state.mapMode === 'local' ? 10 : 19;
  state.map.fitBounds(bounds, { padding: [45, 45], maxZoom: maxZ });
}

function onDisplayOptionChange() {
  if (state.overlayLayer) state.overlayLayer.redraw();
}

/* =========================================================================
 * 9. 连线作业逻辑 (增量刷新，不卡顿)
 * ========================================================================= */
function updateDrawModeUI() {
  const b1 = document.getElementById('btn-draw-toggle');
  const b2 = document.getElementById('btn-draw-mode-2');
  b1.textContent = state.drawMode ? t('draw_toggle_on') : t('draw_toggle_off');
  b1.className = state.drawMode ? 'sm active-mode' : 'sm';
  b2.textContent = state.drawMode ? t('btn_draw_off') : t('btn_draw_on');
  b2.className = state.drawMode ? 'active-mode' : '';
}

function toggleDrawMode(forceState) {
  state.drawMode = (typeof forceState === 'boolean') ? forceState : !state.drawMode;
  updateDrawModeUI();

  if (state.drawMode && !getActiveLine()) {
    createNewLine();
  }
  if (state.overlayLayer) state.overlayLayer.redraw();
}

function getActiveLine() {
  return state.lines.find(l => l.id === state.activeLineId) || null;
}

function createNewLine() {
  const line = {
    id: nextUid('L'),
    name: `Line_${state.lines.length + 1}`,
    pointIds: []
  };
  state.lines.push(line);
  const prevActive = state.activeLineId;
  state.activeLineId = line.id;
  if (prevActive) {
    const prevObj = state.lines.find(l => l.id === prevActive);
    if (prevObj) renderSingleLineLayer(prevObj);
  }
  renderLinesList();
  updateStatsUI();
  return line;
}

function setActiveLine(lineId) {
  const prevId = state.activeLineId;
  state.activeLineId = lineId;
  if (prevId) {
    const p = state.lines.find(l => l.id === prevId);
    if (p) renderSingleLineLayer(p);
  }
  const cur = getActiveLine();
  if (cur) renderSingleLineLayer(cur);
  renderLinesList();
  if (state.overlayLayer) state.overlayLayer.redraw();
}

function appendPointToActiveLine(ptId, specificLineId) {
  let line = specificLineId ? state.lines.find(l => l.id === specificLineId) : getActiveLine();
  if (!line) line = createNewLine();
  if (line.pointIds[line.pointIds.length - 1] === ptId) return; // 避免连续点击同一点

  line.pointIds.push(ptId);
  renderSingleLineLayer(line); // 仅重绘这一条线，O(1) 级别毫秒响应
  renderLinesList();
  updateStatsUI();
  if (state.overlayLayer) state.overlayLayer.redraw();
}

function undoLastSegment() {
  const line = getActiveLine();
  if (!line || line.pointIds.length === 0) return;
  line.pointIds.pop();
  renderSingleLineLayer(line);
  renderLinesList();
  updateStatsUI();
  if (state.overlayLayer) state.overlayLayer.redraw();
}

function deleteLine(lineId) {
  const layer = state.lineLayerById.get(lineId);
  if (layer && state.linesLayer) state.linesLayer.removeLayer(layer);
  state.lineLayerById.delete(lineId);
  state.lines = state.lines.filter(l => l.id !== lineId);
  if (state.activeLineId === lineId) {
    state.activeLineId = state.lines.length ? state.lines[0].id : null;
  }
  renderLinesList();
  updateStatsUI();
  if (state.overlayLayer) state.overlayLayer.redraw();
}

function calcDist2D(p1, p2) {
  const dx = p2.metricE - p1.metricE;
  const dy = p2.metricN - p1.metricN;
  return Math.hypot(dx, dy);
}

function calcDist3D(p1, p2) {
  const dx = p2.metricE - p1.metricE;
  const dy = p2.metricN - p1.metricN;
  const dz = p2.z - p1.z;
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

function calcLineTotalLengths(line) {
  let d2 = 0, d3 = 0;
  for (let i = 1; i < line.pointIds.length; i++) {
    const p1 = state.pointMap.get(line.pointIds[i - 1]);
    const p2 = state.pointMap.get(line.pointIds[i]);
    if (p1 && p2) {
      d2 += calcDist2D(p1, p2);
      d3 += calcDist3D(p1, p2);
    }
  }
  return { d2, d3 };
}

/* =========================================================================
 * 10. 坐标解析、投影判定与两点 Helmert 校准
 * ========================================================================= */
function detectRawFormat(lines) {
  const sel = document.getElementById('format-select').value;
  if (sel !== 'auto') return sel;

  for (const raw of lines) {
    const t = raw.trim();
    if (!t || t.startsWith('#')) continue;
    const cols = t.split(/[,\t;]/).map(s => s.trim());
    if (cols.length < 3) continue;
    const c1 = parseFloat(cols[1]), c2 = parseFloat(cols[2]), c3 = parseFloat(cols[3]);
    // 南方 DAT：第2列常为空或字符编码，第3、4列为坐标数字
    if (isNaN(c1) && !isNaN(c2) && !isNaN(c3)) return 'south_dat';
    if (!isNaN(c1) && !isNaN(c2) && Math.abs(c1) <= 90 && Math.abs(c2) <= 180) return 'latlon';
    if (!isNaN(c1) && !isNaN(c2)) {
      return c1 > c2 ? 'pnezd' : 'penzd';
    }
  }
  return 'south_dat';
}

// 点的 UTM 分带：优先用 UTM_Zone 列（如 "50N"），否则取界面 utm-zone / utm-hemi 下拉
function resolvePointUtmZone(pt) {
  if (pt && pt.utmZone) {
    const z = parseInt(pt.utmZone, 10);
    if (z >= 1 && z <= 60) return { zone: z, isSouth: /S$/i.test(pt.utmZone) };
  }
  return {
    zone: parseInt(document.getElementById('utm-zone').value, 10) || 50,
    isSouth: document.getElementById('utm-hemi').value === 'S'
  };
}

// sourceIsLatLon 点的权威 WGS84 基准：raw 为度（lon/lat）时直接用；写回后 raw 为 UTM 米值，反算回经纬度
function geoAnchorFromRaw(pt) {
  if (Math.abs(pt.rawE) <= 180 && Math.abs(pt.rawN) <= 90) {
    return { lat: pt.rawN, lon: pt.rawE };
  }
  const { zone, isSouth } = resolvePointUtmZone(pt);
  return utmToLatLon(pt.rawE, pt.rawN, zone, isSouth);
}

function computePointCoords(pt) {
  const swapEN = document.getElementById('swap-en').checked;
  const unitFactor = unitToMeterFactor(document.getElementById('unit-select').value);
  const offE = parseFloat(document.getElementById('offset-e').value) || 0;
  const offN = parseFloat(document.getElementById('offset-n').value) || 0;
  const { zone, isSouth } = resolvePointUtmZone(pt);

  const e0 = swapEN ? pt.rawN : pt.rawE;
  const n0 = swapEN ? pt.rawE : pt.rawN;
  pt.baseE = e0 + offE;
  pt.baseN = n0 + offN;
  pt.metricE = pt.baseE * unitFactor;
  pt.metricN = pt.baseN * unitFactor;

  const h = state.helmert;
  if (pt.sourceIsLatLon) {
    // 权威经纬度由 raw 还原，保证可重复计算；写回后再次校准（basisGeo）时在此基础上微调显示位置
    let cur = geoAnchorFromRaw(pt);
    if (h && h.basisGeo && !h.applied) {
      const m0 = latLonToMercator(cur.lat, cur.lon);
      const mx = h.a * m0.x - h.b * m0.y + h.tx;
      const my = h.b * m0.x + h.a * m0.y + h.ty;
      cur = mercatorToLatLon(mx, my);
    }
    pt.lat = cur.lat;
    pt.lon = cur.lon;
    const utm = latLonToUtm(pt.lat, pt.lon);
    pt.metricE = utm.easting;
    pt.metricN = utm.northing;
    pt.hasGeo = true;
    return;
  }

  // 如果已激活两点 Helmert 校准，直接用四参数映射到 Web Mercator -> WGS84
  if (h && !h.basisGeo) {
    const mx = h.a * pt.baseE - h.b * pt.baseN + h.tx;
    const my = h.b * pt.baseE + h.a * pt.baseN + h.ty;
    const ll = mercatorToLatLon(mx, my);
    pt.lat = ll.lat;
    pt.lon = ll.lon;
    pt.hasGeo = true;
    return;
  }

  // 判断是否为合理的标准 UTM 坐标 (东坐标 100,000 ~ 950,000 米)
  if (pt.metricE >= 100000 && pt.metricE <= 950000 && pt.metricN >= 0 && pt.metricN <= 10000000) {
    const ll = utmToLatLon(pt.metricE, pt.metricN, zone, isSouth);
    pt.lat = ll.lat;
    pt.lon = ll.lon;
    pt.hasGeo = true;
  } else {
    pt.lat = null;
    pt.lon = null;
    pt.hasGeo = false;
  }
}

function reprojectAllPoints() {
  let geoCount = 0;
  for (const pt of state.points) {
    computePointCoords(pt);
    if (pt.hasGeo) geoCount++;
  }
  const shouldLocal = geoCount === 0;
  initMap(shouldLocal, shouldLocal ? 'local' : (state.baseMapType === 'local' ? 'esri' : state.baseMapType));
  renderPointsTable();
}

function startPickCalib(which) {
  if (state.points.length < 2) { alert(t('alert_need_two_points')); return; }
  if (state.mapMode !== 'geo') {
    switchBaseMap('esri');
  }
  state.pickTarget = which;
  document.getElementById('calib-banner').style.display = 'block';
}

function cancelPickCalib() {
  state.pickTarget = null;
  document.getElementById('calib-banner').style.display = 'none';
}

function solveAndApplyHelmert() {
  const ptA = resolveCalibPointInput(document.getElementById('calib-pt-a'));
  const ptB = resolveCalibPointInput(document.getElementById('calib-pt-b'));
  if (!ptA || !ptB || ptA.id === ptB.id) { alert(t('alert_pick_two_controls')); return; }
  if (!state.calibTargetA || !state.calibTargetB) { alert(t('alert_pick_targets')); return; }

  const mA = latLonToMercator(state.calibTargetA.lat, state.calibTargetA.lon);
  const mB = latLonToMercator(state.calibTargetB.lat, state.calibTargetB.lon);

  // 已写回 WGS84 的点（sourceIsLatLon）以当前 WGS84 的 Web Mercator 坐标为基准重新拟合，
  // 这样重复解算是在现有位置上再做一次微调，而不是被 sourceIsLatLon 分支跳过
  const basisGeo = !!(ptA.sourceIsLatLon && ptB.sourceIsLatLon);
  let eA, nA, eB, nB;
  if (basisGeo) {
    const gA = geoAnchorFromRaw(ptA), gB = geoAnchorFromRaw(ptB);
    const mA0 = latLonToMercator(gA.lat, gA.lon), mB0 = latLonToMercator(gB.lat, gB.lon);
    eA = mA0.x; nA = mA0.y; eB = mB0.x; nB = mB0.y;
  } else {
    eA = ptA.baseE; nA = ptA.baseN; eB = ptB.baseE; nB = ptB.baseN;
  }

  const de = eB - eA;
  const dn = nB - nA;
  const d2 = de * de + dn * dn;
  if (d2 < 1e-6) { alert(t('alert_coincident')); return; }

  const dX = mB.x - mA.x;
  const dY = mB.y - mA.y;
  const a = (de * dX + dn * dY) / d2;
  const b = (de * dY - dn * dX) / d2;
  const tx = mA.x - (a * eA - b * nA);
  const ty = mA.y - (b * eA + a * nA);
  const scale = Math.hypot(a, b);
  const rotDeg = Math.atan2(b, a) * 180 / Math.PI;

  state.helmert = { a, b, tx, ty, scale, rotDeg, basisGeo, applied: false };
  updateCalibUI();

  for (const pt of state.points) computePointCoords(pt);
  initMap(false, state.baseMapType === 'local' ? 'esri' : state.baseMapType);
  renderPointsTable();

  // 先让地图与卫星瓦片正常渲染，再用页面内非阻塞确认条询问是否写回（可先平移缩放检查贴合效果）
  showWritebackBanner();
}

function showWritebackBanner() {
  hideHoverCard();
  document.getElementById('writeback-banner').style.display = 'flex';
}

function hideWritebackBanner() {
  const el = document.getElementById('writeback-banner');
  if (el) el.style.display = 'none';
}

function confirmWriteBack(writeBack) {
  hideWritebackBanner();
  if (writeBack) writeBackWgs84Coords();
}

// 将四参数映射得到的 WGS84 经纬度写回：E/N 填 UTM 米制投影，Lat/Lon 保留 WGS84 经纬度
function writeBackWgs84Coords() {
  // 标记四参数已固化进坐标，后续重算不再叠加同一套参数
  if (state.helmert) state.helmert.applied = true;
  for (const pt of state.points) {
    if (!pt.hasGeo) continue;
    const utm = latLonToUtm(pt.lat, pt.lon);
    pt.rawE = Number(utm.easting.toFixed(3));
    pt.rawN = Number(utm.northing.toFixed(3));
    pt.utmZone = `${utm.zone}${utm.isSouth ? 'S' : 'N'}`;
    pt.sourceIsLatLon = true;
    computePointCoords(pt);
  }
  refreshCalibDropdowns();
  renderPointsTable();
  if (state.overlayLayer) state.overlayLayer.redraw();
}

function resetHelmert() {
  state.helmert = null;
  state.calibTargetA = null;
  state.calibTargetB = null;
  state.calibPreview.A = null;
  state.calibPreview.B = null;
  clearCalibOffsetInputs('A');
  clearCalibOffsetInputs('B');
  hideWritebackBanner();
  updateCalibUI();
  reprojectAllPoints();
}

function getCalibTarget(which) { return which === 'A' ? state.calibTargetA : state.calibTargetB; }

function setCalibTarget(which, lat, lon) {
  const tgt = { lat, lon };
  if (which === 'A') state.calibTargetA = tgt; else state.calibTargetB = tgt;
}

// 将经纬度输入框同步为当前 A / B 目标位置（未设置则清空）
function syncCalibInputs() {
  for (const which of ['A', 'B']) {
    const w = which.toLowerCase();
    const latEl = document.getElementById(`calib-${w}-lat`);
    const lonEl = document.getElementById(`calib-${w}-lon`);
    if (!latEl || !lonEl) continue;
    const tgt = getCalibTarget(which);
    latEl.value = tgt ? tgt.lat.toFixed(8) : '';
    lonEl.value = tgt ? tgt.lon.toFixed(8) : '';
  }
}

function clearCalibOffsetInputs(which) {
  const w = which.toLowerCase();
  const de = document.getElementById(`calib-${w}-de`);
  const dn = document.getElementById(`calib-${w}-dn`);
  if (de) de.value = '';
  if (dn) dn.value = '';
}

// 录入 / 粘贴经纬度直接设定 A/B 目标位置（支持在纬度框粘贴 "纬度, 经度"）
function applyCalibLatLon(which) {
  const w = which.toLowerCase();
  const latRaw = document.getElementById(`calib-${w}-lat`).value.trim();
  const lonRaw = document.getElementById(`calib-${w}-lon`).value.trim();
  let latStr = latRaw, lonStr = lonRaw;
  if (!lonStr && /[\s,;，]/.test(latRaw)) {
    const parts = latRaw.split(/[\s,;，]+/).filter(Boolean);
    if (parts.length >= 2) { latStr = parts[0]; lonStr = parts[1]; }
  }
  const lat = Number(latStr), lon = Number(lonStr);
  if (!latStr || !lonStr || !Number.isFinite(lat) || !Number.isFinite(lon) ||
      Math.abs(lat) > 90 || Math.abs(lon) > 180) {
    alert(t('alert_calib_latlon_invalid'));
    return;
  }
  setCalibTarget(which, lat, lon);
  clearCalibOffsetInputs(which);
  updateCalibUI();
  previewCalibTarget(which);
  if (state.overlayLayer) state.overlayLayer.redraw();
}

// 在 WGS84 局部切平面上把 (lat, lon) 按正东 dE / 正北 dN（米）平移
function shiftLatLonByEN(lat, lon, dE, dN) {
  const latRad = lat * Math.PI / 180;
  const sinF = Math.sin(latRad), cosF = Math.cos(latRad);
  const wDen = 1 - E2 * sinF * sinF;
  const N = WGS84_A / Math.sqrt(wDen);                       // 卯酉圈曲率半径
  const M = WGS84_A * (1 - E2) / Math.pow(wDen, 1.5);        // 子午圈曲率半径
  return {
    lat: lat + (dN / M) * 180 / Math.PI,
    lon: lon + (dE / (N * cosF)) * 180 / Math.PI
  };
}

// 由微调输入框（经纬度 + ΔE/ΔN）推算尚未应用的候选目标位置；与已应用目标重合则返回 null
function computeCalibPreview(which) {
  const w = which.toLowerCase();
  const latStr = document.getElementById(`calib-${w}-lat`).value.trim();
  const lonStr = document.getElementById(`calib-${w}-lon`).value.trim();
  const de = parseFloat(document.getElementById(`calib-${w}-de`).value);
  const dn = parseFloat(document.getElementById(`calib-${w}-dn`).value);
  const dE = Number.isFinite(de) ? de : 0;
  const dN = Number.isFinite(dn) ? dn : 0;

  let base = null;
  if (latStr !== '' && lonStr !== '') {
    // 经纬度框有完整输入时以它为准，非法则不显示虚影
    const lat = Number(latStr), lon = Number(lonStr);
    if (!Number.isFinite(lat) || !Number.isFinite(lon) ||
        Math.abs(lat) > 90 || Math.abs(lon) > 180) return null;
    base = { lat, lon };
  }
  if (!base) base = getCalibTarget(which);
  if (!base) return null;

  let cand = base;
  if (dE !== 0 || dN !== 0) {
    const moved = shiftLatLonByEN(base.lat, base.lon, dE, dN);
    if (Number.isFinite(moved.lat) && Number.isFinite(moved.lon) &&
        Math.abs(moved.lat) <= 90 && Math.abs(moved.lon) <= 180) cand = moved;
  }
  const tgt = getCalibTarget(which);
  // 输入框按 8 位小数回填（约 1 mm），与已应用目标的差小于 1 cm 时不画虚影
  if (tgt && Math.abs(cand.lat - tgt.lat) < 1e-7 && Math.abs(cand.lon - tgt.lon) < 1e-7) return null;
  return cand;
}

// 输入框变动时刷新虚影参考点
function previewCalibTarget(which) {
  state.calibPreview[which] = computeCalibPreview(which);
  if (state.overlayLayer) state.overlayLayer.redraw();
}

// 按 ΔE / ΔN（米）在 WGS84 局部切平面上平移 A/B 目标位置
function nudgeCalibTarget(which) {
  const tgt = getCalibTarget(which);
  if (!tgt) { alert(t('alert_calib_offset_need_target')); return; }
  const w = which.toLowerCase();
  const de = parseFloat(document.getElementById(`calib-${w}-de`).value);
  const dn = parseFloat(document.getElementById(`calib-${w}-dn`).value);
  const dE = Number.isFinite(de) ? de : 0;
  const dN = Number.isFinite(dn) ? dn : 0;
  if (dE === 0 && dN === 0) return;

  const moved = shiftLatLonByEN(tgt.lat, tgt.lon, dE, dN);
  if (!Number.isFinite(moved.lat) || !Number.isFinite(moved.lon) ||
      Math.abs(moved.lat) > 90 || Math.abs(moved.lon) > 180) {
    alert(t('alert_calib_latlon_invalid'));
    return;
  }
  setCalibTarget(which, moved.lat, moved.lon);
  clearCalibOffsetInputs(which);
  updateCalibUI();
  previewCalibTarget(which);
  if (state.overlayLayer) state.overlayLayer.redraw();
}

function updateCalibUI() {
  const a = state.calibTargetA, b = state.calibTargetB;
  document.getElementById('calib-a-info').textContent = a
    ? t('calib_info_a', { lat: a.lat.toFixed(8), lon: a.lon.toFixed(8) })
    : t('calib_a_none');
  document.getElementById('calib-b-info').textContent = b
    ? t('calib_info_b', { lat: b.lat.toFixed(8), lon: b.lon.toFixed(8) })
    : t('calib_b_none');
  syncCalibInputs();
  document.getElementById('helmert-status').textContent = state.helmert
    ? t('helmert_solved', { rot: state.helmert.rotDeg.toFixed(2), scale: state.helmert.scale.toFixed(4) })
    : t('helmert_none');
}

/* =========================================================================
 * 11. 数据导入模块 (文本 / DAT / CSV / GeoJSON / Excel 双表回导)
 * ========================================================================= */
function clearProject() {
  state.points = [];
  state.pointMap.clear();
  state.lines = [];
  state.activeLineId = null;
  state.selectedPointId = null;
  state.snappedPoint = null;
  state.helmert = null;
  state.calibPreview.A = null;
  state.calibPreview.B = null;
  hideWritebackBanner();
  clearSelectedPoint();
  renderAllPointsAndLines();
  renderPointsTable();
  renderLinesList();
  refreshCalibDropdowns();
}

function parseCSVLine(line) {
  const res = [];
  let cur = '', inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQ && line[i + 1] === '"') { cur += '"'; i++; }
      else inQ = !inQ;
    } else if (ch === ',' && !inQ) {
      res.push(cur.trim()); cur = '';
    } else {
      cur += ch;
    }
  }
  res.push(cur.trim());
  return res;
}

function importFromTextarea() {
  const text = document.getElementById('raw-input').value.trim();
  if (!text) return;
  const append = document.getElementById('append-mode').checked;
  if (!append) clearProject();

  const rawLines = text.split(/\r?\n/);
  const fmt = detectRawFormat(rawLines);
  const newPoints = [];

  for (let idx = 0; idx < rawLines.length; idx++) {
    const line = rawLines[idx].trim();
    if (!line || line.startsWith('#')) continue;
    // 跳过表头行
    if (idx === 0 && /点名|Name|Easting|Northing|Lat|From_Point/i.test(line)) continue;

    const cols = line.includes(',') ? parseCSVLine(line) : line.split(/\s+/);
    if (cols.length < 3) continue;

    let name = '', desc = '', rawE = 0, rawN = 0, z = 0, lat = null, lon = null, sourceIsLatLon = false;
    if (fmt === 'south_dat') {
      name = cols[0] || `P${state.points.length + newPoints.length + 1}`;
      desc = cols[1] || '';
      rawE = parseFloat(cols[2]);
      rawN = parseFloat(cols[3]);
      z = parseFloat(cols[4]) || 0;
    } else if (fmt === 'pnezd') {
      name = cols[0]; rawN = parseFloat(cols[1]); rawE = parseFloat(cols[2]); z = parseFloat(cols[3]) || 0; desc = cols[4] || '';
    } else if (fmt === 'penzd') {
      name = cols[0]; rawE = parseFloat(cols[1]); rawN = parseFloat(cols[2]); z = parseFloat(cols[3]) || 0; desc = cols[4] || '';
    } else if (fmt === 'latlon') {
      name = cols[0]; lat = parseFloat(cols[1]); lon = parseFloat(cols[2]); z = parseFloat(cols[3]) || 0; desc = cols[4] || '';
      rawE = lon; rawN = lat; sourceIsLatLon = true;
    }

    if (isNaN(rawE) || isNaN(rawN)) continue;
    const pt = { id: nextUid('P'), name, desc, rawE, rawN, z, baseE: rawE, baseN: rawN, metricE: rawE, metricN: rawN, lat, lon, sourceIsLatLon, hasGeo: false };
    computePointCoords(pt);
    newPoints.push(pt);
  }

  addPointsBatch(newPoints);
}

function addPointsBatch(newPoints) {
  for (const pt of newPoints) {
    state.points.push(pt);
    state.pointMap.set(pt.id, pt);
  }
  const hasGeo = state.points.some(p => p.hasGeo);
  initMap(!hasGeo, hasGeo ? (state.baseMapType === 'local' ? 'esri' : state.baseMapType) : 'local');
  state.page = 1;
  renderPointsTable();
  renderLinesList();
  refreshCalibDropdowns();
}

function handleFileInput(e) {
  const file = e.target.files[0];
  if (!file) return;
  const ext = file.name.split('.').pop().toLowerCase();
  const append = document.getElementById('append-mode').checked;

  if (ext === 'xlsx' || ext === 'xls') {
    if (typeof XLSX === 'undefined') { alert(t('alert_sheetjs_read')); return; }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const wb = XLSX.read(ev.target.result, { type: 'array' });
      importExcelWorkbook(wb, append);
    };
    reader.readAsArrayBuffer(file);
  } else {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const txt = ev.target.result;
      if (ext === 'geojson' || ext === 'json') {
        importGeoJSONObject(JSON.parse(txt), append);
      } else if (txt.includes('From_Point') && txt.includes('To_Point')) {
        importFromToCSVText(txt, append);
      } else {
        document.getElementById('raw-input').value = txt;
        importFromTextarea();
      }
    };
    reader.readAsText(file, 'utf-8');
  }
  e.target.value = '';
}

function importGeoJSONObject(obj, append) {
  if (!append) clearProject();
  const nameToId = new Map(state.points.map(p => [p.name, p.id]));
  const newPts = [];
  const lineFeatures = [];

  for (const f of (obj.features || [])) {
    if (!f.geometry) continue;
    const p = f.properties || {};
    if (f.geometry.type === 'Point') {
      const [lon, lat, z0] = f.geometry.coordinates;
      // GeoJSON 几何坐标即 WGS84，作为经纬度点导入（避免 rawE/rawN 被当作局部/UTM 重算而丢失位置）
      const pt = {
        id: nextUid('P'),
        name: p.name || `P${state.points.length + newPts.length + 1}`,
        desc: p.desc || '',
        rawE: lon, rawN: lat,
        z: p.z !== undefined ? Number(p.z) : (z0 || 0),
        lat, lon, sourceIsLatLon: true, hasGeo: true
      };
      computePointCoords(pt);
      newPts.push(pt);
      nameToId.set(pt.name, pt.id);
    } else if (f.geometry.type === 'LineString') {
      lineFeatures.push(f);
    }
  }
  for (const pt of newPts) { state.points.push(pt); state.pointMap.set(pt.id, pt); }

  for (const lf of lineFeatures) {
    const p = lf.properties || {};
    const names = p.pointNames || [];
    const pids = names.map(n => nameToId.get(n)).filter(Boolean);
    if (pids.length >= 2) {
      state.lines.push({ id: nextUid('L'), name: p.name || `Line_${state.lines.length + 1}`, pointIds: pids });
    }
  }
  const hasGeo = state.points.some(pt => pt.hasGeo);
  initMap(!hasGeo, hasGeo ? 'esri' : 'local');
  renderPointsTable(); renderLinesList(); refreshCalibDropdowns();
}

function importExcelWorkbook(wb, append) {
  if (!append) clearProject();
  const ptSheet = wb.Sheets['Points'] || wb.Sheets[wb.SheetNames[0]];
  const lineSheet = wb.Sheets['From-To_Lines'];

  const nameToId = new Map(state.points.map(p => [p.name, p.id]));
  if (ptSheet) {
    const rows = XLSX.utils.sheet_to_json(ptSheet);
    for (const r of rows) {
      const name = String(r.Name ?? r.点名 ?? '');
      if (!name) continue;
      // Lat/Lon 列是 WGS84 权威值；若缺失，但 E_Local/N_Local 本身落在经纬度范围（写回后的度值），也按 WGS84 导入
      const latNum = r.Lat != null && r.Lat !== '' ? Number(r.Lat) : NaN;
      const lonNum = r.Lon != null && r.Lon !== '' ? Number(r.Lon) : NaN;
      let rawE = Number(r.E_Local ?? r.E ?? 0);
      let rawN = Number(r.N_Local ?? r.N ?? 0);
      if (!Number.isFinite(rawE)) rawE = 0;
      if (!Number.isFinite(rawN)) rawN = 0;
      const hasLatLon = Number.isFinite(latNum) && Number.isFinite(lonNum) &&
        Math.abs(latNum) <= 90 && Math.abs(lonNum) <= 180;
      const eDeg = Math.abs(rawE) <= 180 && Math.abs(rawN) <= 90 &&
        (Math.abs(rawE % 1) > 1e-9 || Math.abs(rawN % 1) > 1e-9);
      let useLatLon = false, finalLat = null, finalLon = null;
      if (hasLatLon) {
        useLatLon = true; finalLat = latNum; finalLon = lonNum; rawE = lonNum; rawN = latNum;
      } else if (eDeg) {
        useLatLon = true; finalLat = rawN; finalLon = rawE;
      }
      const pt = {
        id: nextUid('P'), name, desc: String(r.Desc ?? r.编码 ?? ''),
        rawE, rawN, z: Number(r.Z_m ?? r.Z ?? 0) || 0,
        lat: finalLat,
        lon: finalLon,
        utmZone: r.UTM_Zone != null ? String(r.UTM_Zone).trim() : '',
        sourceIsLatLon: useLatLon, hasGeo: false
      };
      computePointCoords(pt);
      state.points.push(pt); state.pointMap.set(pt.id, pt);
      nameToId.set(pt.name, pt.id);
    }
  }
  if (lineSheet) {
    rebuildLinesFromSegments(XLSX.utils.sheet_to_json(lineSheet), nameToId);
  }
  const hasGeo = state.points.some(pt => pt.hasGeo);
  initMap(!hasGeo, hasGeo ? 'esri' : 'local');
  renderPointsTable(); renderLinesList(); refreshCalibDropdowns();
}

function importFromToCSVText(txt, append) {
  if (!append) clearProject();
  const lines = txt.trim().split(/\r?\n/);
  const headers = parseCSVLine(lines[0]);
  const rows = [];
  for (let i = 1; i < lines.length; i++) {
    if (!lines[i].trim()) continue;
    const vals = parseCSVLine(lines[i]);
    const obj = {};
    headers.forEach((h, idx) => obj[h] = vals[idx]);
    rows.push(obj);
  }
  const nameToId = new Map(state.points.map(p => [p.name, p.id]));
  // 若点缺失则从起止坐标补全点
  for (const r of rows) {
    if (r.From_Point && !nameToId.has(r.From_Point)) {
      const pt = { id: nextUid('P'), name: r.From_Point, desc: '', rawE: Number(r.From_E) || 0, rawN: Number(r.From_N) || 0, z: Number(r.From_Z) || 0, hasGeo: false };
      computePointCoords(pt); state.points.push(pt); state.pointMap.set(pt.id, pt); nameToId.set(pt.name, pt.id);
    }
    if (r.To_Point && !nameToId.has(r.To_Point)) {
      const pt = { id: nextUid('P'), name: r.To_Point, desc: '', rawE: Number(r.To_E) || 0, rawN: Number(r.To_N) || 0, z: Number(r.To_Z) || 0, hasGeo: false };
      computePointCoords(pt); state.points.push(pt); state.pointMap.set(pt.id, pt); nameToId.set(pt.name, pt.id);
    }
  }
  rebuildLinesFromSegments(rows, nameToId);
  const hasGeo = state.points.some(pt => pt.hasGeo);
  initMap(!hasGeo, hasGeo ? 'esri' : 'local');
  renderPointsTable(); renderLinesList(); refreshCalibDropdowns();
}

function rebuildLinesFromSegments(rows, nameToId) {
  const byName = new Map();
  for (const r of rows) {
    const ln = r.Line_Name || 'Line_1';
    if (!byName.has(ln)) byName.set(ln, []);
    byName.get(ln).push(r);
  }
  for (const [ln, segs] of byName.entries()) {
    segs.sort((a, b) => (Number(a.Seg_Index) || 0) - (Number(b.Seg_Index) || 0));
    const pids = [];
    for (const s of segs) {
      const fId = nameToId.get(s.From_Point), tId = nameToId.get(s.To_Point);
      if (fId && (pids.length === 0 || pids[pids.length - 1] !== fId)) pids.push(fId);
      if (tId) pids.push(tId);
    }
    if (pids.length >= 2) {
      state.lines.push({ id: nextUid('L'), name: ln, pointIds: pids });
    }
  }
}

/* =========================================================================
 * 12. 点表分页、线表与 UI 渲染
 * ========================================================================= */
function onSearchPoints() {
  state.searchQuery = document.getElementById('pt-search').value.trim().toLowerCase();
  state.page = 1;
  renderPointsTable();
}

function changePage(delta) {
  const filtered = getFilteredPoints();
  const totalPages = Math.max(1, Math.ceil(filtered.length / state.pageSize));
  state.page = Math.max(1, Math.min(totalPages, state.page + delta));
  renderPointsTable();
}

function getFilteredPoints() {
  if (!state.searchQuery) return state.points;
  return state.points.filter(p =>
    p.name.toLowerCase().includes(state.searchQuery) ||
    p.desc.toLowerCase().includes(state.searchQuery)
  );
}

function renderPointsTable() {
  const tbody = document.getElementById('points-tbody');
  const filtered = getFilteredPoints();
  const totalPages = Math.max(1, Math.ceil(filtered.length / state.pageSize));
  state.page = Math.min(state.page, totalPages);

  const start = (state.page - 1) * state.pageSize;
  const slice = filtered.slice(start, start + state.pageSize);
  document.getElementById('pt-page-info').textContent = t('page_info', { n: filtered.length, page: state.page, pages: totalPages });

  tbody.innerHTML = slice.map(pt => {
    const en = displayMetricEN(pt);
    return `
    <tr class="pt-row ${state.selectedPointId === pt.id ? 'selected' : ''}" onclick="focusPointOnMap('${pt.id}')">
      <td><input class="inline-input" value="${escapeAttr(pt.name)}" onchange="updatePointField('${pt.id}', 'name', this.value)" onclick="event.stopPropagation()" /></td>
      <td><input class="inline-input" value="${escapeAttr(pt.desc)}" onchange="updatePointField('${pt.id}', 'desc', this.value)" onclick="event.stopPropagation()" /></td>
      <td>${en.e.toFixed(2)}</td>
      <td>${en.n.toFixed(2)}</td>
      <td>${pt.z.toFixed(2)}</td>
      <td><button class="sm danger" onclick="event.stopPropagation(); deletePointById('${pt.id}')">${t('btn_delete_short')}</button></td>
    </tr>
  `;
  }).join('');
}

function focusPointOnMap(ptId) {
  const pt = state.pointMap.get(ptId);
  const ll = getPointLatLng(pt);
  if (!ll || !state.map) return;
  selectPoint(ptId);
  state.map.panTo(ll);
}

function updatePointField(ptId, field, val) {
  const pt = state.pointMap.get(ptId);
  if (!pt) return;
  pt[field] = val.trim();
  if (state.overlayLayer) state.overlayLayer.redraw();
  refreshCalibDropdowns();
}

function deletePointById(ptId) {
  const marker = state.markerById.get(ptId);
  if (marker && state.pointsLayer) state.pointsLayer.removeLayer(marker);
  state.markerById.delete(ptId);
  state.pointMap.delete(ptId);
  state.points = state.points.filter(p => p.id !== ptId);

  for (const line of state.lines) {
    const before = line.pointIds.length;
    line.pointIds = line.pointIds.filter(id => id !== ptId);
    if (line.pointIds.length !== before) renderSingleLineLayer(line);
  }
  rebuildViewportCache();
  renderPointsTable();
  renderLinesList();
  updateStatsUI();
  if (state.overlayLayer) state.overlayLayer.redraw();
}

function renderLinesList() {
  const el = document.getElementById('lines-list');
  if (state.lines.length === 0) {
    el.innerHTML = `<div class="muted-note">${t('lines_empty')}</div>`;
    return;
  }
  el.innerHTML = state.lines.map(line => {
    const { d2, d3 } = calcLineTotalLengths(line);
    const segs = Math.max(0, line.pointIds.length - 1);
    return `
      <div class="line-item ${line.id === state.activeLineId ? 'active' : ''}" onclick="setActiveLine('${line.id}')">
        <div class="row">
          <input class="inline-input" style="font-weight:700; color:#38bdf8;" value="${escapeAttr(line.name)}"
            onchange="renameLine('${line.id}', this.value)" onclick="event.stopPropagation()" />
          <button class="sm danger" style="flex:0;" onclick="event.stopPropagation(); deleteLine('${line.id}')">${t('btn_delete_short')}</button>
        </div>
        <div class="muted-note">${t('line_meta', { segs: segs, d2: d2.toFixed(3), d3: d3.toFixed(3) })}</div>
      </div>
    `;
  }).join('');
}

function renameLine(lineId, val) {
  const l = state.lines.find(x => x.id === lineId);
  if (l && val.trim()) l.name = val.trim();
}

function calibCoordText(p) {
  const fmt = v => (Math.abs(v) < 1000 ? Number(v).toFixed(6) : Number(v).toFixed(2));
  return `${fmt(p.rawE)}, ${fmt(p.rawN)}`;
}

// 解析校准点输入框：支持完整点名、点名大小写不敏感、点 id；空或无效返回 null
function resolveCalibPointInput(input) {
  if (!input) return null;
  const raw = input.value.trim();
  if (!raw) return null;
  const selected = state.pointMap.get(input.dataset.ptId);
  if (selected && (selected.name || selected.id) === raw) return selected;
  const byName = state.points.find(p => (p.name || '') === raw);
  if (byName) return byName;
  const byId = state.pointMap.get(raw);
  if (byId) return byId;
  const low = raw.toLowerCase();
  return state.points.find(p => (p.name || '').toLowerCase() === low) || null;
}

function onCalibPointInput(which) {
  const { input } = calibComboEls(which);
  const pt = resolveCalibPointInput(input);
  input.dataset.ptId = pt ? pt.id : '';
  renderCalibCombo(which, input.value);
}

function setCalibInput(input, pt) {
  if (!pt) { input.value = ''; input.dataset.ptId = ''; return; }
  input.value = pt.name || pt.id;
  input.dataset.ptId = pt.id;
}

/* ---- 校准选点自动补全（自定义下拉，避免原生 datalist 上千 option 卡顿） ---- */
const CALIB_COMBO_MAX = 40;
const calibCombo = { items: { A: [], B: [] }, active: { A: -1, B: -1 } };

function calibComboEls(which) {
  const key = which === 'A' ? 'a' : 'b';
  return {
    input: document.getElementById('calib-pt-' + key),
    list: document.getElementById('calib-pt-' + key + '-list')
  };
}

function currentCalibPoint(input) {
  return state.pointMap.get(input.dataset.ptId) || resolveCalibPointInput(input);
}

// 按点名子串过滤（忽略大小写），前缀匹配优先；最多返回 CALIB_COMBO_MAX 条
function filterCalibPoints(query) {
  const q = query.trim().toLowerCase();
  if (!q) {
    return { items: state.points.slice(0, CALIB_COMBO_MAX), total: state.points.length };
  }
  const prefix = [], rest = [];
  for (const p of state.points) {
    const idx = (p.name || '').toLowerCase().indexOf(q);
    if (idx === 0) prefix.push(p);
    else if (idx > 0) rest.push(p);
  }
  const all = prefix.concat(rest);
  return { items: all.slice(0, CALIB_COMBO_MAX), total: all.length };
}

function renderCalibCombo(which, query) {
  const { input, list } = calibComboEls(which);
  const { items, total } = filterCalibPoints(query);
  calibCombo.items[which] = items;
  calibCombo.active[which] = -1;
  let html = items.map((p, i) =>
    `<div class="combo-item" onmousedown="pickCalibCombo('${which}', ${i}, event)">` +
      `<span class="combo-name">${escapeHtml(p.name || p.id)}</span>` +
      `<span class="combo-coord">${escapeHtml(calibCoordText(p))}</span>` +
    `</div>`
  ).join('');
  if (!items.length) html = `<div class="combo-empty">${escapeHtml(t('calib_no_match'))}</div>`;
  else if (total > items.length) html += `<div class="combo-more">${escapeHtml(t('calib_more_matches', { n: total - items.length }))}</div>`;
  list.innerHTML = html;
  list.style.display = 'block';
  if (input) list.scrollTop = 0;
}

function openCalibCombo(which) {
  const { input } = calibComboEls(which);
  const pt = state.pointMap.get(input.dataset.ptId);
  const raw = input.value.trim();
  input.select();
  renderCalibCombo(which, (pt && raw === (pt.name || pt.id)) || raw === '' ? '' : raw);
}

function closeCalibCombo(which) {
  const { list } = calibComboEls(which);
  if (!list) return;
  list.style.display = 'none';
  calibCombo.active[which] = -1;
}

function pickCalibCombo(which, idx, e) {
  if (e) e.preventDefault();
  const pt = calibCombo.items[which][idx];
  if (!pt) return;
  setCalibInput(calibComboEls(which).input, pt);
  closeCalibCombo(which);
}

function onCalibKeyDown(e, which) {
  const { input, list } = calibComboEls(which);
  const open = list.style.display === 'block';
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    if (!open) { renderCalibCombo(which, input.value); return; }
    const els = Array.from(list.querySelectorAll('.combo-item'));
    if (!els.length) return;
    let idx = calibCombo.active[which];
    if (e.key === 'ArrowDown') idx = (idx + 1) % els.length;
    else idx = idx <= 0 ? els.length - 1 : idx - 1;
    calibCombo.active[which] = idx;
    els.forEach((el, i) => el.classList.toggle('active', i === idx));
    els[idx].scrollIntoView({ block: 'nearest' });
  } else if (e.key === 'Enter') {
    const idx = calibCombo.active[which];
    if (open && idx >= 0) { e.preventDefault(); pickCalibCombo(which, idx); }
    else { closeCalibCombo(which); input.blur(); }
  } else if (e.key === 'Escape') {
    if (open) { e.preventDefault(); closeCalibCombo(which); }
  }
}

function refreshCalibDropdowns() {
  const inpA = calibComboEls('A').input;
  const inpB = calibComboEls('B').input;
  const prevA = currentCalibPoint(inpA);
  const prevB = currentCalibPoint(inpB);
  closeCalibCombo('A');
  closeCalibCombo('B');

  const pickA = prevA || state.points[0] || null;
  const pickB = prevB || (state.points.length >= 2 ? state.points[Math.min(state.points.length - 1, 7)] : null);
  setCalibInput(inpA, pickA);
  setCalibInput(inpB, pickB);
}

function updateStatsUI() {
  document.getElementById('stats-badge').textContent = t('stats_badge', { points: state.points.length, lines: state.lines.length });
}

function switchTab(tabId, btn) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById(tabId).classList.add('active');
}

/* =========================================================================
 * 13. 导出模块 (Excel 双表 / From-To CSV / 点位表 CSV / DXF / KML / GeoJSON)
 * ========================================================================= */
function buildFromToRows() {
  const keepRaw = document.getElementById('keep-raw-export').checked;
  const rows = [];
  for (const line of state.lines) {
    for (let i = 1; i < line.pointIds.length; i++) {
      const p1 = state.pointMap.get(line.pointIds[i - 1]);
      const p2 = state.pointMap.get(line.pointIds[i]);
      if (!p1 || !p2) continue;
      const e1 = keepRaw ? p1.rawE : p1.metricE, n1 = keepRaw ? p1.rawN : p1.metricN;
      const e2 = keepRaw ? p2.rawE : p2.metricE, n2 = keepRaw ? p2.rawN : p2.metricN;
      const wktLocal = `LINESTRING(${e1.toFixed(3)} ${n1.toFixed(3)} ${p1.z.toFixed(3)}, ${e2.toFixed(3)} ${n2.toFixed(3)} ${p2.z.toFixed(3)})`;
      const wktWgs = (p1.hasGeo && p2.hasGeo)
        ? `LINESTRING(${p1.lon.toFixed(7)} ${p1.lat.toFixed(7)}, ${p2.lon.toFixed(7)} ${p2.lat.toFixed(7)})`
        : '';
      rows.push({
        Line_Name: line.name, Seg_Index: i,
        From_Point: p1.name, To_Point: p2.name,
        From_E: Number(e1.toFixed(3)), From_N: Number(n1.toFixed(3)), From_Z: Number(p1.z.toFixed(3)),
        To_E: Number(e2.toFixed(3)), To_N: Number(n2.toFixed(3)), To_Z: Number(p2.z.toFixed(3)),
        Length_2D_m: Number(calcDist2D(p1, p2).toFixed(3)),
        Length_3D_m: Number(calcDist3D(p1, p2).toFixed(3)),
        WKT_Local: wktLocal, WKT_WGS84: wktWgs
      });
    }
  }
  return rows;
}

// 点的 WGS84 经纬度 → UTM 米制投影（按经度自动选带、按纬度定南北半球，不依赖界面 utm-zone 下拉）
function pointMetricUtm(p) {
  if (!p.hasGeo || p.lat == null || p.lon == null) return null;
  if (!Number.isFinite(p.lat) || !Number.isFinite(p.lon)) return null;
  return latLonToUtm(p.lat, p.lon);
}

function buildPointExportRows() {
  const keepRaw = document.getElementById('keep-raw-export').checked;
  return state.points.map(p => {
    // E_Local/N_Local 固定为米制投影：有 WGS84 的点输出 UTM 东/北坐标，纯局部点退回本地米值
    const utm = pointMetricUtm(p);
    const rawDec = p.sourceIsLatLon ? 7 : 3;
    const row = {
      Name: p.name, Desc: p.desc,
      E_Local: Number((utm ? utm.easting : p.metricE).toFixed(3)),
      N_Local: Number((utm ? utm.northing : p.metricN).toFixed(3)),
      Z_m: Number(p.z.toFixed(3)),
      Lat: p.hasGeo ? Number(p.lat.toFixed(7)) : '',
      Lon: p.hasGeo ? Number(p.lon.toFixed(7)) : '',
      UTM_Zone: utm ? `${utm.zone}${utm.isSouth ? 'S' : 'N'}` : ''
    };
    if (keepRaw) {
      row.Raw_E = Number(p.rawE.toFixed(rawDec));
      row.Raw_N = Number(p.rawN.toFixed(rawDec));
    }
    return row;
  });
}

function exportExcelWorkbook() {
  if (typeof XLSX === 'undefined') { alert(t('alert_sheetjs_xlsx')); return; }
  const wb = XLSX.utils.book_new();
  const wsPts = XLSX.utils.json_to_sheet(buildPointExportRows());
  const wsLines = XLSX.utils.json_to_sheet(buildFromToRows());
  XLSX.utils.book_append_sheet(wb, wsPts, 'Points');
  XLSX.utils.book_append_sheet(wb, wsLines, 'From-To_Lines');
  XLSX.writeFile(wb, 'fieldplotter_gis_project.xlsx');
}

function rowsToCSV(rows) {
  if (rows.length === 0) return '';
  const headers = Object.keys(rows[0]);
  const esc = v => {
    const s = String(v ?? '');
    return /[,"\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return '\uFEFF' + [headers.join(','), ...rows.map(r => headers.map(h => esc(r[h])).join(','))].join('\r\n');
}

function exportFromToCSV() {
  const rows = buildFromToRows();
  if (!rows.length) { alert(t('alert_no_lines')); return; }
  downloadText(rowsToCSV(rows), 'from_to_lines_topology.csv', 'text/csv;charset=utf-8');
}

function exportPointsCSV() {
  const rows = buildPointExportRows();
  if (!rows.length) return;
  downloadText(rowsToCSV(rows), 'survey_points.csv', 'text/csv;charset=utf-8');
}

function exportGeoJSON() {
  const features = [];
  for (const p of state.points) {
    const coords = p.hasGeo ? [p.lon, p.lat, p.z] : [p.rawE, p.rawN, p.z];
    features.push({
      type: 'Feature',
      geometry: { type: 'Point', coordinates: coords },
      properties: { type: 'point', name: p.name, desc: p.desc, rawE: p.rawE, rawN: p.rawN, z: p.z }
    });
  }
  for (const l of state.lines) {
    const pts = l.pointIds.map(id => state.pointMap.get(id)).filter(Boolean);
    if (pts.length < 2) continue;
    features.push({
      type: 'Feature',
      geometry: {
        type: 'LineString',
        coordinates: pts.map(p => p.hasGeo ? [p.lon, p.lat, p.z] : [p.rawE, p.rawN, p.z])
      },
      properties: { type: 'line', name: l.name, pointNames: pts.map(p => p.name) }
    });
  }
  downloadText(JSON.stringify({ type: 'FeatureCollection', features }, null, 2), 'fieldplotter_project.geojson', 'application/json');
}

function exportKML() {
  const geoPts = state.points.filter(p => p.hasGeo);
  if (!geoPts.length) { alert(t('alert_no_geo_kml')); return; }
  let body = '';
  for (const p of geoPts) {
    body += `<Placemark><name>${escapeXml(p.name)}</name><description>${escapeXml(p.desc)}</description><Point><coordinates>${p.lon},${p.lat},${p.z}</coordinates></Point></Placemark>\n`;
  }
  for (const l of state.lines) {
    const coords = l.pointIds.map(id => state.pointMap.get(id)).filter(p => p && p.hasGeo).map(p => `${p.lon},${p.lat},${p.z}`).join(' ');
    if (coords) {
      body += `<Placemark><name>${escapeXml(l.name)}</name><LineString><coordinates>${coords}</coordinates></LineString></Placemark>\n`;
    }
  }
  const kml = `<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2"><Document>\n${body}</Document></kml>`;
  downloadText(kml, 'survey_export.kml', 'application/vnd.google-earth.kml+xml');
}

function exportDXF() {
  if (!state.points.length) return;
  const keepRaw = document.getElementById('keep-raw-export').checked;
  const out = ['0', 'SECTION', '2', 'ENTITIES'];

  for (const p of state.points) {
    const x = (keepRaw ? p.rawE : p.metricE).toFixed(4);
    const y = (keepRaw ? p.rawN : p.metricN).toFixed(4);
    const z = p.z.toFixed(4);
    out.push('0', 'POINT', '8', 'SURVEY_POINTS', '10', x, '20', y, '30', z);
    out.push('0', 'TEXT', '8', 'SURVEY_LABELS', '10', x, '20', y, '30', z, '40', '0.6', '1', p.name);
  }
  for (const l of state.lines) {
    const layerName = l.name.replace(/[^\w\-]/g, '_') || 'SURVEY_LINES';
    for (let i = 1; i < l.pointIds.length; i++) {
      const p1 = state.pointMap.get(l.pointIds[i - 1]);
      const p2 = state.pointMap.get(l.pointIds[i]);
      if (!p1 || !p2) continue;
      const x1 = (keepRaw ? p1.rawE : p1.metricE).toFixed(4), y1 = (keepRaw ? p1.rawN : p1.metricN).toFixed(4);
      const x2 = (keepRaw ? p2.rawE : p2.metricE).toFixed(4), y2 = (keepRaw ? p2.rawN : p2.metricN).toFixed(4);
      out.push('0', 'LINE', '8', layerName, '10', x1, '20', y1, '30', p1.z.toFixed(4), '11', x2, '21', y2, '31', p2.z.toFixed(4));
    }
  }
  out.push('0', 'ENDSEC', '0', 'EOF');
  downloadText(out.join('\r\n'), 'survey_cad_export.dxf', 'application/dxf');
}

function downloadText(content, filename, mime) {
  const blob = new Blob([content], { type: mime });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

/* =========================================================================
 * 14. 内置演示数据集 (20 点 WGS84 演示、Austin 30 点 UTM、3000 点压测)
 * ========================================================================= */
function loadSample(type) {
  document.getElementById('append-mode').checked = false;
  if (type === 'wgs84_20') {
    // 20 点 WGS84 经纬度演示数据（地块边界 / 中线 / 电力线 / 控制点），加载后自动连好线并定位到卫星图
    document.getElementById('format-select').value = 'latlon';
    document.getElementById('unit-select').value = 'm';
    document.getElementById('utm-zone').value = 13;
    document.getElementById('utm-hemi').value = 'N';
    document.getElementById('raw-input').value =
`B1,40.01480,-105.27050,1652.4,Boundary
B2,40.01495,-105.26970,1652.9,Boundary
B3,40.01480,-105.26890,1651.8,Boundary
B4,40.01440,-105.26890,1651.2,Boundary
B5,40.01400,-105.26890,1650.7,Boundary
B6,40.01385,-105.26970,1650.4,Boundary
B7,40.01400,-105.27050,1650.9,Boundary
B8,40.01440,-105.27050,1651.6,Boundary
CL1,40.01440,-105.27040,1651.5,Centerline
CL2,40.01442,-105.27010,1651.7,Centerline
CL3,40.01443,-105.26980,1652.0,Centerline
CL4,40.01445,-105.26950,1652.2,Centerline
CL5,40.01446,-105.26920,1652.0,Centerline
PWR1,40.01472,-105.27030,1652.6,PowerPole
PWR2,40.01474,-105.26995,1652.8,PowerPole
PWR3,40.01476,-105.26960,1653.0,PowerPole
PWR4,40.01478,-105.26925,1653.1,PowerPole
CP1,40.01482,-105.27042,1652.9,Control
CP2,40.01485,-105.26910,1653.2,Control
BM1,40.01410,-105.27000,1651.1,Benchmark`;
    importFromTextarea();
    const idByName = new Map(state.points.map(p => [p.name, p.id]));
    const addLine = (name, names, closeLoop) => {
      const pointIds = names.map(n => idByName.get(n)).filter(Boolean);
      if (closeLoop && pointIds.length) pointIds.push(pointIds[0]);
      state.lines.push({ id: nextUid('L'), name, pointIds });
    };
    addLine('Boundary', ['B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'B7', 'B8'], true);
    addLine('Centerline', ['CL1', 'CL2', 'CL3', 'CL4', 'CL5'], false);
    addLine('PowerLine', ['PWR1', 'PWR2', 'PWR3', 'PWR4'], false);
    state.activeLineId = state.lines.length ? state.lines[0].id : null;
    renderAllPointsAndLines();
    renderLinesList();
    refreshCalibDropdowns();
  } else if (type === 'austin30') {
    document.getElementById('format-select').value = 'pnezd';
    document.getElementById('unit-select').value = 'm';
    document.getElementById('utm-zone').value = 14;
    document.getElementById('utm-hemi').value = 'N';
    document.getElementById('raw-input').value =
`CP1,3349120.5,621120.4,152.3,Control
CP2,3349450.2,621680.8,154.1,Control
CP3,3348900.1,622100.3,150.8,Control
CP4,3349820.7,621350.9,156.2,Control
CL1,3349210.0,621200.0,151.9,Centerline
CL2,3349245.5,621265.2,152.1,Centerline
CL3,3349280.8,621330.6,152.4,Centerline
CL4,3349318.2,621395.0,152.8,Centerline
CL5,3349355.9,621460.5,153.2,Centerline
CL6,3349392.4,621525.8,153.5,Centerline
CL7,3349430.1,621590.1,153.9,Centerline
CL8,3349468.7,621655.4,154.3,Centerline
BND1,3349050.0,621150.0,151.0,Boundary
BND2,3349050.0,621750.0,152.5,Boundary
BND3,3349550.0,621750.0,155.0,Boundary
BND4,3349550.0,621450.0,154.6,Boundary
BND5,3349650.0,621250.0,155.4,Boundary
BND6,3349350.0,621150.0,152.9,Boundary
PWR1,3349180.0,621240.0,152.0,PowerPole
PWR2,3349230.0,621340.0,152.3,PowerPole
PWR3,3349280.0,621440.0,152.9,PowerPole
PWR4,3349330.0,621540.0,153.4,PowerPole
PWR5,3349380.0,621640.0,154.0,PowerPole
PWR6,3349430.0,621740.0,154.5,PowerPole
GCP1,3349100.0,621400.0,151.6,DroneGCP
GCP2,3349500.0,621400.0,154.2,DroneGCP
GCP3,3349500.0,621700.0,154.8,DroneGCP
GCP4,3349100.0,621700.0,152.2,DroneGCP
BM1,3349260.0,621500.0,153.0,Benchmark
BM2,3349400.0,621300.0,153.8,Benchmark`;
    importFromTextarea();
  } else if (type === 'bench3000') {
    clearProject();
    const pts = [];
    for (let i = 0; i < 3000; i++) {
      const col = i % 60;
      const row = Math.floor(i / 60);
      const rawE = 12000 + col * 12 + (Math.random() - 0.5) * 4;
      const rawN = 42000 + row * 12 + (Math.random() - 0.5) * 4;
      const pt = {
        id: nextUid('P'), name: `PT_${i + 1}`, desc: i % 5 === 0 ? 'JUNC' : 'PIPE',
        rawE, rawN, z: 3 + Math.random() * 2,
        baseE: rawE, baseN: rawN, metricE: rawE, metricN: rawN,
        lat: null, lon: null, sourceIsLatLon: false, hasGeo: false
      };
      pts.push(pt);
    }
    addPointsBatch(pts);
  }
}

/* =========================================================================
 * 15. 工具函数 & 页面启动
 * ========================================================================= */
function escapeHtml(s) { return String(s).replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m])); }
function escapeAttr(s) { return escapeHtml(s); }
function escapeXml(s) { return escapeHtml(s); }

/** 启动语言：URL `?lang=` 优先（供站外链接/落地页直达指定语言），其次上次选择，默认英文（海外工具站）。 */
function initialLanguage() {
  try {
    const q = new URLSearchParams(location.search).get('lang');
    if (q && I18N[q]) return q;
  } catch (e) {}
  try {
    const stored = localStorage.getItem('fp_lang');
    if (stored && I18N[stored]) return stored;
  } catch (e) {}
  return 'en';
}

window.addEventListener('DOMContentLoaded', () => {
  const savedLang = initialLanguage();
  document.getElementById('lang-select').value = savedLang;
  setLanguage(savedLang);

  // 拖拽上传支持
  const dz = document.getElementById('dropzone');
  dz.addEventListener('dragover', (e) => { e.preventDefault(); dz.classList.add('dragover'); });
  dz.addEventListener('dragleave', () => dz.classList.remove('dragover'));
  dz.addEventListener('drop', (e) => {
    e.preventDefault(); dz.classList.remove('dragover');
    if (e.dataTransfer.files.length) {
      handleFileInput({ target: { files: e.dataTransfer.files, value: '' } });
    }
  });

  // Esc 退出连线模式
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !state.drawMode) return;
    const el = e.target;
    if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable)) return;
    e.preventDefault();
    toggleDrawMode(false);
  });

  // 默认空白工程：不预载示例数据，只渲染离线 CAD 网格；导入文件或点击演示数据后再绘制
  initMap(true, 'local');
  clearProject();
});
