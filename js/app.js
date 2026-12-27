/* ==========================================================================
   Chiang Mai 2027 Dynamic Travel Guide — Interactive App & Live Leaflet Map
   Features:
   - Real Leaflet Chiang Mai Map with route polylines, alt pins & Flower Parade
   - Explicit Pending vs CONFIRMED (已确定住宿 / 必吃 / 必体验 / 航班) system
   - Interactive Map Coordinate Picker for custom booked venues & hotels
   - UTF-8 safe URL share + JSON export/import + localStorage persistence
   ========================================================================== */

(() => {
  const {
    TRIP_FLIGHTS,
    FLOWER_PARADE_ROUTE,
    PARADE_VIEWING_SPOTS,
    HOTELS,
    PLACES,
    DAYS,
    PHRASES,
    PACKING_LIST
  } = window.CM_DATA;

  const STORAGE_KEY = "cm2027_dynamic_guide_v3";

  const TYPE_META = {
    must_eat: { badge: "🍽️ 已确定 · 必吃", short: "必吃", icon: "🍽️" },
    must_do: { badge: "⭐ 已确定 · 必体验/入住", short: "必去", icon: "⭐" },
    flight: { badge: "✈️ 已确定 · 航班", short: "航班", icon: "✈️" }
  };

  function getDefaultState() {
    const selections = {};
    DAYS.forEach(d => {
      d.slots.forEach(s => {
        selections[s.id] = s.defaultOpt;
      });
    });
    return {
      activeTab: "itinerary",
      activeDay: 1,
      stage1Hotel: "airbnb_siora",
      stage1Confirmed: true,
      stage1Meta: {
        bookingRef: "Airbnb 已付款 ¥5,307.55（订单号见App）",
        note: "1/30 15:00 入住（航班21:50抵，预计23:00到）– 2/4 12:00 退房 · 房东 Soraya",
        totalPaid: 5307.55
      },
      stage2Hotel: "airbnb_suthep",
      stage2Confirmed: true,
      stage2Meta: {
        bookingRef: "Airbnb 已付款 ¥3,296.58（订单号见App）",
        note: "2/4 15:00 入住 – 2/7 11:00 退房 · 房东 Kim（可咨询2/7付费延退）",
        totalPaid: 3296.58
      },
      customHotels: {},
      selections,
      confirmedSlots: {
        d1_s1: {
          type: "flight",
          time: "17:45 北京 → 21:50 落地清迈CNX",
          bookingRef: "托运 1×23KG · 手提 1×5KG",
          note: "提前预约7座商务车举牌接机，22:40出关直奔东岸大宅",
          optionId: "opt_d1_flight"
        },
        d1_s2: {
          type: "must_do",
          time: "约 23:00 深夜入住",
          bookingRef: "Siora House · 前5晚已付 ¥5,307.55",
          note: "出发前3天通过 Airbnb 告知房东 Soraya 约23:00抵达，顺路7-11买饮用水与明早简餐",
          optionId: "opt_d1_checkin"
        },
        d6_s3: {
          type: "must_do",
          time: "15:00 办理入住",
          bookingRef: "宁曼松达3卧独栋 · 后3晚已付 ¥3,296.58",
          note: "房东 Kim · 距宁曼路、艺术村与农布哈德鲜花节主会场仅5–6分钟",
          optionId: "opt_d6_checkin2"
        },
        d9_s1: {
          type: "must_do",
          time: "11:00 前退房",
          bookingRef: "提前问房东 Kim 能否延退至晚间",
          note: "核对托运 23KG / 手提 5KG，液体香薰与青草膏务必托运",
          optionId: "opt_d9_checkout"
        },
        d9_s5: {
          type: "flight",
          time: "23:05 清迈CNX → 次日 04:20 北京",
          bookingRef: "托运 1×23KG · 手提 1×5KG",
          note: "20:30 抵达机场值机托运，单店满2000泰铢可办VAT退税；备好颈枕薄外套",
          optionId: "opt_d9_flight"
        }
      },
      customAnchors: [],
      doneSlots: {},
      packedItems: {},
      mapMode: "day",
      overviewCat: "all",
      showParade: false,
      showAlts: true,
      basemap: "zh_google",
      basemapZhDefaulted: true,
      foodFilter: "all",
      foodQuery: "",
      largeText: false
    };
  }

  let state = loadState();
  let map = null;
  let tileLayer = null;
  let activeRouteLayer = null;
  let altMarkersLayer = null;
  let overviewLayer = null;
  let paradeLayer = null;
  let zhZoneLabelLayer = null;
  let activeMarkersByKey = {};
  let isPickingMapCoord = false;
  let pendingModalReopen = false;

  const BASEMAPS = {
    zh_google: {
      label: "中文详图 (Google中文)",
      url: "https://mt{s}.google.com/vt/lyrs=m&hl=zh-CN&gl=CN&x={x}&y={y}&z={z}",
      subdomains: "0123",
      attr: "&copy; Google 地图 (中文)",
      hasNativeZh: true
    },
    zh_hybrid: {
      label: "中文卫星 (卫星+中文标注)",
      url: "https://mt{s}.google.com/vt/lyrs=y&hl=zh-CN&gl=CN&x={x}&y={y}&z={z}",
      subdomains: "0123",
      attr: "&copy; Google 卫星地图 (中文)",
      hasNativeZh: true
    },
    topo: {
      label: "地形底图 + 中文地标 (免梯直连)",
      url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
      attr: "Tiles &copy; Esri · 中文地标覆盖层",
      hasNativeZh: false
    },
    osm: {
      label: "街道底图 + 中文地标 (OSM)",
      url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      attr: "&copy; OpenStreetMap · 中文地标覆盖层",
      hasNativeZh: false
    }
  };

  // Curated Chinese zone & landmark labels (auto-shown on non-Chinese or fallback basemaps)
  const ZH_ZONE_LABELS = [
    { name: "清迈古城（护城河）", lat: 18.7885, lng: 98.9858 },
    { name: "宁曼路商圈", lat: 18.7988, lng: 98.9675 },
    { name: "湄平河畔度假区", lat: 18.7785, lng: 99.0040 },
    { name: "清迈国际机场", lat: 18.7685, lng: 98.9625 },
    { name: "素贴山双龙寺", lat: 18.8052, lng: 98.9216 },
    { name: "塔佩门", lat: 18.7876, lng: 98.9934 },
    { name: "瓦洛洛市场", lat: 18.7905, lng: 99.0006 },
    { name: "皇家花园 · 夜间动物园", lat: 18.7465, lng: 98.9210 },
    { name: "真心市集", lat: 18.8055, lng: 98.9887 }
  ];

  // ---------- UTF-8 Safe Base64 for URL Sharing ----------
  function encodeUtf8Base64(obj) {
    const json = JSON.stringify(obj);
    const bytes = new TextEncoder().encode(json);
    let bin = "";
    bytes.forEach(b => (bin += String.fromCharCode(b)));
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function decodeUtf8Base64(str) {
    const b64 = str.replace(/-/g, "+").replace(/_/g, "/");
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  // ---------- Persistence ----------
  function loadState() {
    const base = getDefaultState();
    try {
      if (window.location.hash && window.location.hash.startsWith("#plan=")) {
        const raw = decodeURIComponent(window.location.hash.slice(6));
        const shared = decodeUtf8Base64(raw);
        setTimeout(() => showToast("✨ 已载入家人分享的动态定制与已确定方案！"), 450);
        return mergeState(base, shared);
      }
    } catch (e) {
      console.warn("Share hash decode skipped:", e);
    }
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return mergeState(base, JSON.parse(saved));
    } catch (e) {
      console.warn("Storage load failed:", e);
    }
    return base;
  }

  function mergeState(base, incoming) {
    const merged = {
      ...base,
      ...incoming,
      stage1Meta: { ...base.stage1Meta, ...(incoming.stage1Meta || {}) },
      stage2Meta: { ...base.stage2Meta, ...(incoming.stage2Meta || {}) },
      customHotels: { ...(incoming.customHotels || {}) },
      selections: { ...base.selections, ...(incoming.selections || {}) },
      confirmedSlots: { ...(incoming.confirmedSlots || {}) },
      customAnchors: Array.isArray(incoming.customAnchors) ? incoming.customAnchors : [],
      doneSlots: { ...(incoming.doneSlots || {}) },
      packedItems: { ...(incoming.packedItems || {}) }
    };
    // One-time migration: upgrade older saved "osm"/"voyager" preference to Chinese map default
    if (!incoming.basemapZhDefaulted) {
      merged.basemap = "zh_google";
      merged.basemapZhDefaulted = true;
    }
    return merged;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Storage save failed:", e);
    }
  }

  function createShareUrl() {
    const payload = {
      activeDay: state.activeDay,
      stage1Hotel: state.stage1Hotel,
      stage1Confirmed: state.stage1Confirmed,
      stage1Meta: state.stage1Meta,
      stage2Hotel: state.stage2Hotel,
      stage2Confirmed: state.stage2Confirmed,
      stage2Meta: state.stage2Meta,
      customHotels: state.customHotels,
      selections: state.selections,
      confirmedSlots: state.confirmedSlots,
      customAnchors: state.customAnchors,
      doneSlots: state.doneSlots
    };
    const encoded = encodeURIComponent(encodeUtf8Base64(payload));
    return `${window.location.origin}${window.location.pathname}#plan=${encoded}`;
  }

  // ---------- Helpers ----------
  function getAllHotels() {
    return { ...HOTELS, ...state.customHotels };
  }

  function getHotelById(id) {
    return getAllHotels()[id] || HOTELS.airbnb_siora;
  }

  function resolvePlace(placeId) {
    const allHotels = getAllHotels();
    if (placeId === "HOTEL_STAGE_1") {
      const h = allHotels[state.stage1Hotel] || HOTELS.airbnb_siora;
      return hotelToPlace(h, state.stage1Confirmed ? "🔒 已预订 · 前5晚" : "待定候选 · 前5晚", state.stage1Confirmed, state.stage1Meta);
    }
    if (placeId === "HOTEL_STAGE_2") {
      const h = allHotels[state.stage2Hotel] || HOTELS.airbnb_suthep;
      return hotelToPlace(h, state.stage2Confirmed ? "🔒 已预订 · 后3晚" : "待定候选 · 后3晚", state.stage2Confirmed, state.stage2Meta);
    }
    if (allHotels[placeId]) {
      const h = allHotels[placeId];
      const isConf =
        (h.stage === 1 && state.stage1Hotel === h.id && state.stage1Confirmed) ||
        (h.stage === 2 && state.stage2Hotel === h.id && state.stage2Confirmed);
      const meta = h.stage === 1 ? state.stage1Meta : state.stage2Meta;
      return hotelToPlace(h, isConf ? "🔒 已预订住宿" : "可选住宿", isConf, isConf ? meta : null);
    }
    return PLACES[placeId];
  }

  function hotelToPlace(h, prefix, isConfirmed = false, meta = null) {
    const paidText = h.totalPaid
      ? `实付总额 ¥${Number(h.totalPaid).toLocaleString("zh-CN", { minimumFractionDigits: 2 })}（${h.dateRange || `${h.nights}晚`}）。`
      : `参考价约 ¥${h.pricePerRoom}/晚。`;
    const refLine = meta && (meta.bookingRef || meta.note)
      ? `${[meta.bookingRef, meta.note].filter(Boolean).join(" · ")}`
      : paidText;
    return {
      id: h.id,
      name: h.shortName ? `${h.shortName}（${prefix}）` : `${h.name}（${prefix}）`,
      shortName: h.shortName || h.name,
      en: h.en || h.grabAddress || h.name,
      grabAddress: h.grabAddress || h.en || h.name,
      cat: "hotel",
      isHotel: true,
      isConfirmedHotel: isConfirmed,
      lat: h.lat,
      lng: h.lng,
      mobility: "high",
      mobilityText: `${h.elevator || "整套独栋"} · ${h.mobilityScore || "已锁定"}`,
      desc: `${h.highlights || ""} ${h.breakfast || ""}`.trim(),
      recommend: h.mobilityNote || "已由用户预订确认的入住住所。",
      seniorTip: refLine
    };
  }

  function getDayObj(dayNum) {
    return DAYS.find(d => d.day === dayNum) || DAYS[0];
  }

  function getSelectedOption(slot) {
    const locked = state.confirmedSlots[slot.id];
    const chosenId = (locked && locked.optionId) || state.selections[slot.id] || slot.defaultOpt;
    return slot.options.find(o => o.id === chosenId) || slot.options[0];
  }

  function getConfirmedCountForDay(dayNum) {
    const dayObj = getDayObj(dayNum);
    let count = 0;
    dayObj.slots.forEach(s => {
      if (state.confirmedSlots[s.id]) count++;
    });
    count += state.customAnchors.filter(a => a.day === dayNum).length;
    return count;
  }

  function getAllConfirmedSummary() {
    const slotLocks = [];
    DAYS.forEach(d => {
      d.slots.forEach(s => {
        const lock = state.confirmedSlots[s.id];
        if (!lock) return;
        const opt = getSelectedOption(s);
        const place = resolvePlace(opt.placeId);
        slotLocks.push({
          source: "slot",
          id: s.id,
          day: d.day,
          date: d.date,
          weekday: d.weekday,
          type: lock.type || (place.cat === "food" ? "must_eat" : "must_do"),
          time: lock.time || s.time,
          name: place.shortName || place.name,
          en: place.en,
          address: place.grabAddress || place.en,
          lat: place.lat,
          lng: place.lng,
          bookingRef: lock.bookingRef || "",
          note: lock.note || "",
          place
        });
      });
    });

    const customs = state.customAnchors.map(a => {
      const d = getDayObj(a.day);
      return {
        source: "custom",
        id: a.id,
        day: a.day,
        date: d.date,
        weekday: d.weekday,
        type: a.type || "must_do",
        time: a.time,
        name: a.name,
        en: a.address || a.name,
        address: a.address || a.name,
        lat: Number(a.lat),
        lng: Number(a.lng),
        bookingRef: a.bookingRef || "",
        note: a.note || "",
        place: {
          id: a.id,
          name: a.name,
          en: a.address || a.name,
          grabAddress: a.address || a.name,
          lat: Number(a.lat),
          lng: Number(a.lng),
          cat: a.type === "must_eat" ? "food" : "attraction",
          mobility: "high",
          mobilityText: TYPE_META[a.type]?.badge || "已确定事项",
          desc: a.note || "已确定的专属必去/必吃行程锚点。",
          recommend: a.bookingRef ? `预订参考：${a.bookingRef}` : "请按预约时间提前出发。",
          seniorTip: a.note || "提前核对时间与接送车辆。"
        }
      };
    });

    const allItems = [...slotLocks, ...customs].sort((a, b) => a.day - b.day || String(a.time).localeCompare(String(b.time)));
    const hotelsConfirmedCount = (state.stage1Confirmed ? 1 : 0) + (state.stage2Confirmed ? 1 : 0);
    return {
      hotelsConfirmedCount,
      items: allItems,
      totalBadgeCount: 1 + hotelsConfirmedCount + allItems.length // +1 for confirmed round-trip dates
    };
  }

  function estimateDriveMins(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLng / 2) ** 2;
    const km = R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    if (km < 0.25) return { km: 0, mins: 0, text: "步行/原地" };
    const isMountain = (lat1 > 18.803 && lng1 < 98.93) || (lat2 > 18.803 && lng2 < 98.93);
    const roadKm = km * (isMountain ? 1.9 : 1.35);
    const speedKmh = isMountain ? 24 : 26;
    const mins = Math.max(3, Math.round((roadKm / speedKmh) * 60));
    return { km: Number(roadKm.toFixed(1)), mins, text: `车程约 ${mins} 分钟` };
  }

  function googleMapsUrl(place) {
    const q = encodeURIComponent(place.grabAddress || place.en || place.name);
    return `https://www.google.com/maps/search/?api=1&query=${q}`;
  }

  function escapeAttr(str) {
    return String(str || "").replace(/"/g, "&quot;");
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function copyText(text, toastMsg = "已复制到剪贴板") {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(toastMsg)).catch(() => fallbackCopy(text, toastMsg));
    } else {
      fallbackCopy(text, toastMsg);
    }
  }

  function fallbackCopy(text, toastMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(toastMsg);
    } catch {
      showToast("请手动长按复制");
    }
    document.body.removeChild(ta);
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
  }

  // ---------- Map Initialization ----------
  function initMap() {
    map = L.map("chiangmai-map", {
      center: [18.788, 98.985],
      zoom: 13,
      zoomControl: false
    });

    L.control.zoom({ position: "bottomright" }).addTo(map);
    setBasemap(state.basemap);

    activeRouteLayer = L.layerGroup().addTo(map);
    altMarkersLayer = L.layerGroup().addTo(map);
    overviewLayer = L.layerGroup().addTo(map);
    paradeLayer = L.layerGroup().addTo(map);
    zhZoneLabelLayer = L.layerGroup().addTo(map);

    renderZhZoneLabels();

    // Coordinate Picking on Map Click
    map.on("click", e => {
      if (!isPickingMapCoord) return;
      const lat = Number(e.latlng.lat.toFixed(5));
      const lng = Number(e.latlng.lng.toFixed(5));
      document.getElementById("cf-lat").value = lat;
      document.getElementById("cf-lng").value = lng;
      endMapCoordPick(true);
      showToast(`🎯 已拾取真实坐标：${lat}, ${lng}`);
    });

    renderParadeOverlay();
  }

  function startMapCoordPick() {
    isPickingMapCoord = true;
    pendingModalReopen = true;
    document.getElementById("confirm-modal").classList.add("hidden");
    document.getElementById("map-pick-banner").classList.remove("hidden");
    document.body.classList.add("picking-map-coord");
    if (window.innerWidth <= 759) {
      document.body.classList.add("mobile-map-fullscreen");
      setTimeout(() => map.invalidateSize(), 180);
    }
    showToast("👆 请直接在清迈地图上点击目标位置");
  }

  function endMapCoordPick(reopenModal) {
    isPickingMapCoord = false;
    document.getElementById("map-pick-banner").classList.add("hidden");
    document.body.classList.remove("picking-map-coord");
    if (window.innerWidth <= 759) {
      document.body.classList.remove("mobile-map-fullscreen");
      setTimeout(() => map.invalidateSize(), 180);
    }
    if (reopenModal && pendingModalReopen) {
      document.getElementById("confirm-modal").classList.remove("hidden");
    }
    pendingModalReopen = false;
  }

  function renderZhZoneLabels() {
    if (!zhZoneLabelLayer) return;
    zhZoneLabelLayer.clearLayers();
    const cfg = BASEMAPS[state.basemap] || BASEMAPS.zh_google;
    // Show curated Chinese district & landmark overlay on non-native-Chinese basemaps
    if (cfg.hasNativeZh) return;
    ZH_ZONE_LABELS.forEach(z => {
      L.marker([z.lat, z.lng], {
        interactive: false,
        zIndexOffset: -200,
        icon: L.divIcon({
          className: "",
          html: `<div class="cm-zh-zone-label">${z.name}</div>`,
          iconSize: [0, 0],
          iconAnchor: [45, 10]
        })
      }).addTo(zhZoneLabelLayer);
    });
  }

  function setBasemap(key, announce = false) {
    const validKey = BASEMAPS[key] ? key : "zh_google";
    const cfg = BASEMAPS[validKey];
    if (tileLayer) map.removeLayer(tileLayer);

    const opts = { attribution: cfg.attr, maxZoom: 19 };
    if (cfg.subdomains) opts.subdomains = cfg.subdomains;

    let loadedTiles = 0;
    let failedTiles = 0;
    let fallbackTriggered = false;

    const newLayer = L.tileLayer(cfg.url, opts);
    newLayer.on("tileload", () => {
      loadedTiles += 1;
    });
    newLayer.on("tileerror", () => {
      failedTiles += 1;
      // If user is in China without VPN and Google tiles fail, auto-fallback to Esri Topo + Chinese Landmark Labels!
      if (!fallbackTriggered && loadedTiles === 0 && failedTiles >= 6 && (validKey === "zh_google" || validKey === "zh_hybrid")) {
        fallbackTriggered = true;
        setBasemap("topo");
        showToast("🇨🇳 当前网络无法直连 Google 地图，已自动切换为「地形底图 + 清迈中文地标」");
      }
    });

    tileLayer = newLayer.addTo(map);
    state.basemap = validKey;
    document.getElementById("basemap-select").value = validKey;
    renderZhZoneLabels();
    if (announce) {
      showToast(`🗺️ 已切换地图：${cfg.label}`);
    }
  }

  // ---------- Flower Festival Parade Overlay ----------
  function renderParadeOverlay() {
    paradeLayer.clearLayers();
    document.getElementById("toggle-parade").setAttribute("aria-pressed", state.showParade ? "true" : "false");
    if (!state.showParade) return;

    L.polyline(FLOWER_PARADE_ROUTE, {
      color: "#c6456c",
      weight: 6,
      opacity: 0.85,
      dashArray: "12 8",
      lineCap: "round"
    }).addTo(paradeLayer);

    L.polyline(FLOWER_PARADE_ROUTE, {
      color: "#f7a1bc",
      weight: 12,
      opacity: 0.28
    }).addTo(paradeLayer);

    PARADE_VIEWING_SPOTS.forEach((pt, idx) => {
      const icon = L.divIcon({
        className: "",
        html: `<div class="cm-marker primary festival" style="width:30px;height:30px;font-size:14px;">${idx === 0 ? "⭐" : idx === 1 ? "⚠️" : "🌺"}</div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 15]
      });
      const marker = L.marker([pt.lat, pt.lng], { icon, zIndexOffset: 900 }).addTo(paradeLayer);
      marker.bindPopup(`
        <div class="popup-card">
          <div class="popup-kicker rose">🌺 2027.02.06 大年初一 · 清迈鲜花节花车巡游</div>
          <h4 class="popup-title">${pt.name}</h4>
          <p class="popup-desc" style="margin-top:6px;">${pt.tip}</p>
          <div class="popup-tip">巡游时间：周六约 07:30–12:00（那瓦拉大桥 → 塔佩门 → 农布哈德公园），沿线全面封路。</div>
        </div>
      `);
    });
  }

  // ---------- Rich Popup Builder ----------
  function buildPopupHtml(place, meta = {}) {
    const isConf = Boolean(meta.isConfirmed || place.isConfirmedHotel);
    const kickerClass = isConf ? "rose" : meta.isAlt ? "alt" : place.festival ? "rose" : "";
    const kickerText = meta.kicker || (isConf ? "🔒 已确定核心锚点" : "○ 待定推荐地点");
    const mobilityClass =
      place.mobility === "high" ? "mobility-high" : place.mobility === "mid" ? "mobility-mid" : "mobility-caution";

    const confirmedBox = isConf
      ? `<div class="popup-tip" style="background:#fdecec;border-left-color:#c53030;color:#7f1d1d;">
           <strong>🔒 已确定时间/信息：</strong>${escapeHtml(meta.confirmedTime || "已锁定")}${meta.bookingRef ? ` · ${escapeHtml(meta.bookingRef)}` : ""}
           ${meta.confirmedNote ? `<br/>${escapeHtml(meta.confirmedNote)}` : ""}
         </div>`
      : "";

    const dishHtml = place.elderDish
      ? `<div class="popup-tip"><strong>👴 老人不辣必点：</strong>${place.elderDish}</div>`
      : place.recommend
      ? `<div class="popup-tip"><strong>✨ 推荐亮点：</strong>${place.recommend}</div>`
      : "";

    const switchBtn =
      meta.isAlt && meta.slotId && meta.optionId
        ? `<button class="popup-btn switch" data-switch-slot="${meta.slotId}" data-switch-opt="${meta.optionId}">⚡ 切换当日此时段为此方案</button>`
        : "";

    return `
      <div class="popup-card">
        <div class="popup-kicker ${kickerClass}">${kickerText}</div>
        <h4 class="popup-title">${escapeHtml(place.name)}</h4>
        <div class="popup-en">${escapeHtml(place.en)}</div>
        <div class="popup-meta">
          <span class="tag-pill ${mobilityClass}">${escapeHtml(place.mobilityText || "平缓舒适")}</span>
          ${place.pricePerPerson ? `<span class="tag-pill">${escapeHtml(place.pricePerPerson)}</span>` : ""}
        </div>
        ${confirmedBox}
        <p class="popup-desc">${escapeHtml(meta.overrideDesc || place.desc)}</p>
        ${dishHtml}
        <div class="popup-btns">
          ${switchBtn}
          <a class="popup-btn primary" href="${googleMapsUrl(place)}" target="_blank" rel="noopener">🧭 Google导航</a>
          <button class="popup-btn" data-copy-addr="${escapeAttr(place.grabAddress || place.en)}">🚗 复制Grab地址</button>
        </div>
      </div>
    `;
  }

  // ---------- Render Map (Day / Confirmed Only / 9-Day Overview) ----------
  function renderMap(shouldFit = true) {
    activeRouteLayer.clearLayers();
    altMarkersLayer.clearLayers();
    overviewLayer.clearLayers();
    activeMarkersByKey = {};

    const statusPill = document.getElementById("map-status-pill");
    const ovFilterBar = document.getElementById("map-overview-filters");
    const toggleAltsBtn = document.getElementById("toggle-alts");

    document.getElementById("map-mode-day").classList.toggle("active", state.mapMode === "day");
    document.getElementById("map-mode-confirmed").classList.toggle("active", state.mapMode === "confirmed");
    document.getElementById("map-mode-all").classList.toggle("active", state.mapMode === "all");
    toggleAltsBtn.setAttribute("aria-pressed", state.showAlts ? "true" : "false");

    if (state.mapMode === "all") {
      ovFilterBar.classList.remove("hidden");
      document.getElementById("map-column").classList.add("has-overview-filters");
      renderOverviewMap(shouldFit);
      statusPill.textContent = "🗺️ 9日清迈全景 · 红金星标为已确定事项";
      return;
    }

    ovFilterBar.classList.add("hidden");
    document.getElementById("map-column").classList.remove("has-overview-filters");

    if (state.mapMode === "confirmed") {
      renderConfirmedOnlyMap(shouldFit);
      return;
    }

    // Mode: "day"
    const dayObj = getDayObj(state.activeDay);
    const isHotelConfirmed = dayObj.hotelStage === 1 ? state.stage1Confirmed : state.stage2Confirmed;
    const hotelMeta = dayObj.hotelStage === 1 ? state.stage1Meta : state.stage2Meta;
    const baseHotel = resolvePlace(dayObj.hotelStage === 1 ? "HOTEL_STAGE_1" : "HOTEL_STAGE_2");

    const routeCoords = [];
    const seenPrimaryCoords = new Set();
    const boundsPts = [];

    // Hotel Marker (Dashed if pending, solid red-gold crown if confirmed!)
    const hotelIcon = L.divIcon({
      className: "",
      html: `<div class="cm-marker ${isHotelConfirmed ? "hotel-confirmed" : "hotel-pending"}" title="${escapeAttr(baseHotel.name)}">🏨</div>`,
      iconSize: isHotelConfirmed ? [38, 38] : [34, 34],
      iconAnchor: isHotelConfirmed ? [19, 19] : [17, 17]
    });
    const hotelMarker = L.marker([baseHotel.lat, baseHotel.lng], {
      icon: hotelIcon,
      zIndexOffset: isHotelConfirmed ? 950 : 500
    }).addTo(activeRouteLayer);

    if (isHotelConfirmed) {
      hotelMarker.bindTooltip(`🔒 已订住宿 · ${baseHotel.shortName}`, {
        permanent: true,
        direction: "top",
        offset: [0, -20],
        className: "cm-confirmed-tooltip"
      });
    }

    hotelMarker.bindPopup(
      buildPopupHtml(baseHotel, {
        isConfirmed: isHotelConfirmed,
        confirmedTime: dayObj.hotelStage === 1 ? "前5晚（1/30 15:00 – 2/4 12:00）" : "后3晚（2/4 15:00 – 2/7 11:00）",
        bookingRef: hotelMeta.bookingRef,
        confirmedNote: hotelMeta.note,
        kicker: isHotelConfirmed
          ? `🔒 已预订独栋住所 · Day ${dayObj.day}`
          : `○ 待定候选住所 · Day ${dayObj.day}`
      })
    );
    boundsPts.push([baseHotel.lat, baseHotel.lng]);

    let prevPlace = dayObj.day === 1 ? null : baseHotel;
    if (prevPlace) routeCoords.push([prevPlace.lat, prevPlace.lng]);

    // Combine custom confirmed anchors + day's slots in chronological display order
    const dayCustomAnchors = state.customAnchors
      .filter(a => a.day === dayObj.day)
      .sort((a, b) => String(a.time).localeCompare(String(b.time)));

    let stepNum = 0;
    const altSeen = new Set();

    // Render Custom Anchors for this day first with ultra-prominent red-gold star markers + permanent tooltips!
    dayCustomAnchors.forEach(anchor => {
      if (!anchor.lat || !anchor.lng) return;
      const lat = Number(anchor.lat);
      const lng = Number(anchor.lng);
      const pt = [lat, lng];
      boundsPts.push(pt);
      routeCoords.push(pt);

      const tMeta = TYPE_META[anchor.type] || TYPE_META.must_do;
      const icon = L.divIcon({
        className: "",
        html: `<div class="cm-marker confirmed-star">${tMeta.icon}</div>`,
        iconSize: [38, 38],
        iconAnchor: [19, 19]
      });

      const marker = L.marker(pt, { icon, zIndexOffset: 1100 }).addTo(activeRouteLayer);
      marker.bindTooltip(`★ ${anchor.time} ${anchor.name}`, {
        permanent: true,
        direction: "top",
        offset: [0, -20],
        className: "cm-confirmed-tooltip"
      });
      marker.bindPopup(
        buildPopupHtml(
          {
            name: anchor.name,
            en: anchor.address || anchor.name,
            grabAddress: anchor.address || anchor.name,
            lat,
            lng,
            mobility: "high",
            mobilityText: tMeta.badge,
            desc: anchor.note || "已确定的专属日程锚点。"
          },
          {
            isConfirmed: true,
            confirmedTime: `${dayObj.date} ${anchor.time}`,
            bookingRef: anchor.bookingRef,
            confirmedNote: anchor.note,
            kicker: `${tMeta.badge} · Day ${dayObj.day}`
          }
        )
      );
      marker.on("click", () => highlightCard(`custom_${anchor.id}`));
      activeMarkersByKey[`custom_${anchor.id}`] = marker;
      prevPlace = { lat, lng };
    });

    // Render Standard / Locked Day Slots
    dayObj.slots.forEach(slot => {
      const opt = getSelectedOption(slot);
      const place = resolvePlace(opt.placeId);
      if (!place) return;
      stepNum += 1;

      const lockInfo = state.confirmedSlots[slot.id];
      const isLocked = Boolean(lockInfo);
      const pt = [place.lat, place.lng];
      boundsPts.push(pt);
      routeCoords.push(pt);

      if (prevPlace && (Math.abs(prevPlace.lat - place.lat) > 0.002 || Math.abs(prevPlace.lng - place.lng) > 0.002)) {
        const est = estimateDriveMins(prevPlace.lat, prevPlace.lng, place.lat, place.lng);
        if (est.mins > 0) {
          L.marker([(prevPlace.lat + place.lat) / 2, (prevPlace.lng + place.lng) / 2], {
            interactive: false,
            icon: L.divIcon({
              className: "",
              html: `<div class="route-time-badge">🚗 ${est.mins}分</div>`,
              iconSize: [64, 22],
              iconAnchor: [32, 11]
            })
          }).addTo(activeRouteLayer);
        }
      }

      const coordKey = `${place.lat.toFixed(4)},${place.lng.toFixed(4)}`;
      let displayLat = place.lat;
      let displayLng = place.lng;
      if (seenPrimaryCoords.has(coordKey)) {
        displayLat += 0.00042 * stepNum;
        displayLng += 0.00042;
      }
      seenPrimaryCoords.add(coordKey);

      const isFestivalStop = Boolean(place.festival || dayObj.festival);
      const tMeta = isLocked ? TYPE_META[lockInfo.type] || TYPE_META.must_do : null;

      const markerIcon = isLocked
        ? L.divIcon({
            className: "",
            html: `<div class="cm-marker confirmed-star">★</div>`,
            iconSize: [38, 38],
            iconAnchor: [19, 19]
          })
        : L.divIcon({
            className: "",
            html: `<div class="cm-marker primary ${isFestivalStop ? "festival" : ""} pulse">${stepNum}</div>`,
            iconSize: [34, 34],
            iconAnchor: [17, 17]
          });

      const marker = L.marker([displayLat, displayLng], {
        icon: markerIcon,
        zIndexOffset: isLocked ? 1050 + stepNum : 700 + stepNum
      }).addTo(activeRouteLayer);

      if (isLocked) {
        const shortTitle = (place.shortName || place.name).replace(/（.*?）/g, "");
        marker.bindTooltip(`★ ${lockInfo.time || slot.time} ${shortTitle}`, {
          permanent: true,
          direction: "top",
          offset: [0, -20],
          className: "cm-confirmed-tooltip"
        });
      }

      marker.bindPopup(
        buildPopupHtml(place, {
          isConfirmed: isLocked,
          confirmedTime: isLocked ? `${dayObj.date} ${lockInfo.time || slot.time}` : "",
          bookingRef: isLocked ? lockInfo.bookingRef : "",
          confirmedNote: isLocked ? lockInfo.note : "",
          kicker: isLocked
            ? `${tMeta.badge} · Day ${dayObj.day}（第 ${stepNum} 站）`
            : `○ 待定推荐 · Day ${dayObj.day} 第 ${stepNum} 站 · ${slot.time}`,
          overrideDesc: opt.overrideDesc
        })
      );

      marker.on("click", () => highlightCard(slot.id));
      activeMarkersByKey[slot.id] = marker;
      prevPlace = place;

      // Show dashed alt pins only when slot is NOT locked
      if (state.showAlts && !isLocked) {
        slot.options.forEach(altOpt => {
          if (altOpt.id === opt.id) return;
          const altPlace = resolvePlace(altOpt.placeId);
          if (!altPlace || altPlace.isHotel) return;
          const altKey = `${slot.id}_${altPlace.id}`;
          if (altSeen.has(altKey)) return;
          altSeen.add(altKey);

          const altIcon = L.divIcon({
            className: "",
            html: `<div class="cm-marker alt" title="备选：${escapeAttr(altPlace.name)}">✦</div>`,
            iconSize: [28, 28],
            iconAnchor: [14, 14]
          });
          const altMarker = L.marker([altPlace.lat, altPlace.lng], {
            icon: altIcon,
            zIndexOffset: 300
          }).addTo(altMarkersLayer);

          altMarker.bindPopup(
            buildPopupHtml(altPlace, {
              isAlt: true,
              slotId: slot.id,
              optionId: altOpt.id,
              kicker: `🔀 可切换备选（${slot.time} ${slot.period} · ${altOpt.label}）`
            })
          );
          boundsPts.push([altPlace.lat, altPlace.lng]);
        });
      }
    });

    if (routeCoords.length >= 2) {
      L.polyline(routeCoords, {
        color: dayObj.festival ? "#f3a7bf" : "#9bd4c5",
        weight: 9,
        opacity: 0.45,
        lineJoin: "round"
      }).addTo(activeRouteLayer);
      L.polyline(routeCoords, {
        color: dayObj.festival ? "#c6456c" : "#1d5c4e",
        weight: 4,
        opacity: 0.92,
        dashArray: "8 6",
        lineJoin: "round"
      }).addTo(activeRouteLayer);
    }

    if (shouldFit && boundsPts.length) {
      map.fitBounds(L.latLngBounds(boundsPts), { padding: [60, 60], maxZoom: 14.5 });
    }

    const dayConfCount = getConfirmedCountForDay(dayObj.day);
    statusPill.textContent = `📍 Day ${dayObj.day}（${dayObj.date}）· ${dayConfCount > 0 ? `⭐ ${dayConfCount}项已确定` : "均为待定推荐"}`;
  }

  // Dedicated Map Mode: ⭐ Show ONLY Confirmed Anchors (Booked Hotels + Must-Eat + Must-Do)
  function renderConfirmedOnlyMap(shouldFit) {
    const summary = getAllConfirmedSummary();
    const bounds = [];

    // Confirmed Stage 1 & 2 Hotels
    if (state.stage1Confirmed) {
      const p1 = resolvePlace("HOTEL_STAGE_1");
      const m1 = L.marker([p1.lat, p1.lng], {
        icon: L.divIcon({
          className: "",
          html: `<div class="cm-marker hotel-confirmed">🏨</div>`,
          iconSize: [38, 38],
          iconAnchor: [19, 19]
        }),
        zIndexOffset: 1000
      }).addTo(activeRouteLayer);
      m1.bindTooltip(`🔒 前5晚已订 · ${p1.shortName}`, {
        permanent: true,
        direction: "top",
        offset: [0, -20],
        className: "cm-confirmed-tooltip"
      });
      m1.bindPopup(
        buildPopupHtml(p1, {
          isConfirmed: true,
          confirmedTime: "1月30日 15:00 – 2月4日 12:00（前5晚 · 东岸）",
          bookingRef: state.stage1Meta.bookingRef,
          confirmedNote: state.stage1Meta.note,
          kicker: "🔒 已预订住宿 · 阶段一（东岸大宅）"
        })
      );
      bounds.push([p1.lat, p1.lng]);
    }

    if (state.stage2Confirmed) {
      const p2 = resolvePlace("HOTEL_STAGE_2");
      const m2 = L.marker([p2.lat, p2.lng], {
        icon: L.divIcon({
          className: "",
          html: `<div class="cm-marker hotel-confirmed">🏨</div>`,
          iconSize: [38, 38],
          iconAnchor: [19, 19]
        }),
        zIndexOffset: 1000
      }).addTo(activeRouteLayer);
      m2.bindTooltip(`🔒 后3晚已订 · ${p2.shortName}`, {
        permanent: true,
        direction: "top",
        offset: [0, -20],
        className: "cm-confirmed-tooltip"
      });
      m2.bindPopup(
        buildPopupHtml(p2, {
          isConfirmed: true,
          confirmedTime: "2月4日 15:00 – 2月7日 11:00（后3晚 · 西岸宁曼）",
          bookingRef: state.stage2Meta.bookingRef,
          confirmedNote: state.stage2Meta.note,
          kicker: "🔒 已预订住宿 · 阶段二（西岸独栋）"
        })
      );
      bounds.push([p2.lat, p2.lng]);
    }

    summary.items.forEach(item => {
      if (!item.lat || !item.lng) return;
      const tMeta = TYPE_META[item.type] || TYPE_META.must_do;
      const m = L.marker([item.lat, item.lng], {
        icon: L.divIcon({
          className: "",
          html: `<div class="cm-marker confirmed-star">${tMeta.icon}</div>`,
          iconSize: [38, 38],
          iconAnchor: [19, 19]
        }),
        zIndexOffset: 1100
      }).addTo(activeRouteLayer);
      const shortItemName = item.name.replace(/（.*?）/g, "");
      m.bindTooltip(`D${item.day} ${item.time} · ${shortItemName}`, {
        permanent: true,
        direction: "top",
        offset: [0, -20],
        className: "cm-confirmed-tooltip"
      });
      m.bindPopup(
        buildPopupHtml(item.place, {
          isConfirmed: true,
          confirmedTime: `Day ${item.day}（${item.date}） ${item.time}`,
          bookingRef: item.bookingRef,
          confirmedNote: item.note,
          kicker: `${tMeta.badge} · Day ${item.day}`
        })
      );
      bounds.push([item.lat, item.lng]);
    });

    const statusPill = document.getElementById("map-status-pill");
    if (bounds.length === 0) {
      map.setView([18.788, 98.985], 13);
      statusPill.textContent = "⭐ 目前仅日期已定 · 锁定住宿或必吃/必体验后会在此高亮";
      return;
    }

    if (shouldFit) {
      if (bounds.length === 1) map.setView(bounds[0], 14.5);
      else map.fitBounds(L.latLngBounds(bounds), { padding: [65, 65], maxZoom: 14.5 });
    }
    statusPill.textContent = `⭐ 已确定锚点地图 · ${summary.hotelsConfirmedCount}段住宿 + ${summary.items.length}项必吃/必体验`;
  }

  function renderOverviewMap(shouldFit) {
    const bounds = [];
    const cat = state.overviewCat;
    const summary = getAllConfirmedSummary();
    const confirmedPlaceIds = new Set(summary.items.map(i => i.place && i.place.id));

    if (cat === "all" || cat === "hotel") {
      Object.values(getAllHotels()).forEach(h => {
        const isConf =
          (h.stage === 1 && state.stage1Hotel === h.id && state.stage1Confirmed) ||
          (h.stage === 2 && state.stage2Hotel === h.id && state.stage2Confirmed);
        const p = hotelToPlace(h, isConf ? "🔒 已预订住宿" : "候选酒店", isConf);
        const icon = L.divIcon({
          className: "",
          html: `<div class="cm-marker ${isConf ? "hotel-confirmed" : "overview cat-hotel"}">🏨</div>`,
          iconSize: isConf ? [38, 38] : [30, 30],
          iconAnchor: isConf ? [19, 19] : [15, 15]
        });
        const m = L.marker([p.lat, p.lng], { icon, zIndexOffset: isConf ? 950 : 300 }).addTo(overviewLayer);
        if (isConf) {
          m.bindTooltip(`🔒 已订 · ${h.name}`, {
            permanent: true,
            direction: "top",
            offset: [0, -20],
            className: "cm-confirmed-tooltip"
          });
        }
        m.bindPopup(buildPopupHtml(p, { isConfirmed: isConf, kicker: isConf ? "🔒 已预订入住酒店" : "○ 清迈推荐候选酒店" }));
        bounds.push([p.lat, p.lng]);
      });
    }

    const catIcons = { attraction: "🌺", food: "🍜", relax: "💆", market: "🛍️" };
    Object.values(PLACES).forEach(p => {
      if (cat !== "all" && p.cat !== cat) return;
      const isConf = confirmedPlaceIds.has(p.id);
      const icon = L.divIcon({
        className: "",
        html: isConf
          ? `<div class="cm-marker confirmed-star">★</div>`
          : `<div class="cm-marker overview cat-${p.cat}">${catIcons[p.cat] || "📍"}</div>`,
        iconSize: isConf ? [38, 38] : [30, 30],
        iconAnchor: isConf ? [19, 19] : [15, 15]
      });
      const m = L.marker([p.lat, p.lng], { icon, zIndexOffset: isConf ? 900 : 200 }).addTo(overviewLayer);
      if (isConf) {
        m.bindTooltip(`★ 已确定 · ${p.name.replace(/（.*?）/g, "")}`, {
          permanent: true,
          direction: "top",
          offset: [0, -20],
          className: "cm-confirmed-tooltip"
        });
      }
      m.bindPopup(buildPopupHtml(p, { isConfirmed: isConf, kicker: isConf ? "🔒 已确定必去/必吃" : "○ 9日待定候选地点" }));
      bounds.push([p.lat, p.lng]);
    });

    // Also include custom confirmed anchors in overview
    state.customAnchors.forEach(a => {
      if (!a.lat || !a.lng) return;
      const tMeta = TYPE_META[a.type] || TYPE_META.must_do;
      const m = L.marker([Number(a.lat), Number(a.lng)], {
        icon: L.divIcon({
          className: "",
          html: `<div class="cm-marker confirmed-star">${tMeta.icon}</div>`,
          iconSize: [38, 38],
          iconAnchor: [19, 19]
        }),
        zIndexOffset: 1000
      }).addTo(overviewLayer);
      m.bindTooltip(`★ D${a.day} ${a.time} ${a.name}`, {
        permanent: true,
        direction: "top",
        offset: [0, -20],
        className: "cm-confirmed-tooltip"
      });
      bounds.push([Number(a.lat), Number(a.lng)]);
    });

    if (shouldFit && bounds.length) {
      map.fitBounds(L.latLngBounds(bounds), { padding: [48, 48], maxZoom: 13.5 });
    }
  }

  function flyToPlace(place, markerKey = null) {
    const mapCol = document.getElementById("map-column");
    const collapseBtn = document.getElementById("btn-toggle-map-collapse");
    let wasCollapsed = false;
    if (mapCol && mapCol.classList.contains("is-collapsed")) {
      mapCol.classList.remove("is-collapsed");
      wasCollapsed = true;
      if (collapseBtn) {
        collapseBtn.setAttribute("aria-pressed", "false");
        collapseBtn.textContent = "▾ 收起地图";
      }
    }
    if (window.innerWidth <= 759 && !document.body.classList.contains("mobile-map-fullscreen")) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    const doFly = () => {
      if (wasCollapsed) map.invalidateSize();
      map.flyTo([place.lat, place.lng], 15, { duration: 0.7 });
      if (markerKey && activeMarkersByKey[markerKey]) {
        setTimeout(() => activeMarkersByKey[markerKey].openPopup(), 380);
      } else {
        setTimeout(() => {
          L.popup({ maxWidth: 310 })
            .setLatLng([place.lat, place.lng])
            .setContent(buildPopupHtml(place))
            .openOn(map);
        }, 420);
      }
    };
    if (wasCollapsed) setTimeout(doFly, 240);
    else doFly();
  }

  function highlightCard(key) {
    document.querySelectorAll(".slot-card").forEach(el => el.classList.remove("active-focus"));
    const card = document.querySelector(`.slot-card[data-card-key="${key}"]`);
    if (card) {
      card.classList.add("active-focus");
      card.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  // ---------- Render Global Confirmation Status Strip ----------
  function renderConfirmStrip() {
    const summary = getAllConfirmedSummary();
    const h1 = getHotelById(state.stage1Hotel);
    const h2 = getHotelById(state.stage2Hotel);

    document.getElementById("nav-confirmed-count").textContent = summary.totalBadgeCount;

    document.getElementById("confirm-strip").innerHTML = `
      <div class="confirm-strip-top">
        <div class="confirm-strip-title">
          <span>🔒 已敲定骨架：</span>
          <span style="font-weight:500;color:var(--text-muted);">机票与8晚独栋已锁定，其余景点餐馆可随时切换</span>
        </div>
        <button class="text-link-btn" id="btn-strip-open-hub">查看已确定总表 →</button>
      </div>
      <div class="confirm-pills">
        <button class="status-pill is-locked" data-strip-action="confirmed">✈️ 1/30 21:50抵 · 2/7 23:05返</button>
        <button class="status-pill ${state.stage1Confirmed ? "is-locked" : "is-pending"}" data-strip-action="hotels">
          ${state.stage1Confirmed ? `🔒 前5晚东岸：${escapeHtml(h1.shortName || h1.name)}` : "○ 前5晚住宿：待定"}
        </button>
        <button class="status-pill ${state.stage2Confirmed ? "is-locked" : "is-pending"}" data-strip-action="hotels">
          ${state.stage2Confirmed ? `🔒 后3晚西岸：${escapeHtml(h2.shortName || h2.name)}` : "○ 后3晚住宿：待定"}
        </button>
        <button class="status-pill ${summary.items.length > 0 ? "is-locked" : "is-pending"}" data-strip-action="confirmed">
          ⭐ 已锁定 ${summary.items.length} 项核心节点
        </button>
      </div>
    `;

    document.getElementById("btn-strip-open-hub").addEventListener("click", () => switchTab("confirmed"));
    document.querySelectorAll("[data-strip-action]").forEach(btn => {
      btn.addEventListener("click", () => switchTab(btn.dataset.stripAction));
    });
  }

  // ---------- Render Tab 1: Itinerary ----------
  function selectDay(dayNum, scrollTop = false) {
    const clamped = Math.max(1, Math.min(DAYS.length, dayNum));
    state.activeDay = clamped;
    state.mapMode = "day";
    if (clamped === 8 && !state.showParade) {
      state.showParade = true;
      renderParadeOverlay();
    }
    document.querySelectorAll(".scenario-btn").forEach(b => b.classList.remove("active"));
    saveState();
    renderDayRibbon();
    renderActiveDay();
    renderMap(true);
    if (scrollTop) {
      document.getElementById("panel-column").scrollTop = 0;
      if (window.innerWidth <= 759) window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function renderDayRibbon() {
    const ribbon = document.getElementById("day-ribbon");
    const dayBtns = DAYS.map(d => {
      const isActive = d.day === state.activeDay;
      const confCount = getConfirmedCountForDay(d.day);
      return `
        <button class="day-pill ${isActive ? "active" : ""} ${d.festival ? "festival" : ""}"
                data-day="${d.day}" role="tab" aria-selected="${isActive}">
          <div class="day-pill-top">
            <span>D${d.day}${confCount > 0 ? `<span class="day-pill-confirmed-dot" title="当天有${confCount}项已确定事项">★${confCount}</span>` : ""}</span>
            <span>${d.weekday}</span>
          </div>
          <div class="day-pill-date">${d.date}</div>
          <div class="day-pill-tag">${d.festival ? "🌺" : ""}${d.shortTag}</div>
        </button>
      `;
    }).join("");

    const overviewTile = `
      <button class="day-pill overview-shortcut" id="btn-day-grid-overview" type="button" title="在清迈地图总览全部9天地点">
        <span style="font-size:15px;">🗺️</span>
        <span style="font-size:11.5px;font-weight:800;">9日全图</span>
      </button>
    `;
    ribbon.innerHTML = dayBtns + overviewTile;

    const prevBtn = document.getElementById("btn-prev-day");
    const nextBtn = document.getElementById("btn-next-day");
    if (prevBtn) prevBtn.disabled = state.activeDay <= 1;
    if (nextBtn) nextBtn.disabled = state.activeDay >= DAYS.length;
  }

  function renderActiveDay() {
    const dayObj = getDayObj(state.activeDay);
    const isHotelConfirmed = dayObj.hotelStage === 1 ? state.stage1Confirmed : state.stage2Confirmed;
    const hotel = getHotelById(dayObj.hotelStage === 1 ? state.stage1Hotel : state.stage2Hotel);
    const hotelMeta = dayObj.hotelStage === 1 ? state.stage1Meta : state.stage2Meta;

    const heroEl = document.getElementById("day-hero");
    heroEl.className = `day-hero ${dayObj.festival ? "festival-hero" : ""}`;
    heroEl.innerHTML = `
      <div class="day-hero-badges">
        <span class="badge ${dayObj.festival ? "rose" : "teal"}">Day ${dayObj.day} · 2027年${dayObj.date}（${dayObj.weekday}）</span>
        <span class="badge ${dayObj.festival ? "rose" : "gold"}">${dayObj.lunar}</span>
        ${dayObj.day === 1 || dayObj.day === 9 ? `<span class="slot-status-badge confirmed">✅ 往返日期已确定</span>` : ""}
        ${dayObj.day === 8 ? `<button class="badge rose" style="border:none;cursor:pointer;" id="btn-hero-parade">🌺 地图高亮花车路线</button>` : ""}
      </div>
      <h2>${dayObj.title}</h2>
      <p class="day-hero-summary">${dayObj.summary}</p>
      <div class="day-hotel-banner" style="${isHotelConfirmed ? "background:#fff4ec;border:1.5px solid var(--confirmed-border);" : ""}">
        <span>
          ${isHotelConfirmed ? `<strong style="color:var(--confirmed-dark);">🔒 已预订住宿：</strong>` : `<span style="color:var(--text-muted);">○ 待定推荐住宿：</span>`}
          <strong>${escapeHtml(hotel.name)}</strong>（${escapeHtml(hotel.area)}）
          ${isHotelConfirmed && hotelMeta.bookingRef ? `<br/><small style="color:#8c2d19;">预订参考：${escapeHtml(hotelMeta.bookingRef)}</small>` : ""}
        </span>
        <button class="text-link-btn" id="btn-change-hotel-shortcut">${isHotelConfirmed ? "查看/修改 →" : "去预订锁定 →"}</button>
      </div>
    `;

    // Custom confirmed anchors for this day
    const dayCustomAnchors = state.customAnchors
      .filter(a => a.day === dayObj.day)
      .sort((a, b) => String(a.time).localeCompare(String(b.time)));

    let totalDriveMins = 0;
    let doneCount = 0;
    let lockedCount = dayCustomAnchors.length;
    let prevPlace = dayObj.day === 1 ? null : hotelToPlace(hotel, "");

    const slotMeta = dayObj.slots.map((slot, idx) => {
      const opt = getSelectedOption(slot);
      const place = resolvePlace(opt.placeId);
      const lockInfo = state.confirmedSlots[slot.id];
      if (lockInfo) lockedCount += 1;
      if (state.doneSlots[slot.id]) doneCount += 1;
      let driveText = idx === 0 && dayObj.day === 1 ? "落地首站" : "酒店出发";
      if (prevPlace) {
        const est = estimateDriveMins(prevPlace.lat, prevPlace.lng, place.lat, place.lng);
        totalDriveMins += est.mins;
        driveText = est.mins === 0 ? "原地/步行" : `约 ${est.mins} 分钟车程`;
      }
      prevPlace = place;
      return { slot, opt, place, driveText, seq: idx + 1, lockInfo };
    });

    document.getElementById("day-metrics").innerHTML = `
      <div class="metric-box">
        <div class="metric-label">今日已确定锚点</div>
        <div class="metric-val" style="color:${lockedCount > 0 ? "var(--confirmed)" : "var(--text-muted)"};">
          ${lockedCount > 0 ? `⭐ ${lockedCount} 项已锁定` : "0 项（均待定）"}
        </div>
      </div>
      <div class="metric-box">
        <div class="metric-label">累计参考车程</div>
        <div class="metric-val">约 ${totalDriveMins} 分钟</div>
      </div>
      <div class="metric-box">
        <div class="metric-label">行程打卡进度</div>
        <div class="metric-val">${doneCount} / ${dayObj.slots.length} 站</div>
      </div>
    `;

    // Render Custom Confirmed Anchors at top of timeline (ultra-clear!)
    const customHtml = dayCustomAnchors
      .map(anchor => {
        const tMeta = TYPE_META[anchor.type] || TYPE_META.must_do;
        return `
          <article class="slot-card is-confirmed" data-card-key="custom_${anchor.id}">
            <div class="slot-head">
              <div class="slot-head-left">
                <span class="slot-seq confirmed">${tMeta.icon}</span>
                <div class="slot-time-meta">
                  <span class="slot-status-badge confirmed">${tMeta.badge}</span>
                </div>
              </div>
              <button class="action-chip locked-active" data-edit-custom="${anchor.id}">✏️ 编辑/删除</button>
            </div>
            <div class="slot-body">
              <div class="confirmed-detail-ribbon">
                <span class="confirmed-time-big">⏰ ${escapeHtml(anchor.time)}</span>
                <span>📍 ${escapeHtml(anchor.address || "已定位到清迈地图")}</span>
                ${anchor.bookingRef ? `<span><strong>🔖 ${escapeHtml(anchor.bookingRef)}</strong></span>` : ""}
              </div>
              <h3 class="slot-place-title" data-focus-custom="${anchor.id}">${escapeHtml(anchor.name)}</h3>
              ${anchor.note ? `<p class="slot-card-desc" style="margin-top:6px;">${escapeHtml(anchor.note)}</p>` : ""}
              <div class="slot-actions">
                <button class="action-chip primary" data-focus-custom="${anchor.id}">📍 地图星标定位</button>
                <a class="action-chip" href="${googleMapsUrl({ grabAddress: anchor.address || anchor.name, name: anchor.name })}" target="_blank" rel="noopener">🧭 Google Maps</a>
                <button class="action-chip" data-copy-addr="${escapeAttr(anchor.address || anchor.name)}">🚗 复制Grab地址</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    // Render Day Slots
    const slotsHtml = slotMeta
      .map(({ slot, opt, place, driveText, seq, lockInfo }) => {
        const isDone = Boolean(state.doneSlots[slot.id]);
        const isLocked = Boolean(lockInfo);
        const tMeta = isLocked ? TYPE_META[lockInfo.type] || TYPE_META.must_do : null;
        const mobClass =
          place.mobility === "high" ? "mobility-high" : place.mobility === "mid" ? "mobility-mid" : "mobility-caution";

        const dishHtml = place.elderDish
          ? `<div class="slot-recommend-box">
               <div><strong>👴 老人清淡必点：</strong>${place.elderDish}</div>
               ${place.coupleDish ? `<div style="margin-top:4px;"><strong>💑 夫妻可加点：</strong>${place.coupleDish}</div>` : ""}
             </div>`
          : `<div class="slot-recommend-box"><strong>✨ 游玩推荐：</strong>${place.recommend}</div>`;

        const lockedRibbon = isLocked
          ? `<div class="confirmed-detail-ribbon">
               <span class="confirmed-time-big">⏰ ${escapeHtml(lockInfo.time || slot.time)}</span>
               <span><strong>📍 地点已锁定</strong></span>
               ${lockInfo.bookingRef ? `<span>🔖 ${escapeHtml(lockInfo.bookingRef)}</span>` : ""}
               ${lockInfo.note ? `<div style="width:100%;margin-top:3px;">📝 ${escapeHtml(lockInfo.note)}</div>` : ""}
             </div>`
          : "";

        const optionsHtml =
          slot.options.length > 1
            ? isLocked
              ? `<div class="slot-options-drawer" style="background:#fff6f2;">
                   <div class="options-label" style="margin:0;color:var(--confirmed-dark);">
                     <span>🔒 此时段已锁定为必去/必吃，场景一键切换时将自动保护不被替换</span>
                     <button class="text-link-btn" style="color:var(--confirmed-dark);" data-open-slot-lock="${slot.id}">修改/解锁</button>
                   </div>
                 </div>`
              : `<div class="slot-options-drawer">
                   <div class="options-label">
                     <span>🔀 待定备选方案（共 ${slot.options.length} 个选项）</span>
                     <span>点选即同步地图</span>
                   </div>
                   <div class="option-pills">
                     ${slot.options
                       .map(o => {
                         const isSel = o.id === opt.id;
                         return `
                           <button class="option-choice ${isSel ? "selected" : ""}"
                                   data-select-slot="${slot.id}" data-select-opt="${o.id}">
                             <div class="opt-main">
                               <div class="opt-top">
                                 <span class="opt-badge">${o.label}</span>
                                 <span class="opt-name">${o.title}</span>
                               </div>
                               <div class="alt-reason">${o.reason}</div>
                             </div>
                             <span class="opt-switch-tag">${isSel ? "✓ 当前" : "切换"}</span>
                           </button>
                         `;
                       })
                       .join("")}
                   </div>
                 </div>`
            : "";

        return `
          <article class="slot-card ${isLocked ? "is-confirmed" : ""} ${isDone ? "is-done" : ""}" data-card-key="${slot.id}">
            <div class="slot-head">
              <div class="slot-head-left">
                <span class="slot-seq ${isLocked ? "confirmed" : dayObj.festival || place.festival ? "festival" : ""}">${isLocked ? "★" : seq}</span>
                <div class="slot-time-meta">
                  <span class="slot-status-badge ${isLocked ? "confirmed" : "pending"}">
                    ${isLocked ? tMeta.badge : "○ 待定推荐"}
                  </span>
                  <span>${isLocked ? escapeHtml(lockInfo.time || slot.time) : slot.time}</span>
                  <span class="slot-drive-chip">🚗 ${driveText}</span>
                </div>
              </div>
              <button class="slot-done-btn ${isDone ? "checked" : ""}" data-toggle-done="${slot.id}">
                ${isDone ? "✓ 已打卡" : "○ 打卡"}
              </button>
            </div>

            <div class="slot-body">
              ${lockedRibbon}
              <div class="slot-title-row">
                <div>
                  <h3 class="slot-place-title" data-focus-place="${opt.placeId}" data-focus-slot="${slot.id}">${escapeHtml(place.name)}</h3>
                  <div class="slot-place-en">${escapeHtml(place.en)}</div>
                </div>
              </div>

              <div class="slot-tags">
                <span class="tag-pill ${mobClass}">${escapeHtml(place.mobilityText)}</span>
                ${place.spiceLevel === "zero" ? `<span class="tag-pill mild">🥢 天生零辣</span>` : ""}
                ${place.spiceLevel === "mild" ? `<span class="tag-pill mild">🌿 可做完全不辣</span>` : ""}
                ${place.pricePerPerson ? `<span class="tag-pill">${escapeHtml(place.pricePerPerson)}</span>` : ""}
              </div>

              <p class="slot-card-desc">${escapeHtml(opt.overrideDesc || place.desc)}</p>
              ${dishHtml}
              <div class="slot-senior-box"><strong>👴 带老人贴士：</strong>${escapeHtml(place.seniorTip)}</div>

              <div class="slot-actions">
                <button class="action-chip ${isLocked ? "locked-active" : "lock-btn"}" data-open-slot-lock="${slot.id}">
                  ${isLocked ? "🔒 编辑已确定信息" : "📌 设为必吃/必体验"}
                </button>
                <button class="action-chip primary" data-focus-place="${opt.placeId}" data-focus-slot="${slot.id}">📍 地图定位</button>
                <a class="action-chip" href="${googleMapsUrl(place)}" target="_blank" rel="noopener">🧭 导航</a>
                <button class="action-chip" data-copy-addr="${escapeAttr(place.grabAddress || place.en)}">🚗 复制Grab</button>
              </div>
            </div>

            ${optionsHtml}
          </article>
        `;
      })
      .join("");

    document.getElementById("timeline-list").innerHTML = customHtml + slotsHtml;
    document.getElementById("day-footer-note").innerHTML = dayObj.tips;

    // Render bottom prev/next day bar for effortless browsing to Day 8 / Day 9
    const prevDay = DAYS.find(d => d.day === dayObj.day - 1);
    const nextDay = DAYS.find(d => d.day === dayObj.day + 1);
    document.getElementById("day-bottom-nav").innerHTML = `
      <button type="button" class="day-nav-big-btn" id="btn-bottom-prev" ${prevDay ? "" : "disabled"}>
        ${prevDay ? `‹ 上一天：D${prevDay.day} ${prevDay.date}（${prevDay.shortTag}）` : "已是第一天"}
      </button>
      <button type="button" class="day-nav-big-btn" id="btn-bottom-next" ${nextDay ? "" : "disabled"}>
        ${nextDay ? `下一天：D${nextDay.day} ${nextDay.date}（${nextDay.shortTag}） ›` : "已是返程日"}
      </button>
    `;
    document.getElementById("btn-bottom-prev")?.addEventListener("click", () => selectDay(dayObj.day - 1, true));
    document.getElementById("btn-bottom-next")?.addEventListener("click", () => selectDay(dayObj.day + 1, true));

    document.getElementById("btn-change-hotel-shortcut")?.addEventListener("click", () => switchTab("hotels"));
    document.getElementById("btn-hero-parade")?.addEventListener("click", () => {
      state.showParade = true;
      saveState();
      renderParadeOverlay();
      map.fitBounds(L.latLngBounds(FLOWER_PARADE_ROUTE), { padding: [55, 55] });
      showToast("🌺 已在地图上高亮2027鲜花节花车巡游路线！");
    });
  }

  // ---------- Render Tab 2: Confirmed Hub (已确定核心事项总览) ----------
  function renderConfirmedHub() {
    const summary = getAllConfirmedSummary();
    const h1 = getHotelById(state.stage1Hotel);
    const h2 = getHotelById(state.stage2Hotel);

    const hotelSection = `
      <div class="hub-section">
        <div class="hub-section-head">
          <h3>✈️ 1. 往返机票（北京 ⇄ 清迈）</h3>
          <span class="slot-status-badge confirmed">🔒 已出票确定</span>
        </div>
        <div class="hub-anchor-card">
          <div class="hub-anchor-top">
            <strong>🛫 去程：${TRIP_FLIGHTS.outbound.date} · ${TRIP_FLIGHTS.outbound.time}</strong>
            <span class="tag-pill" style="background:#fff;color:var(--confirmed-dark);">${TRIP_FLIGHTS.outbound.baggage}</span>
          </div>
          <div style="font-size:12.5px;color:var(--text-secondary);margin-top:4px;">${TRIP_FLIGHTS.outbound.note}</div>
        </div>
        <div class="hub-anchor-card">
          <div class="hub-anchor-top">
            <strong>🛬 返程：${TRIP_FLIGHTS.inbound.date} · ${TRIP_FLIGHTS.inbound.time}</strong>
            <span class="tag-pill" style="background:#fff;color:var(--confirmed-dark);">${TRIP_FLIGHTS.inbound.baggage}</span>
          </div>
          <div style="font-size:12.5px;color:var(--text-secondary);margin-top:4px;">${TRIP_FLIGHTS.inbound.note}</div>
        </div>
      </div>

      <div class="hub-section">
        <div class="hub-section-head">
          <h3>🏠 2. 已预订两段独栋住宿（实付 ¥8,604.13）</h3>
          <button class="text-link-btn" id="hub-go-hotels">查看住宿详情与房东模板 →</button>
        </div>
        ${
          state.stage1Confirmed
            ? `<div class="hub-anchor-card">
                 <div class="hub-anchor-top">
                   <span class="slot-status-badge confirmed">🔒 前5晚东岸（1/30 15:00 – 2/4 12:00）</span>
                   <button class="action-chip" data-hub-jump-hotel="1">📍 地图定位</button>
                 </div>
                 <div style="font-weight:700;font-size:15px;margin-top:6px;">${escapeHtml(h1.name)}</div>
                 <div style="font-size:12.5px;color:var(--text-secondary);margin-top:2px;">📍 ${escapeHtml(h1.area)}</div>
                 <div style="font-size:12.5px;color:#7a2e0e;margin-top:4px;">
                   ${state.stage1Meta.bookingRef ? `🔖 ${escapeHtml(state.stage1Meta.bookingRef)} · ` : ""}${escapeHtml(state.stage1Meta.note || "")}
                 </div>
               </div>`
            : `<div class="hub-empty" style="margin-bottom:8px;">○ 前5晚住宿待定</div>`
        }
        ${
          state.stage2Confirmed
            ? `<div class="hub-anchor-card">
                 <div class="hub-anchor-top">
                   <span class="slot-status-badge confirmed">🔒 后3晚西岸（2/4 15:00 – 2/7 11:00）</span>
                   <button class="action-chip" data-hub-jump-hotel="2">📍 地图定位</button>
                 </div>
                 <div style="font-weight:700;font-size:15px;margin-top:6px;">${escapeHtml(h2.name)}</div>
                 <div style="font-size:12.5px;color:var(--text-secondary);margin-top:2px;">📍 ${escapeHtml(h2.area)}</div>
                 <div style="font-size:12.5px;color:#7a2e0e;margin-top:4px;">
                   ${state.stage2Meta.bookingRef ? `🔖 ${escapeHtml(state.stage2Meta.bookingRef)} · ` : ""}${escapeHtml(state.stage2Meta.note || "")}
                 </div>
               </div>`
            : `<div class="hub-empty">○ 后3晚住宿待定</div>`
        }
      </div>
    `;

    const itemsHtml =
      summary.items.length === 0
        ? `<div class="hub-empty">
             目前尚未锁定具体的<strong>必吃餐厅</strong>或<strong>必体验项目</strong>。<br/>
             您可以随时在任意一天的行程卡片点 <strong>「📌 设为必吃/必体验」</strong>，或点击下方按钮新增自定义预约！
           </div>`
        : summary.items
            .map(item => {
              const tMeta = TYPE_META[item.type] || TYPE_META.must_do;
              return `
                <div class="hub-anchor-card">
                  <div class="hub-anchor-top">
                    <span class="slot-status-badge confirmed">${tMeta.badge}</span>
                    <span class="confirmed-time-big">Day ${item.day}（${item.date}）· ⏰ ${escapeHtml(item.time)}</span>
                  </div>
                  <div style="font-weight:700;font-size:15.5px;margin-top:7px;">${escapeHtml(item.name)}</div>
                  <div style="font-size:12.5px;color:var(--text-secondary);margin-top:2px;">📍 ${escapeHtml(item.address)}</div>
                  ${item.bookingRef || item.note ? `<div style="font-size:12.5px;color:#7a2e0e;margin-top:4px;">${item.bookingRef ? `🔖 ${escapeHtml(item.bookingRef)} · ` : ""}${escapeHtml(item.note)}</div>` : ""}
                  <div class="slot-actions" style="margin-top:8px;">
                    <button class="action-chip primary" data-hub-goto-day="${item.day}" data-hub-source="${item.source}" data-hub-id="${item.id}">📍 跳转当天与地图</button>
                    <button class="action-chip" data-hub-edit-source="${item.source}" data-hub-edit-id="${item.id}">✏️ 修改/解锁</button>
                  </div>
                </div>
              `;
            })
            .join("");

    document.getElementById("confirmed-hub").innerHTML = `
      <div class="hub-quick-actions">
        <button type="button" class="hub-quick-btn" id="hub-qa-nye">🏮 下一步建议：锁定「2月5日除夕年夜饭」</button>
        <button type="button" class="hub-quick-btn" id="hub-qa-rest">🛏️ 可选锁定：「2月7日红眼午休房 / 延退」</button>
      </div>
      ${hotelSection}
      <div class="hub-section">
        <div class="hub-section-head">
          <h3>⭐ 3. 已确定行程节点（航班 / 入住退房 / 必吃必体验 · 共 ${summary.items.length} 项）</h3>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="action-chip" id="hub-map-confirmed">🗺️ 仅看已确定地图</button>
            <button class="action-chip lock-btn" id="hub-add-new">＋ 新增必吃/必体验</button>
          </div>
        </div>
        ${itemsHtml}
      </div>
    `;

    document.getElementById("hub-qa-nye")?.addEventListener("click", () => openSlotLockModal("d7_s4"));
    document.getElementById("hub-qa-rest")?.addEventListener("click", () => openSlotLockModal("d9_s3"));
    document.getElementById("hub-go-hotels")?.addEventListener("click", () => switchTab("hotels"));
    document.getElementById("hub-add-new")?.addEventListener("click", () => openNewCustomModal(state.activeDay));
    document.getElementById("hub-map-confirmed")?.addEventListener("click", () => {
      state.mapMode = "confirmed";
      saveState();
      renderMap(true);
      showToast("⭐ 地图已切换为「仅看已确定事项」模式");
    });
  }

  // ---------- Scenario Switcher (Protects Confirmed Slots!) ----------
  function applyScenarioMode(mode) {
    const dayObj = getDayObj(state.activeDay);
    let changedCount = 0;
    let protectedCount = 0;

    dayObj.slots.forEach(slot => {
      if (state.confirmedSlots[slot.id]) {
        protectedCount++;
        return; // Never overwrite user-confirmed must-eat / must-do!
      }
      if (mode === "standard") {
        if (state.selections[slot.id] !== slot.defaultOpt) changedCount++;
        state.selections[slot.id] = slot.defaultOpt;
        return;
      }
      const match = slot.options.find(o => (o.modes || []).includes(mode));
      if (match && state.selections[slot.id] !== match.id) {
        state.selections[slot.id] = match.id;
        changedCount++;
      }
    });

    document.querySelectorAll(".scenario-btn").forEach(b => b.classList.toggle("active", b.dataset.mode === mode));
    saveState();
    renderActiveDay();
    renderMap(true);

    const names = {
      standard: "✨ 已恢复今日待定项为标准版",
      easy: "🛋️ 已将待定项切为「老人省力少步」",
      mild: "🍲 已将待定项切为「超清淡/中餐优先」",
      indoor: "☔ 已将待定项切为「避热/全室内空调」"
    };
    const protectMsg = protectedCount > 0 ? `（已自动保护 ${protectedCount} 项已确定事项）` : "";
    showToast(`${names[mode]}${protectMsg}`);
  }

  // ---------- Render Tab 3: Hotels & Budget ----------
  function getStageTotalCost(stageNum) {
    const h = getHotelById(stageNum === 1 ? state.stage1Hotel : state.stage2Hotel);
    const meta = stageNum === 1 ? state.stage1Meta : state.stage2Meta;
    if (meta && meta.totalPaid > 0) return Number(meta.totalPaid);
    if (h.totalPaid > 0) return Number(h.totalPaid);
    return (h.pricePerRoom || 800) * 2 * (h.nights || 4);
  }

  function renderHotelsTab() {
    const h1 = getHotelById(state.stage1Hotel);
    const h2 = getHotelById(state.stage2Hotel);
    const cost1 = getStageTotalCost(1);
    const cost2 = getStageTotalCost(2);
    const total = cost1 + cost2;
    const savedMin = Math.max(0, Math.round(10000 - total));
    const savedMax = Math.max(0, Math.round(15000 - total));

    const s1Badge = document.getElementById("stage1-lock-badge");
    s1Badge.className = `stage-lock-status ${state.stage1Confirmed ? "locked" : "pending"}`;
    s1Badge.textContent = state.stage1Confirmed ? `🔒 已预订 · 实付 ¥${cost1.toLocaleString("zh-CN", { minimumFractionDigits: 2 })}` : "○ 待定";

    const s2Badge = document.getElementById("stage2-lock-badge");
    s2Badge.className = `stage-lock-status ${state.stage2Confirmed ? "locked" : "pending"}`;
    s2Badge.textContent = state.stage2Confirmed ? `🔒 已预订 · 实付 ¥${cost2.toLocaleString("zh-CN", { minimumFractionDigits: 2 })}` : "○ 待定";

    document.getElementById("budget-calculator").innerHTML = `
      <div class="budget-top">
        <div>
          <div class="budget-label">8晚整套独栋住宿实付总计（前5晚东岸 + 后3晚西岸 · 4位成人）</div>
          <div class="budget-amount">¥${total.toLocaleString("zh-CN", { minimumFractionDigits: 2 })}</div>
        </div>
        <span class="budget-status in-budget">
          ${savedMin > 0 ? `🎉 比¥1万–1.5万预算省出 ¥${savedMin.toLocaleString()}–${savedMax.toLocaleString()}` : "✅ 落在原定预算区间"}
        </span>
      </div>
      <div class="budget-breakdown">
        <div class="budget-stage-item">
          <span>🔒 前5晚东岸（1/30–2/4）</span>
          <strong>${escapeHtml(h1.shortName || h1.name)}</strong>
          <span>实付 ¥${cost1.toLocaleString("zh-CN", { minimumFractionDigits: 2 })}（约 ¥${Math.round(cost1 / 5)}/晚整套）</span>
        </div>
        <div class="budget-stage-item">
          <span>🔒 后3晚西岸（2/4–2/7）</span>
          <strong>${escapeHtml(h2.shortName || h2.name)}</strong>
          <span>实付 ¥${cost2.toLocaleString("zh-CN", { minimumFractionDigits: 2 })}（约 ¥${Math.round(cost2 / 3)}/晚整套）</span>
        </div>
      </div>
      <div class="hotel-presets-bar">
        <div class="hotel-presets-label">💡 省出的住宿预算建议优先用于：全程7座商务包车 + 除夕顶配年夜饭 + 2月7日红眼航班午休房（约¥380）！</div>
      </div>
    `;

    const renderStageCards = (stageNum, containerId) => {
      const selectedId = stageNum === 1 ? state.stage1Hotel : state.stage2Hotel;
      const isStageLocked = stageNum === 1 ? state.stage1Confirmed : state.stage2Confirmed;
      const meta = stageNum === 1 ? state.stage1Meta : state.stage2Meta;
      const hotels = Object.values(getAllHotels()).filter(h => h.stage === stageNum);
      const container = document.getElementById(containerId);
      if (!container) return;

      container.innerHTML = hotels
        .map(h => {
          const isSel = stageNum <= 2 && h.id === selectedId;
          const isThisConfirmed = isSel && isStageLocked;
          const stageSum = h.totalPaid || h.pricePerRoom * (h.nights || 1);
          const perNightWhole = Math.round(stageSum / (h.nights || 1));
          return `
            <div class="hotel-card ${isThisConfirmed ? "confirmed-hotel" : isSel ? "selected-hotel" : ""}">
              <div class="hotel-top">
                <div>
                  <div style="margin-bottom:4px;">
                    ${
                      isThisConfirmed
                        ? `<span class="slot-status-badge confirmed">🔒 已预订付款 · 全站与地图红金高亮</span>`
                        : stageNum === 3
                        ? `<span class="slot-status-badge pending">⭐ 红眼航班可选午休加订</span>`
                        : `<span class="slot-status-badge pending">○ 备选住所</span>`
                    }
                  </div>
                  <h4 class="hotel-name">${escapeHtml(h.name)}</h4>
                  <div class="hotel-en">${escapeHtml(h.en)} · ${escapeHtml(h.area)}</div>
                </div>
                <div class="hotel-price">
                  <div class="hotel-price-main">${stageNum <= 2 ? `¥${Number(stageSum).toLocaleString("zh-CN", { minimumFractionDigits: 2 })}` : `约 ¥${stageSum}`}</div>
                  <div class="hotel-price-sub">${stageNum <= 2 ? `${h.nights}晚整套 · 约¥${perNightWhole}/晚` : "2月7日下午休整"}</div>
                </div>
              </div>
              ${
                h.dateRange
                  ? `<div class="confirmed-detail-ribbon" style="margin-top:8px;">
                       <span class="confirmed-time-big">📅 ${escapeHtml(h.dateRange)}</span>
                       ${h.host ? `<span>👤 ${escapeHtml(h.host)}</span>` : ""}
                     </div>`
                  : ""
              }
              <div class="slot-tags">
                <span class="tag-pill mobility-high">${escapeHtml(h.mobilityScore || "已确认")}</span>
                ${(h.tags || []).map(t => `<span class="tag-pill">${escapeHtml(t)}</span>`).join("")}
              </div>
              <p class="hotel-desc">${escapeHtml(h.highlights || "")}</p>
              <div class="slot-senior-box" style="margin-bottom:6px;">
                <strong>🏠 房屋与老人体验：</strong>${escapeHtml(h.elevator || "")}。${escapeHtml(h.mobilityNote || "")}<br/>
                <strong>🥣 早餐与周边：</strong>${escapeHtml(h.breakfast || "")}
              </div>
              <div class="hotel-foot">
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  <button class="action-chip" data-jump-hotel="${h.id}">📍 地图查看位置</button>
                  <a class="action-chip" href="${googleMapsUrl(h)}" target="_blank" rel="noopener">🧭 Google 导航</a>
                  <button class="action-chip" data-copy-addr="${escapeAttr(h.grabAddress || h.en)}">🚗 复制Grab地址</button>
                </div>
                ${
                  stageNum <= 2
                    ? `<button class="lock-hotel-btn ${isThisConfirmed ? "is-locked" : ""}" data-lock-hotel="${h.id}" data-stage="${stageNum}">
                         ${isThisConfirmed ? "🔒 编辑备注/实付" : "🔒 确认已预订"}
                       </button>`
                    : `<button class="action-chip lock-btn" data-open-slot-lock="d9_s3">📌 订妥后锁定到 Day 9</button>`
                }
              </div>
            </div>
          `;
        })
        .join("");
    };

    renderStageCards(1, "hotel-stage-1");
    renderStageCards(2, "hotel-stage-2");
    renderStageCards(3, "hotel-stage-3");
  }

  // ---------- Render Tab 4: Food Directory ----------
  function getFilteredFoods() {
    const filter = state.foodFilter;
    const q = (state.foodQuery || "").trim().toLowerCase();
    const foods = Object.values(PLACES).filter(p => p.cat === "food");
    return foods.filter(f => {
      const catOk = filter === "all" || (f.foodTags || []).includes(filter);
      if (!catOk) return false;
      if (!q) return true;
      const hay = `${f.name} ${f.en} ${f.desc} ${f.elderDish || ""} ${f.coupleDish || ""}`.toLowerCase();
      return hay.includes(q);
    });
  }

  function renderFoodTab() {
    const filtered = getFilteredFoods();
    const summary = getAllConfirmedSummary();
    const bookedByName = new Map();
    summary.items.forEach(it => {
      if (it.place && it.place.id) bookedByName.set(it.place.id, `🔒 已定 D${it.day} ${it.time}`);
    });

    const metaEl = document.getElementById("food-meta-bar");
    if (metaEl) {
      metaEl.innerHTML = `<span>当前显示 <strong>${filtered.length}</strong> 家老人友好精选餐厅</span><span>点击卡片「📍 地图定位」即时查看位置</span>`;
    }

    if (filtered.length === 0) {
      document.getElementById("food-grid").innerHTML = `<div class="hub-empty">没有找到匹配的餐厅，试试清空搜索词或点「全部推荐」</div>`;
      return;
    }

    document.getElementById("food-grid").innerHTML = filtered
      .map(f => {
        const bookedLabel = bookedByName.get(f.id);
        const spiceBadge =
          f.spiceLevel === "zero"
            ? `<span class="tag-pill mild">🥢 天生零辣</span>`
            : `<span class="tag-pill mobility-high">🌿 可全桌不辣</span>`;
        const reunionBadge = (f.foodTags || []).includes("reunion")
          ? `<span class="tag-pill" style="background:var(--rose-soft);color:var(--rose);">🏮 适合除夕年夜饭</span>`
          : "";
        return `
          <div class="food-card ${bookedLabel ? "is-booked-food" : ""}">
            <div class="food-head">
              <div>
                ${bookedLabel ? `<div style="margin-bottom:4px;"><span class="slot-status-badge confirmed">${escapeHtml(bookedLabel)}</span></div>` : ""}
                <h4 class="food-title">${f.name}</h4>
                <div class="hotel-en">${f.en}</div>
              </div>
              <span class="tag-pill" style="font-weight:700;color:var(--gold);background:var(--gold-soft);">${f.pricePerPerson}</span>
            </div>
            <div class="slot-tags">
              ${spiceBadge}
              ${reunionBadge}
              <span class="tag-pill">${f.mobilityText}</span>
            </div>
            <p class="food-desc">${f.desc}</p>
            <div class="dish-split">
              <div class="dish-box elder">
                <strong>👴 老人清淡必点</strong>
                ${f.elderDish}
              </div>
              <div class="dish-box couple">
                <strong>💑 夫妻可加点</strong>
                ${f.coupleDish}
              </div>
            </div>
            <div class="slot-actions">
              <button class="action-chip ${bookedLabel ? "locked-active" : "lock-btn"}" data-food-lock="${f.id}">${bookedLabel ? "📌 再加一顿/改期" : "📌 设为必吃（定日期时间）"}</button>
              <button class="action-chip primary" data-jump-place="${f.id}">📍 地图定位</button>
              <a class="action-chip" href="${googleMapsUrl(f)}" target="_blank" rel="noopener">🧭 导航</a>
              <button class="action-chip" data-copy-addr="${escapeAttr(f.grabAddress)}">🚗 复制Grab</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  // ---------- Render Tab 5: Toolbox ----------
  function renderToolbox() {
    document.getElementById("phrase-grid").innerHTML = PHRASES.map(
      (p, i) => `
      <button class="phrase-tile" data-phrase-idx="${i}">
        <div class="phrase-tile-zh">${p.zh}</div>
        <div class="phrase-tile-th">${p.thai}</div>
        <div class="phrase-tile-hint">👆 点击放大展示给服务员</div>
      </button>
    `
    ).join("");

    let checkedCount = 0;
    document.getElementById("packing-checklist").innerHTML = PACKING_LIST.map(item => {
      const checked = Boolean(state.packedItems[item.id]);
      if (checked) checkedCount += 1;
      return `
        <label class="check-item ${checked ? "checked" : ""}">
          <input type="checkbox" data-pack-id="${item.id}" ${checked ? "checked" : ""} />
          <span>${item.text}</span>
        </label>
      `;
    }).join("");

    const pct = Math.round((checkedCount / PACKING_LIST.length) * 100);
    const progText = document.getElementById("pack-progress-text");
    const progBar = document.getElementById("pack-bar-fill");
    const toggleAllBtn = document.getElementById("btn-toggle-pack-all");
    if (progText) progText.textContent = `已备齐 ${checkedCount} / ${PACKING_LIST.length} 项（${pct}%）`;
    if (progBar) progBar.style.width = `${pct}%`;
    if (toggleAllBtn) toggleAllBtn.textContent = checkedCount === PACKING_LIST.length ? "清空勾选" : "全部勾选";
  }

  // ---------- Confirm / Edit Modals ----------
  function populateModalSelects() {
    const daySel = document.getElementById("cf-day");
    daySel.innerHTML = DAYS.map(d => `<option value="${d.day}">D${d.day} · ${d.date} ${d.weekday}</option>`).join("");

    const presetSel = document.getElementById("cf-preset-place");
    const placeOpts = Object.values(PLACES)
      .map(p => `<option value="${p.id}">${p.cat === "food" ? "🍜 " : p.cat === "relax" ? "💆 " : "📍 "}${p.name}</option>`)
      .join("");
    presetSel.innerHTML = `<option value="">— 从清迈精选地点快选（或用右侧地图点选）—</option>${placeOpts}`;
  }

  function openSlotLockModal(slotId) {
    let slot = null;
    let dayObj = null;
    for (const d of DAYS) {
      const found = d.slots.find(s => s.id === slotId);
      if (found) {
        slot = found;
        dayObj = d;
        break;
      }
    }
    if (!slot) return;
    const opt = getSelectedOption(slot);
    const place = resolvePlace(opt.placeId);
    const existing = state.confirmedSlots[slotId];

    document.getElementById("cf-mode").value = "slot_lock";
    document.getElementById("cf-slot-id").value = slotId;
    document.getElementById("cf-edit-anchor-id").value = "";
    document.getElementById("cf-hotel-stage").value = "";

    document.getElementById("cm-modal-kicker").textContent = `📌 锁定 Day ${dayObj.day}（${dayObj.date}）行程节点`;
    document.getElementById("cm-modal-title").textContent = existing ? "编辑已确定事项" : "锁定为「已确定 · 必吃 / 必体验」";

    document.getElementById("cf-type-day-row").classList.remove("hidden");
    document.getElementById("cf-day").disabled = true;
    document.getElementById("cf-day").value = dayObj.day;
    document.getElementById("cf-type").value = existing ? existing.type : place.cat === "food" ? "must_eat" : "must_do";
    document.getElementById("cf-time-label").textContent = "精确预约时间 / 时段 *";
    document.getElementById("cf-time").value = existing ? existing.time : slot.time;
    document.getElementById("cf-booking-ref").value = existing ? existing.bookingRef : "";
    document.getElementById("cf-name-label").textContent = "已选地点（如需改地点请先切换备选或用自定义新增）";
    document.getElementById("cf-name").value = place.name;
    document.getElementById("cf-name").readOnly = true;
    document.getElementById("cf-location-block").classList.add("hidden");
    document.getElementById("cf-note-label").textContent = "必吃菜品 / 预约备注 / 老人注意事项";
    document.getElementById("cf-note").placeholder = "例如：已预订一楼无障碍圆桌，提前告知厨房完全不辣；必点清蒸鲈鱼...";
    document.getElementById("cf-note").value = existing ? existing.note : "";

    const unlockBtn = document.getElementById("btn-cf-unlock");
    unlockBtn.classList.toggle("hidden", !existing);
    unlockBtn.textContent = "解除锁定（恢复为待定）";

    document.getElementById("confirm-modal").classList.remove("hidden");
  }

  function openNewCustomModal(defaultDay = state.activeDay, prefillPlace = null, editAnchor = null) {
    document.getElementById("cf-mode").value = "custom_anchor";
    document.getElementById("cf-slot-id").value = "";
    document.getElementById("cf-edit-anchor-id").value = editAnchor ? editAnchor.id : "";
    document.getElementById("cf-hotel-stage").value = "";

    document.getElementById("cm-modal-kicker").textContent = editAnchor ? "✏️ 修改已确定事项" : "📌 新增已确定必吃 / 必体验 / 航班";
    document.getElementById("cm-modal-title").textContent = editAnchor ? `编辑：${editAnchor.name}` : "添加精确时间与地点的已确定事项";

    document.getElementById("cf-type-day-row").classList.remove("hidden");
    document.getElementById("cf-day").disabled = false;
    document.getElementById("cf-day").value = editAnchor ? editAnchor.day : defaultDay;
    document.getElementById("cf-type").value = editAnchor
      ? editAnchor.type
      : prefillPlace && prefillPlace.cat === "food"
      ? "must_eat"
      : "must_eat";

    document.getElementById("cf-time-label").textContent = "精确预约时间 / 航班时间 *";
    document.getElementById("cf-time").value = editAnchor ? editAnchor.time : "18:30";
    document.getElementById("cf-booking-ref").value = editAnchor ? editAnchor.bookingRef : "";

    document.getElementById("cf-name-label").textContent = "地点 / 餐厅 / 项目名称 *";
    document.getElementById("cf-name").readOnly = false;
    document.getElementById("cf-name").value = editAnchor ? editAnchor.name : prefillPlace ? prefillPlace.name : "";

    document.getElementById("cf-location-block").classList.remove("hidden");
    document.getElementById("cf-preset-place").value = prefillPlace ? prefillPlace.id : "";
    document.getElementById("cf-address").value = editAnchor
      ? editAnchor.address
      : prefillPlace
      ? prefillPlace.grabAddress || prefillPlace.en
      : "";
    document.getElementById("cf-lat").value = editAnchor ? editAnchor.lat : prefillPlace ? prefillPlace.lat : 18.7885;
    document.getElementById("cf-lng").value = editAnchor ? editAnchor.lng : prefillPlace ? prefillPlace.lng : 98.9885;
    document.getElementById("cf-note-label").textContent = "必吃菜品 / 预约备注 / 老人注意事项";
    document.getElementById("cf-note").placeholder = "例如：已预订一楼无障碍圆桌，提前告知厨房完全不辣；必点清蒸鲈鱼...";
    document.getElementById("cf-note").value = editAnchor
      ? editAnchor.note
      : prefillPlace && prefillPlace.elderDish
      ? `老人必点：${prefillPlace.elderDish}`
      : "";

    const unlockBtn = document.getElementById("btn-cf-unlock");
    unlockBtn.classList.toggle("hidden", !editAnchor);
    unlockBtn.textContent = "删除该已确定事项";

    document.getElementById("confirm-modal").classList.remove("hidden");
  }

  function openHotelLockModal(hotelId, stageNum, isCustomNew = false) {
    const h = isCustomNew ? null : getHotelById(hotelId);
    const isAlreadyLocked =
      !isCustomNew &&
      ((stageNum === 1 && state.stage1Hotel === hotelId && state.stage1Confirmed) ||
        (stageNum === 2 && state.stage2Hotel === hotelId && state.stage2Confirmed));
    const meta = stageNum === 1 ? state.stage1Meta : state.stage2Meta;

    document.getElementById("cf-mode").value = isCustomNew ? "custom_hotel" : "hotel_lock";
    document.getElementById("cf-slot-id").value = hotelId || "";
    document.getElementById("cf-edit-anchor-id").value = "";
    document.getElementById("cf-hotel-stage").value = stageNum;

    document.getElementById("cm-modal-kicker").textContent =
      stageNum === 1 ? "🏠 管理前5晚已预订住宿（1月30日–2月4日 · 东岸）" : "🏠 管理后3晚已预订住宿（2月4日–2月7日 · 西岸宁曼）";
    document.getElementById("cm-modal-title").textContent = isCustomNew
      ? "手动录入其他住宿坐标与实付"
      : isAlreadyLocked
      ? `管理已预订住宿：${h.shortName || h.name}`
      : `确认已预订：${h.name}`;

    document.getElementById("cf-type-day-row").classList.add("hidden");
    document.getElementById("cf-time-label").textContent = "本段住宿实付总价（元 RMB）*";
    document.getElementById("cf-time").value = h ? String(h.totalPaid || h.pricePerRoom) : "3500";
    document.getElementById("cf-booking-ref").value = isAlreadyLocked ? meta.bookingRef : "";
    document.getElementById("cf-name-label").textContent = "已预订酒店名称 *";
    document.getElementById("cf-name").readOnly = !isCustomNew;
    document.getElementById("cf-name").value = h ? h.name : "";

    document.getElementById("cf-location-block").classList.toggle("hidden", !isCustomNew);
    if (isCustomNew) {
      document.getElementById("cf-preset-place").value = "";
      document.getElementById("cf-address").value = "";
      document.getElementById("cf-lat").value = stageNum === 1 ? 18.795 : 18.782;
      document.getElementById("cf-lng").value = stageNum === 1 ? 98.972 : 99.003;
    }
    document.getElementById("cf-note-label").textContent = "房型确认与老人入住备注";
    document.getElementById("cf-note").placeholder = "例如：已订2间相邻静音房，靠近电梯，步入式淋浴间，含双早...";
    document.getElementById("cf-note").value = isAlreadyLocked ? meta.note : "已备注两间相邻房 + 靠近电梯 + 步入式淋浴间";

    const unlockBtn = document.getElementById("btn-cf-unlock");
    unlockBtn.classList.toggle("hidden", !isAlreadyLocked);
    unlockBtn.textContent = "取消预订锁定（恢复为待定）";

    document.getElementById("confirm-modal").classList.remove("hidden");
  }

  function closeConfirmModal() {
    document.getElementById("confirm-modal").classList.add("hidden");
  }

  // ---------- Navigation & Phrase Modal ----------
  function switchTab(tabName) {
    state.activeTab = tabName;
    saveState();
    document.querySelectorAll(".nav-tab").forEach(btn => btn.classList.toggle("active", btn.dataset.tab === tabName));
    document.querySelectorAll(".tab-view").forEach(v => v.classList.toggle("active", v.id === `view-${tabName}`));
    document.getElementById("panel-column").scrollTop = 0;
  }

  function openPhraseModal(idx) {
    const p = PHRASES[idx];
    if (!p) return;
    document.getElementById("modal-tag").textContent = p.tag;
    document.getElementById("modal-thai").textContent = p.thai;
    document.getElementById("modal-phonetic").textContent = `发音参考：${p.phonetic}`;
    document.getElementById("modal-zh").textContent = p.zh;
    document.getElementById("modal-en").textContent = p.en;
    document.getElementById("modal-copy-thai").onclick = () => copyText(p.thai, "已复制泰文短语");
    document.getElementById("phrase-modal").classList.remove("hidden");
  }

  // ---------- Event Wiring ----------
  function bindEvents() {
    // Primary Tabs
    document.querySelectorAll(".nav-tab").forEach(btn => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    // Header "Add Confirmed" & Day Bottom "Add Anchor"
    document.getElementById("btn-add-confirmed").addEventListener("click", () => openNewCustomModal(state.activeDay));
    document.getElementById("btn-add-day-anchor").addEventListener("click", () => openNewCustomModal(state.activeDay));

    // Day Ribbon + Prev/Next Day + 9-Day Overview Shortcut
    document.getElementById("day-ribbon").addEventListener("click", e => {
      if (e.target.closest("#btn-day-grid-overview")) {
        state.mapMode = "all";
        saveState();
        renderMap(true);
        showToast("🗺️ 地图已切换为 9 日清迈全景总览");
        return;
      }
      const btn = e.target.closest(".day-pill[data-day]");
      if (!btn) return;
      selectDay(Number(btn.dataset.day), false);
    });

    document.getElementById("btn-prev-day").addEventListener("click", () => selectDay(state.activeDay - 1, false));
    document.getElementById("btn-next-day").addEventListener("click", () => selectDay(state.activeDay + 1, false));

    // Scenario Bar
    document.getElementById("scenario-bar").addEventListener("click", e => {
      const btn = e.target.closest(".scenario-btn");
      if (btn) applyScenarioMode(btn.dataset.mode);
    });

    // Timeline Delegations
    document.getElementById("timeline-list").addEventListener("click", e => {
      const lockBtn = e.target.closest("[data-open-slot-lock]");
      if (lockBtn) {
        openSlotLockModal(lockBtn.dataset.openSlotLock);
        return;
      }

      const editCustom = e.target.closest("[data-edit-custom]");
      if (editCustom) {
        const anchor = state.customAnchors.find(a => a.id === editCustom.dataset.editCustom);
        if (anchor) openNewCustomModal(anchor.day, null, anchor);
        return;
      }

      const focusCustom = e.target.closest("[data-focus-custom]");
      if (focusCustom) {
        const anchor = state.customAnchors.find(a => a.id === focusCustom.dataset.focusCustom);
        if (anchor) {
          state.mapMode = "day";
          renderMap(false);
          flyToPlace({ name: anchor.name, en: anchor.address, lat: Number(anchor.lat), lng: Number(anchor.lng) }, `custom_${anchor.id}`);
        }
        return;
      }

      const selBtn = e.target.closest("[data-select-slot]");
      if (selBtn) {
        state.selections[selBtn.dataset.selectSlot] = selBtn.dataset.selectOpt;
        document.querySelectorAll(".scenario-btn").forEach(b => b.classList.remove("active"));
        saveState();
        renderActiveDay();
        renderMap(true);
        showToast("✓ 待定方案已切换，地图路线实时更新");
        return;
      }

      const doneBtn = e.target.closest("[data-toggle-done]");
      if (doneBtn) {
        const slotId = doneBtn.dataset.toggleDone;
        state.doneSlots[slotId] = !state.doneSlots[slotId];
        saveState();
        renderActiveDay();
        return;
      }

      const focusEl = e.target.closest("[data-focus-place]");
      if (focusEl) {
        const place = resolvePlace(focusEl.dataset.focusPlace);
        if (place) {
          state.mapMode = "day";
          renderMap(false);
          flyToPlace(place, focusEl.dataset.focusSlot);
        }
        return;
      }

      const copyEl = e.target.closest("[data-copy-addr]");
      if (copyEl) copyText(copyEl.dataset.copyAddr, "🚗 已复制地址，可直接粘贴到 Grab / Bolt");
    });

    // Confirmed Hub Delegations
    document.getElementById("confirmed-hub").addEventListener("click", e => {
      const jumpHotel = e.target.closest("[data-hub-jump-hotel]");
      if (jumpHotel) {
        const stage = Number(jumpHotel.dataset.hubJumpHotel);
        flyToPlace(resolvePlace(stage === 1 ? "HOTEL_STAGE_1" : "HOTEL_STAGE_2"));
        return;
      }

      const gotoDay = e.target.closest("[data-hub-goto-day]");
      if (gotoDay) {
        const day = Number(gotoDay.dataset.hubGotoDay);
        const source = gotoDay.dataset.hubSource;
        const id = gotoDay.dataset.hubId;
        state.activeDay = day;
        state.mapMode = "day";
        switchTab("itinerary");
        renderDayRibbon();
        renderActiveDay();
        renderMap(true);
        const key = source === "custom" ? `custom_${id}` : id;
        setTimeout(() => {
          highlightCard(key);
          if (activeMarkersByKey[key]) activeMarkersByKey[key].openPopup();
        }, 250);
        return;
      }

      const editBtn = e.target.closest("[data-hub-edit-source]");
      if (editBtn) {
        const source = editBtn.dataset.hubEditSource;
        const id = editBtn.dataset.hubEditId;
        if (source === "slot") openSlotLockModal(id);
        else {
          const anchor = state.customAnchors.find(a => a.id === id);
          if (anchor) openNewCustomModal(anchor.day, null, anchor);
        }
      }
    });

    // Hotel Tab Delegations (including 1-click budget presets!)
    document.getElementById("view-hotels").addEventListener("click", e => {
      const presetBtn = e.target.closest("[data-preset-h1]");
      if (presetBtn) {
        const h1Id = presetBtn.dataset.presetH1;
        const h2Id = presetBtn.dataset.presetH2;
        if (!state.stage1Confirmed) state.stage1Hotel = h1Id;
        if (!state.stage2Confirmed) state.stage2Hotel = h2Id;
        saveState();
        renderAll();
        state.mapMode = "all";
        state.overviewCat = "hotel";
        document.querySelectorAll(".ov-chip").forEach(c => c.classList.toggle("active", c.dataset.cat === "hotel"));
        renderMap(true);
        showToast("🏨 已切换对比组合并在地图标出两家酒店位置！");
        return;
      }

      const chooseBtn = e.target.closest("[data-choose-hotel]");
      if (chooseBtn) {
        const hid = chooseBtn.dataset.chooseHotel;
        const stage = Number(chooseBtn.dataset.stage);
        if (stage === 1) state.stage1Hotel = hid;
        else state.stage2Hotel = hid;
        saveState();
        renderAll();
        showToast(`○ 已切换为待定候选：${getHotelById(hid).name}，地图路线已同步对比`);
        return;
      }

      const lockHotelBtn = e.target.closest("[data-lock-hotel]");
      if (lockHotelBtn) {
        openHotelLockModal(lockHotelBtn.dataset.lockHotel, Number(lockHotelBtn.dataset.stage), false);
        return;
      }

      const customHotelBtn = e.target.closest("[data-custom-hotel-stage]");
      if (customHotelBtn) {
        openHotelLockModal(null, Number(customHotelBtn.dataset.customHotelStage), true);
        return;
      }

      const jumpBtn = e.target.closest("[data-jump-hotel]");
      if (jumpBtn) {
        flyToPlace(resolvePlace(jumpBtn.dataset.jumpHotel));
        return;
      }

      const copyAddr = e.target.closest("[data-copy-addr]");
      if (copyAddr) {
        copyText(copyAddr.dataset.copyAddr, "🚗 已复制地址，可直接粘贴到 Grab / Bolt");
        return;
      }

      const openLock = e.target.closest("[data-open-slot-lock]");
      if (openLock) {
        openSlotLockModal(openLock.dataset.openSlotLock);
        return;
      }

      const copyTarget = e.target.closest("[data-copy-target]");
      if (copyTarget) {
        const text = document.getElementById(copyTarget.dataset.copyTarget)?.textContent || "";
        copyText(text.trim(), "📋 已复制给两位房东的英文沟通模板");
      }
    });

    // Food Search, Filters, Map-Sync & Lock Actions
    document.getElementById("food-search-input")?.addEventListener("input", e => {
      state.foodQuery = e.target.value;
      renderFoodTab();
    });

    document.getElementById("btn-map-filtered-foods")?.addEventListener("click", () => {
      const list = getFilteredFoods();
      if (!list.length) {
        showToast("当前筛选结果为空");
        return;
      }
      state.mapMode = "all";
      state.overviewCat = "food";
      document.querySelectorAll(".ov-chip").forEach(c => c.classList.toggle("active", c.dataset.cat === "food"));
      activeRouteLayer.clearLayers();
      altMarkersLayer.clearLayers();
      overviewLayer.clearLayers();
      const bounds = [];
      list.forEach(p => {
        const icon = L.divIcon({
          className: "",
          html: `<div class="cm-marker overview cat-food">🍜</div>`,
          iconSize: [32, 32],
          iconAnchor: [16, 16]
        });
        const m = L.marker([p.lat, p.lng], { icon }).addTo(overviewLayer);
        m.bindPopup(buildPopupHtml(p, { kicker: "🍜 筛选出的清淡美食" }));
        bounds.push([p.lat, p.lng]);
      });
      document.getElementById("map-mode-day").classList.remove("active");
      document.getElementById("map-mode-confirmed").classList.remove("active");
      document.getElementById("map-mode-all").classList.add("active");
      document.getElementById("map-overview-filters").classList.remove("hidden");
      document.getElementById("map-status-pill").textContent = `🍜 地图已高亮当前筛选的 ${list.length} 家餐厅`;
      if (bounds.length) map.fitBounds(L.latLngBounds(bounds), { padding: [50, 50], maxZoom: 14.5 });
      if (window.innerWidth <= 759) window.scrollTo({ top: 0, behavior: "smooth" });
      showToast(`🗺️ 已在清迈中文地图标出 ${list.length} 家筛选餐厅`);
    });

    document.getElementById("food-filters").addEventListener("click", e => {
      const chip = e.target.closest(".filter-chip");
      if (!chip) return;
      state.foodFilter = chip.dataset.filter;
      document.querySelectorAll("#food-filters .filter-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      renderFoodTab();
    });

    document.getElementById("food-grid").addEventListener("click", e => {
      const lockFood = e.target.closest("[data-food-lock]");
      if (lockFood) {
        const place = PLACES[lockFood.dataset.foodLock];
        if (place) openNewCustomModal(state.activeDay, place, null);
        return;
      }
      const jumpBtn = e.target.closest("[data-jump-place]");
      if (jumpBtn) {
        const place = resolvePlace(jumpBtn.dataset.jumpPlace);
        if (place) flyToPlace(place);
        return;
      }
      const copyBtn = e.target.closest("[data-copy-addr]");
      if (copyBtn) copyText(copyBtn.dataset.copyAddr, "🚗 已复制地址，可直接粘贴到 Grab / Bolt");
    });

    // Confirm / Edit Form Handlers
    document.getElementById("cf-preset-place").addEventListener("change", e => {
      const p = PLACES[e.target.value];
      if (!p) return;
      if (!document.getElementById("cf-name").value.trim()) {
        document.getElementById("cf-name").value = p.name;
      }
      document.getElementById("cf-address").value = p.grabAddress || p.en;
      document.getElementById("cf-lat").value = p.lat;
      document.getElementById("cf-lng").value = p.lng;
    });

    document.getElementById("btn-pick-on-map").addEventListener("click", startMapCoordPick);
    document.getElementById("btn-cancel-pick").addEventListener("click", () => endMapCoordPick(true));
    document.getElementById("cm-modal-close").addEventListener("click", closeConfirmModal);
    document.getElementById("btn-cf-cancel").addEventListener("click", closeConfirmModal);
    document.getElementById("confirm-modal").addEventListener("click", e => {
      if (e.target.id === "confirm-modal") closeConfirmModal();
    });

    // Unlock / Delete button inside modal
    document.getElementById("btn-cf-unlock").addEventListener("click", () => {
      const mode = document.getElementById("cf-mode").value;
      if (mode === "slot_lock") {
        const slotId = document.getElementById("cf-slot-id").value;
        delete state.confirmedSlots[slotId];
        showToast("已解除锁定，恢复为待定可切换状态");
      } else if (mode === "custom_anchor") {
        const aid = document.getElementById("cf-edit-anchor-id").value;
        state.customAnchors = state.customAnchors.filter(a => a.id !== aid);
        showToast("已删除该已确定事项");
      } else if (mode === "hotel_lock") {
        const stage = Number(document.getElementById("cf-hotel-stage").value);
        if (stage === 1) state.stage1Confirmed = false;
        else state.stage2Confirmed = false;
        showToast("已取消该阶段住宿锁定，恢复为待定候选");
      }
      saveState();
      closeConfirmModal();
      renderAll();
    });

    // Submit Confirm / Lock Form
    document.getElementById("confirm-form").addEventListener("submit", e => {
      e.preventDefault();
      const mode = document.getElementById("cf-mode").value;
      const timeVal = document.getElementById("cf-time").value.trim();
      const refVal = document.getElementById("cf-booking-ref").value.trim();
      const nameVal = document.getElementById("cf-name").value.trim();
      const noteVal = document.getElementById("cf-note").value.trim();

      if (mode === "slot_lock") {
        const slotId = document.getElementById("cf-slot-id").value;
        state.confirmedSlots[slotId] = {
          type: document.getElementById("cf-type").value,
          time: timeVal,
          bookingRef: refVal,
          note: noteVal,
          optionId: state.selections[slotId]
        };
        showToast("🔒 已锁定并在清迈地图红金星标高亮！");
      } else if (mode === "custom_anchor") {
        const editId = document.getElementById("cf-edit-anchor-id").value;
        const day = Number(document.getElementById("cf-day").value);
        const lat = parseFloat(document.getElementById("cf-lat").value) || 18.7885;
        const lng = parseFloat(document.getElementById("cf-lng").value) || 98.9885;
        const entry = {
          id: editId || `ca_${Date.now()}`,
          day,
          type: document.getElementById("cf-type").value,
          time: timeVal,
          name: nameVal,
          address: document.getElementById("cf-address").value.trim() || nameVal,
          lat,
          lng,
          bookingRef: refVal,
          note: noteVal
        };
        if (editId) {
          state.customAnchors = state.customAnchors.map(a => (a.id === editId ? entry : a));
        } else {
          state.customAnchors.push(entry);
        }
        state.activeDay = day;
        showToast(`🔒 已锁定到 Day ${day} 并在清迈地图高亮星标！`);
      } else if (mode === "hotel_lock") {
        const stage = Number(document.getElementById("cf-hotel-stage").value);
        const hid = document.getElementById("cf-slot-id").value;
        const paidNum = parseFloat(timeVal);
        if (stage === 1) {
          state.stage1Hotel = hid;
          state.stage1Confirmed = true;
          state.stage1Meta = { bookingRef: refVal, note: noteVal, totalPaid: paidNum > 0 ? paidNum : null };
        } else {
          state.stage2Hotel = hid;
          state.stage2Confirmed = true;
          state.stage2Meta = { bookingRef: refVal, note: noteVal, totalPaid: paidNum > 0 ? paidNum : null };
        }
        if (paidNum > 0 && state.customHotels[hid]) state.customHotels[hid].totalPaid = paidNum;
        showToast(`🏠 已更新预订信息：${getHotelById(hid).shortName || getHotelById(hid).name}`);
      } else if (mode === "custom_hotel") {
        const stage = Number(document.getElementById("cf-hotel-stage").value);
        const paidNum = parseFloat(timeVal) || 3500;
        const lat = parseFloat(document.getElementById("cf-lat").value) || (stage === 1 ? 18.7905 : 18.78835);
        const lng = parseFloat(document.getElementById("cf-lng").value) || (stage === 1 ? 99.0267 : 98.95875);
        const addr = document.getElementById("cf-address").value.trim() || nameVal;
        const cid = `custom_hotel_${stage}_${Date.now()}`;
        state.customHotels[cid] = {
          id: cid,
          stage,
          recommended: false,
          name: nameVal,
          shortName: nameVal,
          en: addr,
          grabAddress: addr,
          area: "自定义已预订住所",
          lat,
          lng,
          totalPaid: paidNum,
          pricePerRoom: Math.round(paidNum / (stage === 1 ? 5 : 3)),
          nights: stage === 1 ? 5 : 3,
          elevator: "用户已确认预订",
          mobilityScore: "🔒 已预订",
          mobilityNote: noteVal || "用户自行选定的入住酒店。",
          breakfast: "以实际预订订单为准",
          highlights: noteVal || "已锁定为本阶段实际入住酒店。",
          tags: ["自定义已预订"]
        };
        if (stage === 1) {
          state.stage1Hotel = cid;
          state.stage1Confirmed = true;
          state.stage1Meta = { bookingRef: refVal, note: noteVal };
        } else {
          state.stage2Hotel = cid;
          state.stage2Confirmed = true;
          state.stage2Meta = { bookingRef: refVal, note: noteVal };
        }
        showToast(`🏨 已录入并锁定：${nameVal}，每日地图路线已更新！`);
      }

      saveState();
      closeConfirmModal();
      renderAll();
    });

    // Toolbox Delegations
    document.getElementById("phrase-grid").addEventListener("click", e => {
      const tile = e.target.closest("[data-phrase-idx]");
      if (tile) openPhraseModal(Number(tile.dataset.phraseIdx));
    });

    document.getElementById("packing-checklist").addEventListener("change", e => {
      const id = e.target.dataset.packId;
      if (!id) return;
      state.packedItems[id] = e.target.checked;
      saveState();
      renderToolbox();
    });

    document.getElementById("view-toolbox").addEventListener("click", e => {
      const jump = e.target.closest(".map-jump");
      if (jump) {
        flyToPlace({
          name: jump.dataset.label,
          en: jump.dataset.label,
          grabAddress: jump.dataset.label,
          lat: Number(jump.dataset.lat),
          lng: Number(jump.dataset.lng),
          mobility: "high",
          mobilityText: "24小时国际私立医院 · 支持中文",
          desc: "应急就医保障坐标，愿旅途平安永不启用。"
        });
      }
    });

    // JSON Export / Import / Reset
    document.getElementById("btn-export-json").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "chiangmai-2027-plan-backup.json";
      a.click();
      URL.revokeObjectURL(a.href);
      showToast("⬇️ 已导出方案备份文件 (.json)");
    });

    document.getElementById("input-import-json").addEventListener("change", e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          state = mergeState(getDefaultState(), parsed);
          saveState();
          applyLargeTextUI();
          renderAll();
          renderParadeOverlay();
          showToast("⬆️ 已成功导入您的方案备份！");
        } catch {
          showToast("⚠️ 备份文件格式无效，请检查");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    document.getElementById("btn-reset-all").addEventListener("click", () => {
      if (!window.confirm("确认清除所有已锁定的住宿/必吃/必体验和勾选记录，恢复初始待定状态吗？")) return;
      state = getDefaultState();
      localStorage.removeItem(STORAGE_KEY);
      if (window.location.hash) history.replaceState(null, "", window.location.pathname);
      applyLargeTextUI();
      renderAll();
      renderParadeOverlay();
      showToast("🔄 已恢复初始待定推荐方案");
    });

    // Map Toolbar Controls
    document.getElementById("map-mode-day").addEventListener("click", () => {
      state.mapMode = "day";
      saveState();
      renderMap(true);
    });

    document.getElementById("map-mode-confirmed").addEventListener("click", () => {
      state.mapMode = "confirmed";
      saveState();
      renderMap(true);
    });

    document.getElementById("map-mode-all").addEventListener("click", () => {
      state.mapMode = "all";
      saveState();
      renderMap(true);
    });

    document.getElementById("toggle-parade").addEventListener("click", () => {
      state.showParade = !state.showParade;
      saveState();
      renderParadeOverlay();
      if (state.showParade) {
        map.fitBounds(L.latLngBounds(FLOWER_PARADE_ROUTE), { padding: [55, 55] });
        showToast("🌺 已叠加清迈鲜花节花车巡游路线与观礼提示");
      }
    });

    document.getElementById("toggle-alts").addEventListener("click", () => {
      state.showAlts = !state.showAlts;
      saveState();
      renderMap(false);
    });

    document.getElementById("basemap-select").addEventListener("change", e => {
      setBasemap(e.target.value, true);
      saveState();
    });

    document.getElementById("btn-fit-bounds").addEventListener("click", () => renderMap(true));

    document.getElementById("map-overview-filters").addEventListener("click", e => {
      const chip = e.target.closest(".ov-chip");
      if (!chip) return;
      state.overviewCat = chip.dataset.cat;
      document.querySelectorAll(".ov-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      renderMap(true);
    });

    // Map Popup Delegations
    document.getElementById("chiangmai-map").addEventListener("click", e => {
      const switchBtn = e.target.closest("[data-switch-slot]");
      if (switchBtn) {
        state.selections[switchBtn.dataset.switchSlot] = switchBtn.dataset.switchOpt;
        saveState();
        map.closePopup();
        renderActiveDay();
        renderMap(true);
        showToast("⚡ 已从地图直接切换为该备选方案！");
        return;
      }
      const copyBtn = e.target.closest("[data-copy-addr]");
      if (copyBtn) copyText(copyBtn.dataset.copyAddr, "🚗 已复制地址，可直接粘贴到 Grab / Bolt");
    });

    // Header Actions: Large Text & Share Plan
    document.getElementById("btn-large-text").addEventListener("click", () => {
      state.largeText = !state.largeText;
      saveState();
      applyLargeTextUI();
      showToast(state.largeText ? "🔍 已开启「长辈大字模式」" : "已恢复标准字号");
    });

    document.getElementById("btn-share-plan").addEventListener("click", () => {
      copyText(createShareUrl(), "🔗 已复制分享链接（含所有已确定住宿/必吃/必体验），发给家人打开即同步！");
    });

    // Phrase Modal Close
    const modal = document.getElementById("phrase-modal");
    document.getElementById("phrase-modal-close").addEventListener("click", () => modal.classList.add("hidden"));
    modal.addEventListener("click", e => {
      if (e.target === modal) modal.classList.add("hidden");
    });

    // Toolbox: THB <-> RMB Quick Converter & Pack All Toggle
    const FX_RATE = 4.8;
    const fxThb = document.getElementById("fx-thb");
    const fxRmb = document.getElementById("fx-rmb");
    fxThb?.addEventListener("input", () => {
      const v = parseFloat(fxThb.value) || 0;
      fxRmb.value = (v / FX_RATE).toFixed(1).replace(/\.0$/, "");
    });
    fxRmb?.addEventListener("input", () => {
      const v = parseFloat(fxRmb.value) || 0;
      fxThb.value = Math.round(v * FX_RATE);
    });
    document.querySelectorAll("[data-fx-thb]").forEach(btn => {
      btn.addEventListener("click", () => {
        const thb = Number(btn.dataset.fxThb);
        fxThb.value = thb;
        fxRmb.value = (thb / FX_RATE).toFixed(1).replace(/\.0$/, "");
      });
    });

    document.getElementById("btn-toggle-pack-all")?.addEventListener("click", () => {
      const allDone = PACKING_LIST.every(i => state.packedItems[i.id]);
      PACKING_LIST.forEach(i => (state.packedItems[i.id] = !allDone));
      saveState();
      renderToolbox();
    });

    // Mobile Map Collapse Toggle & Viewport Resize Handling
    const collapseBtn = document.getElementById("btn-toggle-map-collapse");
    collapseBtn?.addEventListener("click", () => {
      const col = document.getElementById("map-column");
      const collapsed = col.classList.toggle("is-collapsed");
      collapseBtn.setAttribute("aria-pressed", collapsed ? "true" : "false");
      collapseBtn.textContent = collapsed ? "▸ 展开地图" : "▾ 收起地图";
      if (!collapsed) setTimeout(() => map.invalidateSize(), 260);
    });

    let resizeTimer = null;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => map && map.invalidateSize(), 180);
    });

    // Mobile Fullscreen Map Toggle
    document.getElementById("mobile-map-toggle").addEventListener("click", () => {
      const isFull = document.body.classList.toggle("mobile-map-fullscreen");
      document.getElementById("mobile-fab-icon").textContent = isFull ? "📋" : "🗺️";
      document.getElementById("mobile-fab-text").textContent = isFull ? "返回行程单" : "全屏看地图";
      setTimeout(() => map.invalidateSize(), 200);
    });
  }

  function applyLargeTextUI() {
    document.body.classList.toggle("large-text", Boolean(state.largeText));
    document.getElementById("btn-large-text").setAttribute("aria-pressed", state.largeText ? "true" : "false");
  }

  function renderAll() {
    switchTab(state.activeTab);
    renderConfirmStrip();
    renderDayRibbon();
    renderActiveDay();
    renderConfirmedHub();
    renderHotelsTab();
    renderFoodTab();
    renderToolbox();
    renderMap(true);
  }

  // ---------- Boot ----------
  document.addEventListener("DOMContentLoaded", () => {
    populateModalSelects();
    applyLargeTextUI();
    initMap();
    bindEvents();
    renderAll();
  });
})();
