/* =========================================================================
 * 1. 多语言字典 (预留 zh / en / de / fr / ja)
 * ========================================================================= */
const I18N = {
  zh: { quick_samples: "测试数据快速加载", import_data: "导入外业数据 / 存档回导" },
  en: { quick_samples: "Quick Sample Datasets", import_data: "Import Survey / Project Files" },
  de: { quick_samples: "Beispieldaten laden", import_data: "Messdaten / Projekt importieren" },
  fr: { quick_samples: "Jeux de données test", import_data: "Importer levés / projets" },
  ja: { quick_samples: "サンプルデータ読込", import_data: "測量データ・案件読込" }
};

function setLanguage(lang) {
  try { localStorage.setItem('fp_lang', lang); } catch (e) {}
  const dict = I18N[lang] || I18N.zh;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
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
  helmert: null,       // { a, b, tx, ty, scale, rotDeg }
  pickTarget: null,    // 'A' | 'B' | null
  calibTargetA: null,  // { lat, lon }
  calibTargetB: null   // { lat, lon }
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
  }
});

/* =========================================================================
 * 5. 地图初始化与模式切换 (Local CRS.Simple <-> Geo EPSG3857)
 * ========================================================================= */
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

  const badge = document.getElementById('crs-status-badge');
  if (isLocal) {
    badge.textContent = 'Local CAD Grid (局部平面)';
    badge.className = 'badge warn';
  } else {
    badge.textContent = state.helmert ? 'WGS84 (已两点卫星校准)' : 'WGS84 (地理投影)';
    badge.className = 'badge ok';
  }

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
    state.baseTileLayer = L.tileLayer(
      'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      { maxNativeZoom: 18, maxZoom: 22, attribution: 'OpenStreetMap' }
    ).addTo(state.map);
    state.map.setView([31.23, 121.47], 4);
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

function showHoverCard(pt, distPx, mousePt) {
  const card = document.getElementById('hover-info-card');
  const coordGeo = pt.hasGeo ? `${pt.lat.toFixed(7)}, ${pt.lon.toFixed(7)}` : '未投影 (Local Grid)';

  let previewHtml = '';
  if (state.drawMode) {
    const activeLine = getActiveLine();
    if (activeLine && activeLine.pointIds.length > 0) {
      const prevPt = state.pointMap.get(activeLine.pointIds[activeLine.pointIds.length - 1]);
      if (prevPt && prevPt.id !== pt.id) {
        const d2 = calcDist2D(prevPt, pt);
        const d3 = calcDist3D(prevPt, pt);
        previewHtml = `<div class="hud-preview">📏 连线预览: ${escapeHtml(prevPt.name)} → ${escapeHtml(pt.name)}<br/>平距 ${d2.toFixed(3)} m · 斜距 ${d3.toFixed(3)} m</div>`;
      }
    } else {
      previewHtml = `<div class="hud-preview">✏️ 点击即可作为起点开始连线</div>`;
    }
  }

  card.innerHTML = `
    <div class="hud-header">
      <span class="hud-name">${escapeHtml(pt.name)}${pt.desc ? ` <small style="color:#94a3b8">[${escapeHtml(pt.desc)}]</small>` : ''}</span>
      <span class="hud-snap-tag">已吸附 · ${distPx.toFixed(0)}px</span>
    </div>
    <div class="hud-grid">
      <span class="hud-k">E (东/Y)</span><span class="hud-v">${pt.rawE.toFixed(3)}</span>
      <span class="hud-k">N (北/X)</span><span class="hud-v">${pt.rawN.toFixed(3)}</span>
      <span class="hud-k">Z (高程)</span><span class="hud-v">${pt.z.toFixed(3)} m</span>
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
      alert('请先将底图切换为 ESRI 卫星图或 OSM 街道图后再拾取地理坐标！');
      return;
    }
    const target = { lat: e.latlng.lat, lon: e.latlng.lng };
    if (state.pickTarget === 'A') {
      state.calibTargetA = target;
      document.getElementById('calib-a-info').textContent = `A 目标位置：${target.lat.toFixed(6)}, ${target.lon.toFixed(6)}`;
    } else {
      state.calibTargetB = target;
      document.getElementById('calib-b-info').textContent = `B 目标位置：${target.lat.toFixed(6)}, ${target.lon.toFixed(6)}`;
    }
    cancelPickCalib();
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
function toggleDrawMode(forceState) {
  state.drawMode = (typeof forceState === 'boolean') ? forceState : !state.drawMode;
  const b1 = document.getElementById('btn-draw-toggle');
  const b2 = document.getElementById('btn-draw-mode-2');
  b1.textContent = state.drawMode ? '✏️ 连线模式：开' : '✏️ 连线模式：关';
  b1.className = state.drawMode ? 'sm active-mode' : 'sm';
  b2.textContent = state.drawMode ? '⏹ 结束当前连线' : '✏️ 开启连续连线';
  b2.className = state.drawMode ? 'active-mode' : '';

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
    const cols = t.split(/[,\t;]+/).map(s => s.trim());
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

function computePointCoords(pt) {
  const swapEN = document.getElementById('swap-en').checked;
  const unitFactor = unitToMeterFactor(document.getElementById('unit-select').value);
  const offE = parseFloat(document.getElementById('offset-e').value) || 0;
  const offN = parseFloat(document.getElementById('offset-n').value) || 0;
  const zone = parseInt(document.getElementById('utm-zone').value, 10) || 50;
  const isSouth = document.getElementById('utm-hemi').value === 'S';

  const e0 = swapEN ? pt.rawN : pt.rawE;
  const n0 = swapEN ? pt.rawE : pt.rawN;
  pt.baseE = e0 + offE;
  pt.baseN = n0 + offN;
  pt.metricE = pt.baseE * unitFactor;
  pt.metricN = pt.baseN * unitFactor;

  if (pt.sourceIsLatLon) {
    const utm = latLonToUtm(pt.lat, pt.lon, zone);
    pt.metricE = utm.easting;
    pt.metricN = utm.northing;
    pt.hasGeo = true;
    return;
  }

  // 如果已激活两点 Helmert 校准，直接用四参数映射到 Web Mercator -> WGS84
  if (state.helmert) {
    const h = state.helmert;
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
  if (state.points.length < 2) { alert('至少需要 2 个测点才能进行两点校准！'); return; }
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
  const idA = document.getElementById('calib-pt-a').value;
  const idB = document.getElementById('calib-pt-b').value;
  const ptA = state.pointMap.get(idA);
  const ptB = state.pointMap.get(idB);
  if (!ptA || !ptB || idA === idB) { alert('请选择两个不同的控制点 A 和 B！'); return; }
  if (!state.calibTargetA || !state.calibTargetB) { alert('请先在卫星图上分别拾取 A 和 B 的目标位置！'); return; }

  const mA = latLonToMercator(state.calibTargetA.lat, state.calibTargetA.lon);
  const mB = latLonToMercator(state.calibTargetB.lat, state.calibTargetB.lon);

  const de = ptB.baseE - ptA.baseE;
  const dn = ptB.baseN - ptA.baseN;
  const d2 = de * de + dn * dn;
  if (d2 < 1e-6) { alert('两个局部控制点重合，无法解算！'); return; }

  const dX = mB.x - mA.x;
  const dY = mB.y - mA.y;
  const a = (de * dX + dn * dY) / d2;
  const b = (de * dY - dn * dX) / d2;
  const tx = mA.x - (a * ptA.baseE - b * ptA.baseN);
  const ty = mA.y - (b * ptA.baseE + a * ptA.baseN);
  const scale = Math.hypot(a, b);
  const rotDeg = Math.atan2(b, a) * 180 / Math.PI;

  state.helmert = { a, b, tx, ty, scale, rotDeg };
  document.getElementById('helmert-status').textContent = `已校准 · 旋转 ${rotDeg.toFixed(2)}° · 比例 ${scale.toFixed(4)}`;

  for (const pt of state.points) computePointCoords(pt);
  initMap(false, state.baseMapType === 'local' ? 'esri' : state.baseMapType);
  renderPointsTable();
}

function resetHelmert() {
  state.helmert = null;
  state.calibTargetA = null;
  state.calibTargetB = null;
  document.getElementById('calib-a-info').textContent = 'A 目标位置：未拾取';
  document.getElementById('calib-b-info').textContent = 'B 目标位置：未拾取';
  document.getElementById('helmert-status').textContent = '当前状态：未校准';
  reprojectAllPoints();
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
    if (typeof XLSX === 'undefined') { alert('SheetJS 库未加载，请检查网络或本地 libs'); return; }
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
      const pt = {
        id: nextUid('P'),
        name: p.name || `P${state.points.length + newPts.length + 1}`,
        desc: p.desc || '',
        rawE: p.rawE !== undefined ? Number(p.rawE) : lon,
        rawN: p.rawN !== undefined ? Number(p.rawN) : lat,
        z: p.z !== undefined ? Number(p.z) : (z0 || 0),
        lat, lon, sourceIsLatLon: p.rawE === undefined, hasGeo: true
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
      const pt = {
        id: nextUid('P'), name, desc: String(r.Desc ?? r.编码 ?? ''),
        rawE: Number(r.E_Local ?? r.E ?? 0), rawN: Number(r.N_Local ?? r.N ?? 0), z: Number(r.Z_m ?? r.Z ?? 0),
        lat: r.Lat != null && r.Lat !== '' ? Number(r.Lat) : null,
        lon: r.Lon != null && r.Lon !== '' ? Number(r.Lon) : null,
        sourceIsLatLon: false, hasGeo: false
      };
      computePointCoords(pt);
      if (pt.lat != null && pt.lon != null && !isNaN(pt.lat)) pt.hasGeo = true;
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
  document.getElementById('pt-page-info').textContent = `共 ${filtered.length} 点 · 第 ${state.page}/${totalPages} 页`;

  tbody.innerHTML = slice.map(pt => `
    <tr class="pt-row ${state.selectedPointId === pt.id ? 'selected' : ''}" onclick="focusPointOnMap('${pt.id}')">
      <td><input class="inline-input" value="${escapeAttr(pt.name)}" onchange="updatePointField('${pt.id}', 'name', this.value)" onclick="event.stopPropagation()" /></td>
      <td><input class="inline-input" value="${escapeAttr(pt.desc)}" onchange="updatePointField('${pt.id}', 'desc', this.value)" onclick="event.stopPropagation()" /></td>
      <td>${pt.rawE.toFixed(2)}</td>
      <td>${pt.rawN.toFixed(2)}</td>
      <td>${pt.z.toFixed(2)}</td>
      <td><button class="sm danger" onclick="event.stopPropagation(); deletePointById('${pt.id}')">删</button></td>
    </tr>
  `).join('');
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
    el.innerHTML = `<div class="muted-note">暂无线路。点击“开启连续连线”后在地图上点选点位即可连接。</div>`;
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
          <button class="sm danger" style="flex:0;" onclick="event.stopPropagation(); deleteLine('${line.id}')">删</button>
        </div>
        <div class="muted-note">段数: ${segs} · 2D长: ${d2.toFixed(3)} m · 3D长: ${d3.toFixed(3)} m</div>
      </div>
    `;
  }).join('');
}

function renameLine(lineId, val) {
  const l = state.lines.find(x => x.id === lineId);
  if (l && val.trim()) l.name = val.trim();
}

function refreshCalibDropdowns() {
  const opts = state.points.slice(0, 200).map(p => `<option value="${p.id}">${escapeHtml(p.name)} (${p.rawE.toFixed(1)}, ${p.rawN.toFixed(1)})</option>`).join('');
  document.getElementById('calib-pt-a').innerHTML = opts;
  document.getElementById('calib-pt-b').innerHTML = opts;
  if (state.points.length >= 2) {
    document.getElementById('calib-pt-b').selectedIndex = Math.min(state.points.length - 1, 7);
  }
}

function updateStatsUI() {
  document.getElementById('stats-badge').textContent = `${state.points.length} 点 · ${state.lines.length} 线`;
}

function switchTab(tabId, btn) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById(tabId).classList.add('active');
}

/* =========================================================================
 * 13. 导出模块 (Excel 双表 / From-To CSV / 标准无表头南方DAT / DXF / KML / GeoJSON)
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

function buildPointExportRows() {
  const keepRaw = document.getElementById('keep-raw-export').checked;
  return state.points.map(p => ({
    Name: p.name, Desc: p.desc,
    E_Local: Number((keepRaw ? p.rawE : p.metricE).toFixed(3)),
    N_Local: Number((keepRaw ? p.rawN : p.metricN).toFixed(3)),
    Z_m: Number(p.z.toFixed(3)),
    Lat: p.hasGeo ? Number(p.lat.toFixed(7)) : '',
    Lon: p.hasGeo ? Number(p.lon.toFixed(7)) : ''
  }));
}

function exportExcelWorkbook() {
  if (typeof XLSX === 'undefined') { alert('SheetJS 未加载，无法导出 .xlsx'); return; }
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
  if (!rows.length) { alert('暂无连线数据可导出！'); return; }
  downloadText(rowsToCSV(rows), 'from_to_lines_topology.csv', 'text/csv;charset=utf-8');
}

function exportPointsCSV() {
  const rows = buildPointExportRows();
  if (!rows.length) return;
  downloadText(rowsToCSV(rows), 'survey_points.csv', 'text/csv;charset=utf-8');
}

function exportSouthDAT() {
  if (!state.points.length) return;
  const keepRaw = document.getElementById('keep-raw-export').checked;
  const includeHeader = document.getElementById('dat-include-header').checked;
  const lines = [];
  if (includeHeader) lines.push('点名,编码,东坐标,北坐标,高程');
  for (const p of state.points) {
    const e = keepRaw ? p.rawE : p.metricE;
    const n = keepRaw ? p.rawN : p.metricN;
    lines.push(`${p.name},${p.desc || ''},${e.toFixed(3)},${n.toFixed(3)},${p.z.toFixed(3)}`);
  }
  downloadText(lines.join('\r\n'), 'south_rtk_export.dat', 'text/plain;charset=utf-8');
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
  if (!geoPts.length) { alert('当前点位处于未校准的 Local Grid，请先校准或设置投影带后再导出 KML！'); return; }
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
 * 14. 内置测试数据集 (含 10 点 / 12 点南方 DAT、Austin 30 点、3000 点压测)
 * ========================================================================= */
function loadSample(type) {
  document.getElementById('append-mode').checked = false;
  if (type === 'south10') {
    document.getElementById('format-select').value = 'south_dat';
    document.getElementById('raw-input').value =
`1,,13766.816,42999.320,3.927
2..1,,13785.592,42999.252,3.984
3..2,,13785.600,42998.619,4.005
4..3,,13786.549,42995.708,4.753
5..4,,13787.448,42995.752,4.760
6..5,,13787.553,42994.223,4.948
7..6,,13787.449,42992.601,4.961
8..7,,13787.510,42990.651,4.934
9..4,,13785.744,42995.016,4.848
10..9,,13785.698,42993.962,4.957`;
    importFromTextarea();
  } else if (type === 'south12') {
    document.getElementById('format-select').value = 'south_dat';
    document.getElementById('raw-input').value =
`1,,12377.956,48291.011,4.090
2,,12375.220,48296.440,3.980
3,,12372.105,48302.812,3.850
4,,12369.510,48308.120,3.720
5,,12366.804,48313.550,3.610
6,,12363.920,48318.900,3.490
7,,12360.415,48322.340,3.380
8,,12357.880,48325.710,3.210
9,,12355.102,48328.450,3.120
10,,12353.660,48329.880,3.050
11,,12352.410,48330.520,2.990
12,,12351.307,48331.126,2.944`;
    importFromTextarea();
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

window.addEventListener('DOMContentLoaded', () => {
  try {
    const savedLang = localStorage.getItem('fp_lang');
    if (savedLang) {
      document.getElementById('lang-select').value = savedLang;
      setLanguage(savedLang);
    }
  } catch (e) {}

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

  // 默认先加载你的 10 点南方 DAT，方便直接验证磁吸与悬浮窗
  loadSample('south10');
});
