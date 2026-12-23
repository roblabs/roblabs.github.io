(function (root) {
"use strict";
const DEFAULTS = {
stroke: "#555555",
strokeOpacity: 1,
strokeWidth: 2,
fill: "#555555",
fillOpacity: 0.6,
markerColor: "#7e7e7e",
markerSize: "medium",
calloutLineColor: "#8c8c8c",
calloutLineOpacity: 0.9,
calloutLineWidth: 1,
calloutDistance: 40,
calloutAlign: "center",
textColor: "#ffffff",
textHaloColor: "#000000",
textHaloWidth: 1,
};
const MAXIMUM_STROKE_LAYERS = 8;
const MARKER_SIZES = {
extrasmall: { symbol: 16, label: 10 },
small: { symbol: 20, label: 12 },
medium: { symbol: 32, label: 16 },
large: { symbol: 44, label: 18 },
};
const BASEMAPS = { standard: "Standard", satellite: "Satellite", hybrid: "Hybrid", muted: "MutedStandard" };
const SUBTITLE_SCALE = 0.8;
const HEX = /^#[0-9a-fA-F]{6}$/;
const SLOT_KEYS = {
stroke: isHex,
"stroke-opacity": isUnit,
"stroke-width": isPositive,
"stroke-layer": Array.isArray,
fill: isHex,
"fill-opacity": isUnit,
"marker-color": isHex,
"marker-callout-color": isHex,
"text-color": isHex,
"text-halo-color": isHex,
"text-halo-width": isHaloWidth,
};
const SLOT_CHAINS = {
base: [],
"light-muted": ["light-muted"],
dark: ["dark"],
"dark-muted": ["dark", "dark-muted"],
satellite: ["satellite"],
};
function isNumber(value) {
return typeof value === "number" && isFinite(value);
}
function isHex(value) {
return HEX.test(value);
}
function isUnit(value) {
return isNumber(value) && value >= 0 && value <= 1;
}
function isPositive(value) {
return isNumber(value) && value > 0;
}
function isHaloWidth(value) {
return isNumber(value) && value >= 0;
}
function clamp(value, low, high) {
return Math.min(Math.max(value, low), high);
}
function appearance(isDark, mapTypeKey) {
if (mapTypeKey === "Satellite" || mapTypeKey === "Hybrid") return "satellite";
const muted = mapTypeKey === "MutedStandard";
if (isDark) return muted ? "dark-muted" : "dark";
return muted ? "light-muted" : "base";
}
function variant(properties, slot) {
const p = properties || {};
const chain = SLOT_CHAINS[slot] || [];
const stw = p.stw && typeof p.stw === "object" ? p.stw : null;
if (!stw || chain.length === 0) return p;
const result = Object.assign({}, p);
chain.forEach(function (name) {
const values = stw[name];
if (!values || typeof values !== "object") return;
Object.keys(SLOT_KEYS).forEach(function (key) {
if (values[key] !== undefined && SLOT_KEYS[key](values[key])) result[key] = values[key];
});
});
return result;
}
function fileVariant(stw, slot) {
const file = stw || {};
return variant(Object.assign({}, file, { stw: file }), slot);
}
function textStyle(properties, mapshot, slot) {
const feature = variant(properties, slot);
const file = fileVariant(mapshot, slot);
function pick(key, valid, fallback) {
if (valid(feature[key])) return feature[key];
if (valid(file[key])) return file[key];
return fallback;
}
return {
colorSet: isHex(feature["text-color"]) || isHex(file["text-color"]),
haloSet: isHex(feature["text-halo-color"]) || isHex(file["text-halo-color"]),
color: pick("text-color", isHex, DEFAULTS.textColor),
haloColor: pick("text-halo-color", isHex, DEFAULTS.textHaloColor),
haloWidth: clamp(pick("text-halo-width", isHaloWidth, DEFAULTS.textHaloWidth), 0, 8),
};
}
function baseStyle(properties) {
const p = properties || {};
const result = {
stroke: HEX.test(p.stroke) ? p.stroke : DEFAULTS.stroke,
strokeOpacity: isNumber(p["stroke-opacity"]) ? clamp(p["stroke-opacity"], 0, 1) : DEFAULTS.strokeOpacity,
strokeWidth: isNumber(p["stroke-width"]) && p["stroke-width"] > 0 ? p["stroke-width"] : DEFAULTS.strokeWidth,
fill: HEX.test(p.fill) ? p.fill : DEFAULTS.fill,
fillOpacity: isNumber(p["fill-opacity"]) ? clamp(p["fill-opacity"], 0, 1) : DEFAULTS.fillOpacity,
};
const dash = strokeDash(p);
if (dash) result.strokeDash = dash;
return result;
}
function strokeDash(properties) {
const dash = properties && properties["stroke-dash"];
if (!Array.isArray(dash) || dash.length < 2) return null;
if (!dash.every(function (length) { return isNumber(length) && length >= 0; })) return null;
return dash.some(function (length) { return length > 0; }) ? dash.slice() : null;
}
function strokeLayers(properties) {
const entries = properties && properties["stroke-layer"];
if (!Array.isArray(entries)) return [];
const layers = [];
for (const entry of entries) {
if (layers.length >= MAXIMUM_STROKE_LAYERS) break;
if (!Array.isArray(entry) || entry.length < 3 || entry.length > 5) continue;
if (entry.length > 3 && entry[3] !== null && entry[3] !== "inside") continue;
let dash = null;
if (entry.length === 5) {
dash = entry[4];
if (!Array.isArray(dash) || dash.length < 2 || !dash.every(function (n) { return isNumber(n) && n >= 0; })) continue;
}
const [color, opacity, width] = entry;
if (!HEX.test(color) || !isNumber(opacity) || opacity < 0 || opacity > 1) continue;
if (!isNumber(width) || width <= 0) continue;
const layer = { stroke: color, strokeOpacity: opacity, strokeWidth: width, inside: entry[3] === "inside" };
if (dash) layer.strokeDash = dash.slice();
layers.push(layer);
}
return layers;
}
function overlayStyles(properties) {
const base = baseStyle(properties);
const layers = strokeLayers(properties);
if (layers.length === 0) return [base];
return layers.map(function (layer, index) {
return Object.assign({}, base, layer, { fillOpacity: index === 0 ? base.fillOpacity : 0 });
});
}
function markerSize(properties) {
const name = properties && properties["marker-size"];
return MARKER_SIZES[name] ? name : DEFAULTS.markerSize;
}
function markerColor(properties) {
const color = properties && properties["marker-color"];
return HEX.test(color) ? color : DEFAULTS.markerColor;
}
function textLines(text) {
return typeof text === "string" && text.length > 0 ? text.split("\n") : [];
}
function callout(properties, mapshot) {
const p = properties || {};
const m = mapshot || {};
const title = textLines(p.title);
if (title.length === 0) return null;
const description = p.description === p.title ? [] : textLines(p.description);
const size = MARKER_SIZES[markerSize(Object.assign({}, { "marker-size": m["marker-size"] }, p))];
const pick = function (key) {
return p[key] !== undefined ? p[key] : m[key];
};
const color = pick("marker-callout-color");
const opacity = pick("marker-callout-opacity");
const width = pick("marker-callout-width");
const distance = pick("marker-callout-distance");
const align = pick("marker-callout-align");
return {
title: title,
description: description,
titleSize: size.label,
descriptionSize: Math.round(size.label * SUBTITLE_SCALE),
lineColor: HEX.test(color) ? color : DEFAULTS.calloutLineColor,
lineOpacity: isNumber(opacity) ? clamp(opacity, 0, 1) : DEFAULTS.calloutLineOpacity,
lineWidth: isNumber(width) ? clamp(width, 0.25, 8) : DEFAULTS.calloutLineWidth,
distance: isNumber(distance) ? Math.max(distance, 0) : DEFAULTS.calloutDistance,
align: ["left", "center", "right"].indexOf(align) >= 0 ? align : DEFAULTS.calloutAlign,
};
}
const CALLOUT_DIRECTIONS = [
{ name: "right", x: 1, y: 0, tx: 0, ty: -50, align: "left" },
{ name: "left", x: -1, y: 0, tx: -100, ty: -50, align: "right" },
{ name: "up", x: 0, y: -1, tx: -50, ty: -100, align: "center" },
{ name: "down", x: 0, y: 1, tx: -50, ty: 0, align: "center" },
{ name: "up-right", x: Math.SQRT1_2, y: -Math.SQRT1_2, tx: 0, ty: -100, align: "left" },
{ name: "up-left", x: -Math.SQRT1_2, y: -Math.SQRT1_2, tx: -100, ty: -100, align: "right" },
{ name: "down-right", x: Math.SQRT1_2, y: Math.SQRT1_2, tx: 0, ty: 0, align: "left" },
{ name: "down-left", x: -Math.SQRT1_2, y: Math.SQRT1_2, tx: -100, ty: 0, align: "right" },
];
const MINIMUM_CALLOUT_LENGTH = 6;
const DOT_RADIUS = 4;
const NO_LINE_GAP = 4;
const DEFAULT_CALLOUT_PADDING = 60;
const MAXIMUM_CALLOUT_PADDING = 75;
function calloutPadding(value) {
return typeof value === "number" && isFinite(value) ? Math.min(MAXIMUM_CALLOUT_PADDING, Math.max(0, Math.round(value))) : DEFAULT_CALLOUT_PADDING;
}
function calloutDensity(value) {
return typeof value === "number" && isFinite(value) ? Math.min(1, Math.max(0, value)) : 1;
}
function calloutLength(distance) {
const value = isNumber(distance) ? distance : DEFAULTS.calloutDistance;
return value <= 0 ? { length: DOT_RADIUS + NO_LINE_GAP, line: false } : { length: Math.max(value, MINIMUM_CALLOUT_LENGTH), line: true };
}
function labelRect(direction, dot, size, length) {
const left = dot.x + direction.x * length + (direction.tx / 100) * size.width;
const top = dot.y + direction.y * length + (direction.ty / 100) * size.height;
return { left: left, top: top, right: left + size.width, bottom: top + size.height };
}
function overlapArea(a, b) {
const width = Math.min(a.right, b.right) - Math.max(a.left, b.left);
const height = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
return width > 0 && height > 0 ? width * height : 0;
}
function placeCallouts(callouts, bounds, density, padding) {
const dots = callouts.map(function (c) {
return { left: c.x - DOT_RADIUS, top: c.y - DOT_RADIUS, right: c.x + DOT_RADIUS, bottom: c.y + DOT_RADIUS };
});
const order = callouts.map(function (c, i) { return i; }).sort(function (a, b) {
return (callouts[b].pinned ? 1 : 0) - (callouts[a].pinned ? 1 : 0) || (callouts[b].priority || 0) - (callouts[a].priority || 0) || a - b;
});
const placed = [];
const pinnedMode = callouts.some(function (c) { return c.pinned; });
const results = new Array(callouts.length);
order.forEach(function (index) {
const callout = callouts[index];
const reach = calloutLength(callout.distance);
const length = reach.length;
let best = null;
if (!callout.pinned && placed.length > 0 && (callout.priority !== undefined || !reach.line || pinnedMode)) {
const own = labelRect(CALLOUT_DIRECTIONS[0], callout, callout, length);
const clear = (1 - calloutDensity(density)) * calloutPadding(padding);
const ownPadded = { left: own.left - clear, top: own.top - clear, right: own.right + clear, bottom: own.bottom + clear };
if (placed.some(function (other) { return overlapArea(ownPadded, other) > 0; }) || dots.some(function (dot, other) { return other !== index && overlapArea(own, dot) > 0; })) {
results[index] = { direction: CALLOUT_DIRECTIONS[0], length: length, line: reach.line, hidden: true };
return;
}
}
for (let i = 0; i < CALLOUT_DIRECTIONS.length && (best === null || best.cost > 0); i += 1) {
const direction = CALLOUT_DIRECTIONS[i];
const rect = labelRect(direction, callout, callout, length);
const pad = callout.priority !== undefined && !callout.pinned ? (1 - calloutDensity(density)) * calloutPadding(padding) : 0;
const padded = { left: rect.left - pad, top: rect.top - pad, right: rect.right + pad, bottom: rect.bottom + pad };
let cost = 0;
let crowd = 0;
if (bounds) {
const inside = Math.max(0, Math.min(rect.right, bounds.width) - Math.max(rect.left, 0)) * Math.max(0, Math.min(rect.bottom, bounds.height) - Math.max(rect.top, 0));
cost += (callout.width * callout.height - inside) * 2;
}
dots.forEach(function (dot, other) { if (other !== index) cost += overlapArea(rect, dot); });
placed.forEach(function (other) { crowd += overlapArea(padded, other); });
cost += crowd;
if (best === null || cost < best.cost) best = { direction: direction, rect: padded, cost: cost, crowd: crowd, length: length, line: reach.line };
}
if (!callout.pinned && (callout.priority !== undefined || !reach.line || pinnedMode) && best.crowd > 0) {
results[index] = { direction: best.direction, length: best.length, line: best.line, hidden: true };
return;
}
placed.push(best.rect);
results[index] = { direction: best.direction, length: best.length, line: best.line, hidden: false };
});
return results;
}
function mapType(mapshot) {
const name = mapshot && typeof mapshot.basemap === "string" ? mapshot.basemap.toLowerCase() : "";
return BASEMAPS[name] || "Standard";
}
function view(mapshot) {
const center = mapshot && mapshot.center;
const zoom = mapshot && mapshot.zoom;
if (!Array.isArray(center) || center.length < 2 || typeof zoom !== "number") return null;
const longitude = center[0];
const latitude = center[1];
if (typeof longitude !== "number" || typeof latitude !== "number") return null;
if (Math.abs(latitude) > 85 || Math.abs(longitude) > 180 || !(zoom >= 0 && zoom <= 22)) return null;
return { longitude: longitude, latitude: latitude, zoom: zoom };
}
function cameraView(search, mapshot) {
const latitude = Number(queryValue(search, "lat"));
const longitudeText = queryValue(search, "lon") || queryValue(search, "long");
const longitude = Number(longitudeText);
const zoomText = queryValue(search, "zoom");
const zoom = Number(zoomText);
if (queryValue(search, "lat") === "" || longitudeText === "" || zoomText === "") return view(mapshot);
if (!isFinite(latitude) || !isFinite(longitude) || !isFinite(zoom)) return view(mapshot);
if (Math.abs(latitude) > 85 || Math.abs(longitude) > 180 || !(zoom >= 0 && zoom <= 22)) return view(mapshot);
return { latitude: latitude, longitude: longitude, zoom: zoom };
}
function tileJSONAddress(mapshot, geojsonAddress) {
const source = mapshot && typeof mapshot.tilejson === "string" ? mapshot.tilejson.trim() : "";
if (source === "") return null;
if (/^[a-z][a-z0-9+.-]*:/i.test(source)) return source;
if (!geojsonAddress) return null;
if (typeof URL === "function") {
try { return new URL(source, new URL(geojsonAddress, root.location ? root.location.href : undefined)).href; } catch (error) { return null; }
}
return geojsonAddress.slice(0, geojsonAddress.lastIndexOf("/") + 1) + source;
}
function tileOverlay(doc) {
const tiles = doc && Array.isArray(doc.tiles) ? doc.tiles.filter(function (t) { return typeof t === "string"; }) : [];
if (tiles.length === 0) return null;
const result = { urlTemplate: tiles[0] };
if (typeof doc.minzoom === "number") result.minimumZ = doc.minzoom;
if (typeof doc.maxzoom === "number") result.maximumZ = doc.maxzoom;
if (typeof doc.attribution === "string") result.attribution = doc.attribution;
return result;
}
function tileURL(template, z, x, y) {
let text = template.split("{z}").join(String(z)).split("{x}").join(String(x)).split("{y}").join(String(y));
if (text.indexOf("{bbox-epsg-3857}") >= 0) {
const edge = 20037508.342789244;
const size = 2 * edge / Math.pow(2, z);
const minX = -edge + x * size;
const maxY = edge - y * size;
const bounds = [minX, maxY - size, minX + size, maxY].map(function (n) { return n.toFixed(6); }).join(",");
text = text.split("{bbox-epsg-3857}").join(bounds);
}
return text;
}
const ZOOM_OFFSET = 0.7899;
function estimatedZoom(distance, latitude, mapWidth) {
if (!(distance > 0) || !(mapWidth > 0)) return 0;
return Math.log2(78271.517 * Math.cos(latitude * Math.PI / 180) * mapWidth / distance) + ZOOM_OFFSET;
}
function worldFitZoom(mapWidth, mapHeight) {
const side = Math.max(mapWidth > 0 ? mapWidth : 0, mapHeight > 0 ? mapHeight : 0);
return side > 0 ? Math.log2(side / 256) : 0;
}
function effectiveZoom(zoom, mapWidth, mapHeight) {
return Math.max(zoom, worldFitZoom(mapWidth, mapHeight));
}
function distanceForZoom(zoom, latitude, mapWidth) {
return 78271.517 * Math.cos(latitude * Math.PI / 180) * mapWidth / Math.pow(2, zoom - ZOOM_OFFSET);
}
function zoomRange(mapshot, tiles, latitude, mapWidth) {
if ((mapshot && mapshot.mapkit && mapshot.mapkit.clampZoom === false) || !tiles || !(mapWidth > 0)) return null;
const own = (mapshot && mapshot.mapkit) || {};
const maximumZ = typeof own.maxZoom === "number" && isFinite(own.maxZoom) ? own.maxZoom : tiles.maximumZ;
const minimumZ = typeof own.minZoom === "number" && isFinite(own.minZoom) ? own.minZoom : tiles.minimumZ;
const nearest = maximumZ !== undefined && maximumZ < 30 ? distanceForZoom(maximumZ, latitude, mapWidth) * 0.9995 : 0;
const farthest = minimumZ > 0 ? distanceForZoom(minimumZ, latitude, mapWidth) * 1.0005 : Infinity;
return nearest === 0 && farthest === Infinity ? null : [nearest, farthest];
}
function buttonShows(mapshot, name) {
return !(mapshot && mapshot.button && mapshot.button[name] === false);
}
function mapkitOpacity(mapshot) {
const value = mapshot && mapshot.mapkit ? mapshot.mapkit.opacity : undefined;
if (typeof value !== "number" || !isFinite(value)) return 1;
return Math.min(1, Math.max(0, value));
}
function buttonOn(mapshot, name) {
return !!(mapshot && mapshot.button && mapshot.button[name] === true);
}
function queryValue(search, name) {
const match = /(?:[?&])/.exec(search || "") ? (new RegExp("[?&]" + name + "=([^&#]*)")).exec(search || "") : null;
if (!match) return "";
try {
return decodeURIComponent(match[1].replace(/\+/g, " "));
} catch (error) {
return match[1].replace(/\+/g, " ");
}
}
function nameText(value) {
if (typeof value === "string") return value;
if (value && typeof value === "object") {
if (typeof value.en === "string") return value.en;
const first = Object.keys(value).filter(function (key) { return typeof value[key] === "string"; })[0];
return first ? value[first] : "";
}
return "";
}
function oneLine(text) {
return String(text).replace(/\s+/g, " ").trim();
}
function featureName(properties) {
if (!properties || typeof properties !== "object") return "";
const names = properties.names && typeof properties.names === "object" ? properties.names.primary : "";
const candidates = [properties.title, properties.name, properties["@name"], names];
for (let i = 0; i < candidates.length; i++) {
const text = oneLine(nameText(candidates[i]));
if (text) return text;
}
return "";
}
function linePositions(geometry) {
const lines = geometry.type === "LineString" ? [geometry.coordinates || []] : geometry.coordinates || [];
const out = [];
lines.forEach(function (line) {
(Array.isArray(line) ? line : []).forEach(function (position) {
if (Array.isArray(position) && isFinite(position[0]) && isFinite(position[1])) out.push(position);
});
});
return out;
}
function searchIndex(features) {
const index = [];
(features || []).forEach(function (feature, i) {
const geometry = feature && feature.geometry;
if (!geometry) return;
const properties = feature.properties;
if (properties && properties.search === false) return;
const isLine = geometry.type === "LineString" || geometry.type === "MultiLineString";
if (isLine && !(properties && (properties.search === true || typeof properties.search === "string"))) return;
if (!isLine && geometry.type !== "Point" && geometry.type !== "MultiPoint") return;
const title = featureName(properties);
if (!title) return;
const description = properties && typeof properties.description === "string" ? oneLine(properties.description) : "";
const terms = properties && typeof properties.search === "string" ? oneLine(properties.search) : "";
if (isLine) {
const positions = linePositions(geometry);
if (positions.length === 0) return;
const lons = positions.map(function (position) { return position[0]; });
const lats = positions.map(function (position) { return position[1]; });
const west = Math.min.apply(null, lons), east = Math.max.apply(null, lons);
const south = Math.min.apply(null, lats), north = Math.max.apply(null, lats);
const entry = { key: null, title: title, description: description, terms: terms, longitude: (west + east) / 2, latitude: (south + north) / 2, west: west, south: south, east: east, north: north };
index.push(entry);
return;
}
const positions = geometry.type === "Point" ? [geometry.coordinates] : geometry.coordinates || [];
positions.forEach(function (position, j) {
if (!Array.isArray(position) || !isFinite(position[0]) || !isFinite(position[1])) return;
index.push({ key: i + ":" + j, title: title, description: description, terms: terms, longitude: position[0], latitude: position[1] });
});
});
return index;
}
function displayPriority(properties) {
const value = properties && properties["mapkit:displayPriority"];
if (typeof value !== "number" || !isFinite(value)) return undefined;
return Math.max(0, Math.min(1000, Math.round(value)));
}
function orderedDisplayPriority(properties, order) {
const base = displayPriority(properties) || 0;
const step = Math.min(Math.max(order || 0, 0), 998) * 0.001;
const value = base + 0.999 - step;
return value > 1000 ? 1000 - step : value;
}
function fold(text) {
return String(text).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}
function searchMatches(index, query) {
const q = fold(oneLine(query || ""));
if (!q) return [];
const ranked = [];
index.forEach(function (entry) {
const title = fold(entry.title);
let rank = -1;
if (title.indexOf(q) === 0) rank = 0;
else if (title.indexOf(" " + q) >= 0) rank = 1;
else if (title.indexOf(q) >= 0) rank = 2;
else if (entry.terms && fold(entry.terms).indexOf(q) >= 0) rank = 2;
else if (fold(entry.description).indexOf(q) >= 0) rank = 3;
if (rank >= 0) ranked.push({ rank: rank, entry: entry });
});
ranked.sort(function (a, b) { return a.rank - b.rank || (a.entry.title < b.entry.title ? -1 : a.entry.title > b.entry.title ? 1 : 0); });
return ranked.map(function (each) { return each.entry; });
}
function searchBounds(entries) {
if (!entries || entries.length === 0) return null;
const box = { west: Infinity, south: Infinity, east: -Infinity, north: -Infinity };
entries.forEach(function (entry) {
box.west = Math.min(box.west, entry.west === undefined ? entry.longitude : entry.west);
box.east = Math.max(box.east, entry.east === undefined ? entry.longitude : entry.east);
box.south = Math.min(box.south, entry.south === undefined ? entry.latitude : entry.south);
box.north = Math.max(box.north, entry.north === undefined ? entry.latitude : entry.north);
});
return box;
}
function opacitySteps(start) {
const steps = [];
for (let i = 10; i >= 0; i--) steps.push(i / 10);
for (let i = 1; i <= 10; i++) steps.push(i / 10);
steps.push(typeof start === "number" && isFinite(start) ? Math.min(1, Math.max(0, start)) : 1);
return steps;
}
root.STWStyle = {
opacitySteps: opacitySteps,
mapkitOpacity: mapkitOpacity,
tileJSONAddress: tileJSONAddress,
tileOverlay: tileOverlay,
buttonShows: buttonShows,
buttonOn: buttonOn,
queryValue: queryValue,
featureName: featureName,
displayPriority: displayPriority,
calloutDensity: calloutDensity,
calloutPadding: calloutPadding,
searchIndex: searchIndex,
searchMatches: searchMatches,
searchBounds: searchBounds,
cameraView: cameraView,
estimatedZoom: estimatedZoom,
distanceForZoom: distanceForZoom,
zoomRange: zoomRange,
tileURL: tileURL,
DEFAULTS: DEFAULTS,
MARKER_SIZES: MARKER_SIZES,
appearance: appearance,
variant: variant,
fileVariant: fileVariant,
textStyle: textStyle,
baseStyle: baseStyle,
strokeDash: strokeDash,
strokeLayers: strokeLayers,
overlayStyles: overlayStyles,
markerSize: markerSize,
markerColor: markerColor,
callout: callout,
placeCallouts: placeCallouts,
CALLOUT_DIRECTIONS: CALLOUT_DIRECTIONS,
orderedDisplayPriority: orderedDisplayPriority,
mapType: mapType,
view: view,
worldFitZoom: worldFitZoom,
effectiveZoom: effectiveZoom,
};
})(typeof globalThis !== "undefined" ? globalThis : this);