(function (root) {
"use strict";
const S = root.STWStyle;
const isDebug = /\.local$|^localhost$|^127\./.test(root.location ? root.location.hostname : "");
const debugTools = /[?&]debug=1(&|$)/.test(root.location ? root.location.search : "");
const ICONS = {
home: { viewBox: "-4.94 -74.95 79.4 79.4", path: "M9.8 -38.9L9.8 -22.4L15.3 -22.4L15.3 -38.9ZM9.8 -22.4C9.8 -17.1 11.9 -12.2 15.4 -8.7L19.3 -12.6C16.8 -15.1 15.3 -18.6 15.3 -22.4ZM15.4 -8.7C18.9 -5.3 23.8 -3.1 29.1 -3.1L29.1 -8.6C25.2 -8.6 21.8 -10.1 19.3 -12.6ZM29.1 -3.1C34.4 -3.1 39.2 -5.3 42.7 -8.7L38.8 -12.6C36.3 -10.1 32.9 -8.6 29.1 -8.6ZM42.7 -8.7C46.2 -12.2 48.4 -17.1 48.4 -22.4L42.9 -22.4C42.9 -18.6 41.3 -15.1 38.8 -12.6ZM48.4 -22.4L48.4 -64.7L42.9 -64.7L42.9 -22.4ZM48.4 -64.7C48.4 -66.2 47.1 -67.4 45.6 -67.4C44.1 -67.4 42.9 -66.2 42.9 -64.7ZM15.3 -38.9C15.3 -40.5 14.0 -41.7 12.5 -41.7C11 -41.7 9.8 -40.5 9.8 -38.9ZM58.9 -55.3C58.9 -55.3 56.8 -58.1 54.3 -61.0L50.1 -57.3C52.4 -54.7 54.4 -52.0 54.4 -52.0ZM54.3 -61.0C53.0 -62.4 51.7 -63.8 50.4 -65.0L46.7 -60.9C47.7 -60.0 49.0 -58.7 50.1 -57.3ZM50.4 -65.0C49.7 -65.6 49.1 -66.1 48.3 -66.5L45.5 -61.8C45.8 -61.7 46.2 -61.3 46.7 -60.9ZM48.3 -66.5C48.2 -66.7 48.0 -66.8 47.8 -66.9L45.3 -61.9C45.4 -61.9 45.4 -61.9 45.5 -61.8ZM47.8 -66.9C47.6 -67.0 47.4 -67.0 47.2 -67.1L45.3 -62.0C45.3 -62.0 45.3 -61.9 45.3 -61.9ZM47.2 -67.1C46.9 -67.2 46.7 -67.3 46.5 -67.3L45.3 -61.9C45.3 -61.9 45.3 -61.9 45.3 -61.9ZM46.5 -67.3C46.2 -67.4 45.9 -67.4 45.6 -67.4L45.4 -61.9C45.4 -61.9 45.4 -61.9 45.4 -61.9ZM45.6 -67.4C45.3 -67.4 45.0 -67.4 44.8 -67.3L45.8 -61.9C45.8 -61.9 45.8 -61.9 45.8 -61.9ZM44.8 -67.3C44.5 -67.3 44.3 -67.2 44.0 -67.1L45.9 -61.9C45.9 -61.9 45.9 -61.9 45.9 -61.9ZM44.0 -67.1C43.8 -67.0 43.6 -67.0 43.4 -66.9L45.9 -61.9C45.9 -61.9 46.0 -62.0 46.0 -62.0ZM43.4 -66.9C43.2 -66.8 43.1 -66.7 42.9 -66.5L45.7 -61.8C45.8 -61.9 45.8 -61.9 45.9 -61.9ZM42.9 -66.5C42.2 -66.1 41.5 -65.6 40.8 -65.0L44.5 -60.9C45.0 -61.3 45.4 -61.7 45.7 -61.8ZM40.8 -65.0C39.5 -63.8 38.2 -62.4 36.9 -61.0L41.1 -57.3C42.2 -58.7 43.5 -60.0 44.5 -60.9ZM36.9 -61.0C34.4 -58.1 32.4 -55.3 32.4 -55.3L36.8 -52.0C36.8 -52.0 38.8 -54.7 41.1 -57.3ZM32.4 -55.3C31.5 -54.0 31.7 -52.3 32.9 -51.4C34.2 -50.5 35.9 -50.8 36.8 -52.0ZM54.4 -52.0C55.3 -50.8 57.0 -50.5 58.3 -51.4C59.5 -52.3 59.8 -54.0 58.9 -55.3Z" },
darkMode: {
viewBox: "0 0 100 100",
shapes: [
["M50 4A46 46 0 0 0 50 96Z", "black"],
["M50 24A26 26 0 0 0 50 76Z", "white"],
["M50 4A46 46 0 0 1 50 96Z", "white"],
["M50 24A26 26 0 0 1 50 76Z", "black"],
["M50 4A46 46 0 1 1 50 96A46 46 0 1 1 50 4Z", "ring"]
]
},
mute: { viewBox: "9.68 -74.95 79.4 79.4", path: "M59.396 -24.911L59.396 -45.596L53.882 -45.596L53.882 -24.911ZM59.396 -45.596C59.396 -51.377 59.418 -55.742 58.944 -59.161L53.482 -58.405C53.859 -55.684 53.882 -51.377 53.882 -45.596ZM58.944 -59.161C58.708 -60.871 58.355 -62.37 57.652 -63.729L52.755 -61.196C53.009 -60.704 53.294 -59.766 53.482 -58.405ZM57.652 -63.729C57.477 -64.068 57.278 -64.398 57.051 -64.712L52.577 -61.49C52.631 -61.415 52.691 -61.318 52.755 -61.196ZM57.051 -64.712C56.825 -65.027 56.57 -65.327 56.287 -65.603L52.432 -61.661C52.475 -61.619 52.523 -61.565 52.577 -61.49ZM56.287 -65.603C55.722 -66.156 55.041 -66.608 54.311 -66.917L52.163 -61.839C52.283 -61.788 52.346 -61.745 52.432 -61.661ZM54.311 -66.917C53.581 -67.226 52.78 -67.4 51.988 -67.417L51.866 -61.905C51.975 -61.902 52.043 -61.889 52.163 -61.839ZM51.988 -67.417C51.591 -67.426 51.198 -67.398 50.814 -67.338L51.662 -61.889C51.746 -61.903 51.812 -61.906 51.866 -61.905ZM50.814 -67.338C50.43 -67.278 50.055 -67.187 49.691 -67.072L51.349 -61.814C51.474 -61.853 51.578 -61.876 51.662 -61.889ZM49.691 -67.072C48.233 -66.613 46.936 -65.8 45.579 -64.757L48.938 -60.384C50.008 -61.206 50.85 -61.656 51.349 -61.814ZM45.579 -64.757C42.865 -62.673 39.859 -59.57 35.856 -55.482L39.796 -51.624C43.799 -55.712 46.798 -58.741 48.938 -60.384ZM35.856 -55.482C33.895 -53.48 32.585 -52.49 31.224 -51.928L33.331 -46.832C35.665 -47.797 37.61 -49.393 39.796 -51.624ZM31.224 -51.928C29.864 -51.366 28.218 -51.139 25.415 -51.139L25.415 -45.625C28.51 -45.625 30.997 -45.867 33.331 -46.832ZM25.415 -51.139C20.256 -51.139 17.106 -51.331 14.269 -49.395L17.377 -44.84C18.246 -45.433 20.256 -45.625 25.415 -45.625ZM14.269 -49.395C11.906 -47.783 10.687 -45.331 10.189 -43.05L15.576 -41.874C15.881 -43.272 16.332 -44.128 17.377 -44.84ZM10.189 -43.05C9.691 -40.77 9.756 -38.556 9.786 -36.652L15.299 -36.739C15.269 -38.642 15.271 -40.477 15.576 -41.874ZM9.786 -36.652C9.794 -36.162 9.801 -35.693 9.801 -35.254L15.315 -35.254C15.315 -35.753 15.307 -36.249 15.299 -36.739ZM9.801 -35.254C9.801 -34.815 9.794 -34.346 9.786 -33.855L15.299 -33.769C15.307 -34.259 15.315 -34.755 15.315 -35.254ZM9.786 -33.855C9.756 -31.952 9.691 -29.738 10.189 -27.457L15.576 -28.634C15.271 -30.031 15.269 -31.866 15.299 -33.769ZM10.189 -27.457C10.687 -25.177 11.906 -22.725 14.269 -21.113L17.377 -25.667C16.332 -26.38 15.881 -27.236 15.576 -28.634ZM14.269 -21.113C17.106 -19.177 20.256 -19.369 25.415 -19.369L25.415 -24.883C20.256 -24.883 18.246 -25.075 17.377 -25.667ZM25.415 -19.369C28.218 -19.369 29.864 -19.142 31.224 -18.58L33.331 -23.676C30.997 -24.64 28.51 -24.883 25.415 -24.883ZM31.224 -18.58C32.585 -18.017 33.895 -17.028 35.856 -15.025L39.796 -18.883C37.61 -21.115 35.665 -22.711 33.331 -23.676ZM35.856 -15.025C39.859 -10.938 42.865 -7.835 45.579 -5.75L48.938 -10.123C46.798 -11.767 43.799 -14.796 39.796 -18.883ZM45.579 -5.75C46.936 -4.708 48.233 -3.895 49.691 -3.435L51.349 -8.694C50.85 -8.852 50.008 -9.302 48.938 -10.123ZM49.691 -3.435C50.055 -3.32 50.43 -3.23 50.814 -3.17L51.662 -8.618C51.577 -8.631 51.474 -8.655 51.349 -8.694ZM50.814 -3.17C51.198 -3.11 51.591 -3.082 51.988 -3.09L51.866 -8.603C51.811 -8.602 51.746 -8.605 51.662 -8.618ZM51.988 -3.09C52.78 -3.108 53.581 -3.282 54.311 -3.591L52.163 -8.669C52.043 -8.618 51.975 -8.605 51.866 -8.603ZM54.311 -3.591C55.041 -3.9 55.722 -4.352 56.287 -4.905L52.432 -8.847C52.346 -8.763 52.283 -8.72 52.163 -8.669ZM56.287 -4.905C56.57 -5.181 56.825 -5.481 57.051 -5.796L52.577 -9.018C52.523 -8.943 52.475 -8.889 52.432 -8.847ZM57.051 -5.796C57.278 -6.11 57.477 -6.44 57.652 -6.779L52.755 -9.312C52.691 -9.189 52.631 -9.093 52.577 -9.018ZM57.652 -6.779C58.355 -8.138 58.708 -9.637 58.944 -11.346L53.482 -12.103C53.294 -10.742 53.009 -9.803 52.755 -9.312ZM58.944 -11.346C59.418 -14.766 59.396 -19.131 59.396 -24.911L53.882 -24.911C53.882 -19.131 53.859 -14.824 53.482 -12.103ZM69.393 -40.656L84.097 -25.952L87.996 -29.851L73.292 -44.555ZM84.097 -25.952C85.174 -24.876 86.919 -24.876 87.996 -25.952C89.073 -27.029 89.073 -28.775 87.996 -29.851ZM73.292 -44.555C72.215 -45.632 70.47 -45.632 69.393 -44.555C68.316 -43.479 68.316 -41.733 69.393 -40.656ZM73.292 -25.952L87.996 -40.656L84.097 -44.555L69.393 -29.851ZM87.996 -40.656C89.073 -41.733 89.073 -43.479 87.996 -44.555C86.919 -45.632 85.174 -45.632 84.097 -44.555ZM69.393 -29.851C68.316 -28.775 68.316 -27.029 69.393 -25.952C70.47 -24.876 72.215 -24.876 73.292 -25.952Z" },
unmute: { viewBox: "-5.20 -74.95 79.4 79.4", path: "M59.397 -24.911L59.397 -45.596L53.883 -45.596L53.883 -24.911ZM59.397 -45.596C59.397 -51.377 59.419 -55.742 58.946 -59.162L53.484 -58.405C53.861 -55.684 53.883 -51.377 53.883 -45.596ZM58.946 -59.162C58.709 -60.872 58.356 -62.371 57.653 -63.729L52.756 -61.195C53.01 -60.704 53.295 -59.765 53.484 -58.405ZM57.653 -63.729C57.477 -64.069 57.278 -64.399 57.051 -64.713L52.578 -61.489C52.632 -61.414 52.692 -61.318 52.756 -61.195ZM57.051 -64.713C56.824 -65.028 56.569 -65.327 56.287 -65.604L52.433 -61.66C52.476 -61.618 52.524 -61.564 52.578 -61.489ZM56.287 -65.604C55.721 -66.156 55.04 -66.609 54.309 -66.917L52.163 -61.838C52.283 -61.787 52.347 -61.744 52.433 -61.66ZM54.31 -66.917C53.579 -67.226 52.778 -67.4 51.986 -67.417L51.864 -61.905C51.973 -61.902 52.042 -61.889 52.163 -61.838ZM51.986 -67.417C51.589 -67.426 51.196 -67.398 50.812 -67.338L51.659 -61.889C51.744 -61.903 51.81 -61.906 51.864 -61.905ZM50.812 -67.338C50.428 -67.278 50.053 -67.187 49.689 -67.073L51.346 -61.814C51.471 -61.853 51.575 -61.876 51.659 -61.889ZM49.689 -67.073C48.23 -66.613 46.932 -65.8 45.575 -64.758L48.932 -60.384C50.003 -61.206 50.846 -61.656 51.346 -61.814ZM45.575 -64.758C42.859 -62.674 39.851 -59.571 35.845 -55.483L39.783 -51.624C43.789 -55.711 46.791 -58.74 48.932 -60.384ZM35.845 -55.483C33.883 -53.481 32.571 -52.491 31.209 -51.928L33.315 -46.832C35.65 -47.796 37.596 -49.392 39.783 -51.624ZM31.209 -51.928C29.847 -51.366 28.2 -51.139 25.394 -51.139L25.394 -45.625C28.492 -45.625 30.98 -45.867 33.315 -46.832ZM25.394 -51.139C24.98 -51.139 24.541 -51.145 24.084 -51.151L24.007 -45.638C24.465 -45.632 24.928 -45.625 25.394 -45.625ZM24.084 -51.151C22.19 -51.178 19.992 -51.241 17.726 -50.727L18.945 -45.349C20.304 -45.657 22.113 -45.664 24.007 -45.638ZM17.726 -50.727C15.459 -50.213 13.027 -48.951 11.461 -46.558L16.074 -43.538C16.772 -44.603 17.585 -45.041 18.945 -45.349ZM11.461 -46.558C9.579 -43.685 9.771 -40.522 9.771 -35.254L15.285 -35.254C15.285 -40.522 15.477 -42.627 16.074 -43.538ZM9.771 -35.254C9.771 -29.986 9.579 -26.823 11.461 -23.95L16.074 -26.97C15.477 -27.881 15.285 -29.986 15.285 -35.254ZM11.461 -23.95C13.027 -21.557 15.459 -20.295 17.726 -19.781L18.945 -25.159C17.585 -25.467 16.772 -25.904 16.074 -26.97ZM17.726 -19.781C19.992 -19.267 22.19 -19.33 24.084 -19.356L24.007 -24.87C22.113 -24.843 20.304 -24.85 18.945 -25.159ZM24.084 -19.356C24.541 -19.363 24.98 -19.369 25.394 -19.369L25.394 -24.883C24.928 -24.883 24.464 -24.876 24.007 -24.87ZM25.394 -19.369C28.2 -19.369 29.847 -19.142 31.209 -18.58L33.315 -23.676C30.98 -24.64 28.492 -24.883 25.394 -24.883ZM31.209 -18.58C32.571 -18.017 33.883 -17.027 35.845 -15.025L39.783 -18.884C37.596 -21.116 35.65 -22.711 33.315 -23.676ZM35.845 -15.025C39.851 -10.937 42.859 -7.834 45.575 -5.75L48.932 -10.124C46.791 -11.768 43.789 -14.796 39.783 -18.884ZM45.575 -5.75C46.932 -4.708 48.23 -3.895 49.689 -3.435L51.346 -8.694C50.846 -8.852 50.003 -9.302 48.932 -10.124ZM49.689 -3.435C50.053 -3.32 50.428 -3.23 50.812 -3.17L51.659 -8.618C51.575 -8.632 51.471 -8.655 51.346 -8.694ZM50.812 -3.17C51.196 -3.11 51.589 -3.082 51.986 -3.09L51.864 -8.603C51.809 -8.602 51.744 -8.605 51.659 -8.618ZM51.986 -3.09C52.778 -3.108 53.579 -3.282 54.31 -3.591L52.163 -8.669C52.042 -8.619 51.973 -8.606 51.864 -8.603ZM54.31 -3.591C55.04 -3.899 55.721 -4.352 56.287 -4.904L52.433 -8.848C52.347 -8.764 52.283 -8.72 52.163 -8.67ZM56.287 -4.904C56.569 -5.18 56.824 -5.48 57.051 -5.795L52.578 -9.019C52.524 -8.944 52.476 -8.89 52.433 -8.848ZM57.051 -5.795C57.278 -6.109 57.477 -6.439 57.653 -6.779L52.756 -9.313C52.692 -9.19 52.632 -9.094 52.578 -9.019ZM57.653 -6.779C58.356 -8.137 58.709 -9.636 58.946 -11.346L53.484 -12.103C53.295 -10.743 53.01 -9.804 52.756 -9.313ZM58.946 -11.346C59.419 -14.766 59.397 -19.131 59.397 -24.911L53.883 -24.911C53.883 -19.131 53.861 -14.824 53.484 -12.103Z" }
};
function coordinate(position) {
return new mapkit.Coordinate(position[1], position[0]);
}
function style(s) {
return new mapkit.Style({
strokeColor: s.stroke,
strokeOpacity: s.strokeOpacity,
lineWidth: s.strokeWidth,
lineJoin: "round",
lineCap: "round",
fillColor: s.fill,
fillOpacity: s.fillOpacity,
});
}
function addShapes(features, layers, slot) {
function add(index, overlay) {
(layers[index] = layers[index] || []).push(overlay);
}
features.forEach(function (feature) {
const geometry = feature.geometry;
if (!geometry) return;
const styles = S.overlayStyles(S.variant(feature.properties, slot));
styles.forEach(function (s, index) {
const mapkitStyle = style(s);
switch (geometry.type) {
case "LineString":
add(index, new mapkit.PolylineOverlay(geometry.coordinates.map(coordinate), { style: mapkitStyle }));
break;
case "MultiLineString":
geometry.coordinates.forEach(function (line) {
add(index, new mapkit.PolylineOverlay(line.map(coordinate), { style: mapkitStyle }));
});
break;
case "Polygon":
add(index, new mapkit.PolygonOverlay(geometry.coordinates.map(function (ring) { return ring.map(coordinate); }), { style: mapkitStyle }));
break;
case "MultiPolygon":
geometry.coordinates.forEach(function (polygon) {
add(index, new mapkit.PolygonOverlay(polygon.map(function (ring) { return ring.map(coordinate); }), { style: mapkitStyle }));
});
break;
}
});
});
}
function text(className, lines, size) {
const element = document.createElement("div");
element.className = className;
element.style.fontSize = size + "px";
lines.forEach(function (line) {
const row = document.createElement("div");
row.textContent = line;
element.appendChild(row);
});
return element;
}
function setTextVariables(element, text) {
if (text.colorSet) element.style.setProperty("--stw-text", text.color); else element.style.removeProperty("--stw-text");
if (text.haloSet) element.style.setProperty("--stw-halo", text.haloColor); else element.style.removeProperty("--stw-halo");
element.style.setProperty("--stw-halo-width", text.haloWidth + "px");
}
function orientCallout(entry, direction, length, line) {
const root = entry.root;
root.style.setProperty("--stw-length", (line === false ? 0 : length) + "px");
root.style.setProperty("--stw-end-x", direction.x * length + "px");
root.style.setProperty("--stw-end-y", direction.y * length + "px");
root.style.setProperty("--stw-angle", Math.round(Math.atan2(direction.y, direction.x) * 180 / Math.PI) + "deg");
root.style.setProperty("--stw-tx", direction.tx + "%");
root.style.setProperty("--stw-ty", direction.ty + "%");
entry.body.style.textAlign = entry.label.align === "center" ? direction.align : entry.label.align;
}
function calloutElement(entry, color, textStyle) {
const label = entry.label;
const root = document.createElement("div");
root.className = "stw-callout";
root.setAttribute("data-stw-callout", entry.id);
setTextVariables(root, textStyle);
root.style.setProperty("--stw-line", label.lineColor);
root.style.setProperty("--stw-line-opacity", label.lineOpacity);
root.style.setProperty("--stw-line-width", label.lineWidth + "px");
root.style.setProperty("--stw-dot", color);
const body = document.createElement("div");
body.className = "stw-callout__label";
body.appendChild(text("stw-callout__title", label.title, label.titleSize));
if (label.description.length > 0) body.appendChild(text("stw-callout__description", label.description, label.descriptionSize));
const dot = document.createElement("div");
dot.className = "stw-callout__dot";
const line = document.createElement("div");
line.className = "stw-callout__line";
root.appendChild(body);
root.appendChild(line);
root.appendChild(dot);
entry.root = root;
entry.body = body;
if (entry.created) entry.created(0);
const first = S.placeCallouts([{ x: 0, y: 0, width: 0, height: 0, distance: label.distance }], null)[0];
orientCallout(entry, entry.direction || S.CALLOUT_DIRECTIONS[0], entry.length || first.length, entry.line === undefined ? first.line : entry.line);
return root;
}
let density = 1;
let padding = 60;
let pinnedId = null;
function layoutCallouts(map, container, entries) {
if (!map.convertCoordinateToPointOnPage || !container.getBoundingClientRect) return true;
const rect = container.getBoundingClientRect();
entries.forEach(function (entry) {
const live = container.querySelector ? container.querySelector('[data-stw-callout="' + entry.id + '"]') : null;
if (live && live !== entry.root) {
entry.root = live;
entry.body = live.querySelector(".stw-callout__label");
}
});
const built = entries.filter(function (entry) { return entry.root; });
const ready = built.filter(function (entry) { return entry.body.offsetWidth > 0; });
const inputs = ready.map(function (entry) {
const point = map.convertCoordinateToPointOnPage(entry.coordinate);
return { x: point.x - rect.left - (root.pageXOffset || 0), y: point.y - rect.top - (root.pageYOffset || 0), width: entry.body.offsetWidth, height: entry.body.offsetHeight, distance: entry.label.distance, priority: entry.priority, pinned: entry.id === pinnedId };
});
const choices = S.placeCallouts(inputs, { width: rect.width, height: rect.height }, density, padding);
ready.forEach(function (entry, index) {
entry.direction = choices[index].direction;
entry.length = choices[index].length;
entry.line = choices[index].line;
entry.root.classList.toggle("stw-callout--hidden", choices[index].hidden);
orientCallout(entry, entry.direction, entry.length, entry.line);
});
return ready.length === built.length;
}
function addPoints(features, mapshot, items, slot, entries) {
const withCallouts = mapshot["marker-callout"] === true;
features.forEach(function (feature, featureIndex) {
const geometry = feature.geometry;
if (!geometry || (geometry.type !== "Point" && geometry.type !== "MultiPoint")) return;
const positions = geometry.type === "Point" ? [geometry.coordinates] : geometry.coordinates;
const resolved = S.variant(feature.properties, slot);
const properties = Object.assign({}, { "marker-size": mapshot["marker-size"] }, resolved);
const label = S.callout(resolved, S.fileVariant(mapshot, slot));
const color = S.markerColor(properties);
const textStyle = S.textStyle(feature.properties, mapshot, slot);
const priority = S.displayPriority(feature.properties);
positions.forEach(function (position, positionIndex) {
let annotation;
const data = { stwKey: featureIndex + ":" + positionIndex };
if (withCallouts && label) {
const entry = { id: String(entries.length), label: label, coordinate: coordinate(position), created: entries.created, priority: priority };
entries.push(entry);
data.calloutId = entry.id;
annotation = new mapkit.Annotation(entry.coordinate, function () { return calloutElement(entry, color, textStyle); }, {
calloutEnabled: false,
size: { width: 8, height: 8 },
data: data,
});
if (priority !== undefined) annotation.displayPriority = priority;
} else {
const marker = { color: color, data: data };
if (priority !== undefined) marker.displayPriority = priority;
if (label) {
marker.title = label.title.join(" ");
marker.subtitle = label.description.join(" ");
}
annotation = new mapkit.MarkerAnnotation(coordinate(position), marker);
}
items.push(annotation);
});
});
}
function lineMidpoint(line) {
const scale = Math.cos((line[0][1] * Math.PI) / 180);
function length(a, b) { return Math.hypot((b[0] - a[0]) * scale, b[1] - a[1]); }
let total = 0;
for (let i = 1; i < line.length; i++) total += length(line[i - 1], line[i]);
let remaining = total / 2;
for (let i = 1; i < line.length; i++) {
const segment = length(line[i - 1], line[i]);
if (remaining <= segment || i === line.length - 1) {
const t = segment === 0 ? 0 : Math.min(remaining / segment, 1);
const a = line[i - 1];
const b = line[i];
let angle = (-Math.atan2(b[1] - a[1], (b[0] - a[0]) * scale) * 180) / Math.PI;
if (angle > 90) angle -= 180;
if (angle < -90) angle += 180;
return { position: [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], angle: angle };
}
remaining -= segment;
}
return null;
}
function addLineLabels(features, items, slot) {
features.forEach(function (feature) {
const geometry = feature.geometry;
const properties = S.variant(feature.properties, slot);
if (!geometry || properties["label-placement"] !== "line" || typeof properties.title !== "string") return;
const lines = geometry.type === "LineString" ? [geometry.coordinates] : geometry.type === "MultiLineString" ? geometry.coordinates : [];
const textStyle = S.textStyle({
"text-color": properties["label-color"],
"text-halo-color": properties["label-halo-color"],
}, {}, slot);
lines.forEach(function (line) {
const middle = line.length > 1 ? lineMidpoint(line) : null;
if (!middle) return;
items.push(new mapkit.Annotation(coordinate(middle.position), function () {
const element = document.createElement("div");
element.className = "stw-line-label";
setTextVariables(element, textStyle);
const label = text("stw-line-label__text", [properties.title], isFinite(properties["label-size"]) ? properties["label-size"] : 16);
label.style.transform = "translate(-50%, -50%) rotate(" + middle.angle + "deg)";
element.appendChild(label);
return element;
}, { calloutEnabled: false, size: { width: 8, height: 8 } }));
});
});
}
function addCaption(container, stw) {
if (!stw.title && !stw.description) return null;
const caption = document.createElement("div");
caption.className = "stw-caption";
const size = S.MARKER_SIZES.medium.label;
if (stw.title) caption.appendChild(text("stw-caption__title", String(stw.title).split("\n"), size));
if (stw.description) caption.appendChild(text("stw-caption__description", String(stw.description).split("\n"), Math.round(size * 0.8)));
container.appendChild(caption);
return caption;
}
function mapIsDark(map) {
const schemes = mapkit.ColorScheme;
if (schemes && map.colorScheme === schemes.Dark) return true;
if (schemes && map.colorScheme === schemes.Light) return false;
return prefersDark();
}
function lightLabels(map) {
const key = mapTypeKey(map);
const dark = key === "Satellite" || key === "Hybrid" || mapIsDark(map);
if (root.document && root.document.documentElement) root.document.documentElement.classList.toggle("stw-light-map", !dark);
}
function announceScheme() {
if (root.dispatchEvent && typeof root.CustomEvent === "function") root.dispatchEvent(new root.CustomEvent("stw-colorscheme"));
}
function mapTypeKey(map) {
const types = mapkit.MapType;
const found = Object.keys(types).filter(function (key) { return types[key] === map.mapType; });
return found.length > 0 ? found[0] : "Standard";
}
function prefersDark() {
return !!(root.matchMedia && root.matchMedia("(prefers-color-scheme: dark)").matches);
}
function buildItems(features, mapshot, slot, entries) {
const layers = [];
addShapes(features, layers, slot);
const items = [];
layers.forEach(function (overlays) {
overlays.forEach(function (overlay) { items.push(overlay); });
});
addPoints(features, mapshot, items, slot, entries);
addLineLabels(features, items, slot);
return items;
}
const FULLSCREEN_OUT = "M24 16v5.5c0 1.75-.75 2.5-2.5 2.5H16v-1l3-1.5-4-5.5 1-1 5.5 4 1.5-3zM6 16l1.5 3 5.5-4 1 1-4 5.5 3 1.5v1H7.5C5.75 24 5 23.25 5 21.5V16zm7-11v1l-3 1.5 4 5.5-1 1-5.5-4L6 13H5V7.5C5 5.75 5.75 5 7.5 5zm11 2.5c0-1.75-.75-2.5-2.5-2.5H16v1l3 1.5-4 5.5 1 1 5.5-4 1.5 3h1z";
const FULLSCREEN_IN = "M5 5l7.5 7.5M12.5 7v5.5H7M24 5l-7.5 7.5M16.5 7v5.5H22M5 24l7.5-7.5M12.5 22v-5.5H7M24 24l-7.5-7.5M16.5 22v-5.5H22";
function addOpacitySlider(container, map, overlay, value, demo) {
const doc = root.document;
if (!doc || !container.appendChild || !container.addEventListener) return null;
const slider = doc.createElement("input");
slider.type = "range";
slider.min = "0";
slider.max = "1";
slider.step = "0.1";
slider.value = String(value);
const box = doc.createElement("div");
box.className = "stw-opacity";
box.appendChild(slider);
slider.title = "Tile opacity";
slider.setAttribute("aria-label", "Tile opacity");
function fill() { slider.style.setProperty("--p", Number(slider.value) * 100 + "%"); }
function tint() {
const key = mapTypeKey(map);
box.classList.toggle("stw-opacity--dark", key === "Satellite" || key === "Hybrid" || mapIsDark(map));
}
slider.addEventListener("input", function () { overlay.opacity = Number(slider.value); fill(); });
fill();
tint();
if (map.addEventListener) map.addEventListener("map-type-change", tint);
if (root.addEventListener) root.addEventListener("stw-colorscheme", tint);
container.appendChild(box);
addOpacityTip(container, map, slider, overlay, value, fill, demo);
return slider;
}
const TIP_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/></svg>';
function followScheme(map, element, className) {
function tint() { element.classList.toggle(className, mapIsDark(map)); }
tint();
const scheme = root.matchMedia ? root.matchMedia("(prefers-color-scheme: dark)") : null;
if (scheme && scheme.addEventListener) scheme.addEventListener("change", tint);
if (root.addEventListener) root.addEventListener("stw-colorscheme", tint);
}
function tipDismissed(id) {
try { return root.localStorage.getItem("stw-tip-" + id) === "1"; } catch (error) { return false; }
}
function dismissTip(id) {
try { root.localStorage.setItem("stw-tip-" + id, "1"); } catch (error) {   }
}
const DEMO_MS = 60000;
const DEMO_STEP_MS = 750;
function addOpacityTip(container, map, slider, overlay, start, fill, demo) {
const doc = root.document;
if (!doc || !root.STWStyle || !root.setTimeout || tipDismissed("opacity")) return null;
const tip = doc.createElement("div");
tip.className = "stw-tip";
tip.setAttribute("role", "status");
tip.innerHTML = '<span class="stw-tip-icon">' + TIP_ICON + '</span><span class="stw-tip-text"><b>Adjust Opacity</b><span>Drag the opacity slider to show the satellite map.</span></span><button type="button" class="stw-tip-close" aria-label="Close tip">\u00d7</button>';
followScheme(map, tip, "stw-tip--dark");
const steps = root.STWStyle.opacitySteps(start);
let timer = null;
let index = 0;
function set(value) { slider.value = String(value); overlay.opacity = value; fill(); }
function stop(restore) {
if (timer) root.clearTimeout(timer);
timer = null;
if (restore) set(Number(start));
}
const cycle = steps.slice(0, -1);
let began = 0;
function next() {
if (!began) began = Date.now();
if (Date.now() - began >= DEMO_MS) { stop(true); return; }
set(cycle[index++ % cycle.length]);
timer = root.setTimeout(next, DEMO_STEP_MS);
}
tip.querySelector(".stw-tip-close").addEventListener("click", function () {
stop(timer !== null);
dismissTip("opacity");
if (tip.parentNode) tip.parentNode.removeChild(tip);
});
["pointerdown", "keydown"].forEach(function (name) { slider.addEventListener(name, function () { stop(false); }); });
container.appendChild(tip);
const reduced = root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (demo && !reduced) timer = root.setTimeout(next, 900);
return tip;
}
const SEARCH_LIMIT = 8;
const SEARCH_ICON_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="9.3 -75.5 80 80" fill="currentColor"><path d="M88.802 -34.927L88.802 -45.415L83.288 -45.415L83.288 -34.927ZM88.802 -45.415C88.802 -52.561 89.053 -56.993 85.87 -60.274L81.912 -56.435C83.036 -55.276 83.288 -52.561 83.288 -45.415ZM85.87 -60.274C84.279 -61.915 82.11 -62.706 79.786 -63.028L79.029 -57.566C80.71 -57.333 81.35 -57.014 81.912 -56.435ZM79.786 -63.028C77.463 -63.35 74.806 -63.331 71.341 -63.331L71.341 -57.817C74.806 -57.817 77.349 -57.799 79.029 -57.566ZM71.341 -63.331L63.7 -63.331L63.7 -57.817L71.341 -57.817ZM63.7 -63.331C60.331 -63.331 61.532 -63.047 58.503 -64.566L56.031 -59.638C59.067 -58.115 60.324 -57.817 63.7 -57.817ZM58.503 -64.566L46.256 -70.709L43.784 -65.78L56.031 -59.638ZM46.256 -70.709C41.143 -73.274 38.18 -74.877 34.536 -74.758L34.716 -69.247C36.52 -69.306 38.671 -68.345 43.784 -65.78ZM34.536 -74.758C30.892 -74.639 28.037 -72.846 23.092 -69.952L25.877 -65.193C30.822 -68.087 32.913 -69.188 34.716 -69.247ZM23.092 -69.952L18.578 -67.311L21.363 -62.552L25.877 -65.193ZM18.578 -67.311C14.946 -65.185 12.593 -63.933 11.123 -61.331L15.924 -58.619C16.451 -59.553 17.731 -60.426 21.363 -62.552ZM11.123 -61.331C9.653 -58.728 9.768 -56.054 9.768 -51.748L15.282 -51.748C15.282 -56.054 15.397 -57.686 15.924 -58.619ZM9.768 -51.748L9.768 -21.474L15.282 -21.474L15.282 -51.748ZM9.768 -21.474C9.768 -18.645 9.758 -16.488 9.938 -14.644L15.426 -15.179C15.291 -16.558 15.282 -18.645 15.282 -21.474ZM9.938 -14.644C10.028 -13.722 10.166 -12.87 10.42 -12.042L15.691 -13.663C15.592 -13.985 15.493 -14.49 15.426 -15.179ZM10.42 -12.042C10.548 -11.628 10.706 -11.22 10.905 -10.824L15.83 -13.304C15.789 -13.386 15.74 -13.502 15.691 -13.663ZM10.905 -10.824C11.104 -10.428 11.346 -10.045 11.629 -9.691L15.937 -13.133C15.905 -13.172 15.872 -13.222 15.83 -13.304ZM11.629 -9.69C12.874 -8.133 14.638 -7.066 16.602 -6.713L17.579 -12.14C16.948 -12.253 16.366 -12.596 15.936 -13.133ZM16.602 -6.713C17.051 -6.632 17.507 -6.604 17.952 -6.621L17.739 -12.131C17.662 -12.128 17.617 -12.133 17.578 -12.14ZM17.952 -6.621C18.397 -6.638 18.831 -6.7 19.254 -6.792L18.076 -12.179C17.926 -12.146 17.816 -12.134 17.739 -12.131ZM19.254 -6.792C20.099 -6.977 20.898 -7.279 21.728 -7.658L19.443 -12.676C18.837 -12.4 18.375 -12.244 18.076 -12.179ZM21.728 -7.658C23.389 -8.414 25.205 -9.489 27.592 -10.886L24.806 -15.645C22.42 -14.248 20.656 -13.228 19.443 -12.676ZM27.591 -10.885C27.746 -10.976 27.898 -11.066 28.05 -11.155L25.258 -15.91C25.107 -15.821 24.956 -15.732 24.807 -15.645ZM28.05 -11.155C31.13 -12.963 33.419 -14.229 36.06 -13.866L36.813 -19.328C32.063 -19.982 28.338 -17.718 25.258 -15.91ZM36.061 -13.866C37.854 -13.619 39.947 -12.555 42.212 -11.32L44.851 -16.162C42.586 -17.396 39.983 -18.891 36.813 -19.328ZM42.212 -11.32C42.912 -10.939 43.63 -10.547 44.373 -10.174L46.845 -15.103C46.217 -15.418 45.551 -15.78 44.851 -16.162ZM44.373 -10.174C45.734 -9.491 47.391 -10.041 48.073 -11.402C48.756 -12.764 48.206 -14.42 46.845 -15.103ZM83.288 -34.927C83.288 -33.404 84.522 -32.17 86.045 -32.17C87.567 -32.17 88.802 -33.404 88.802 -34.927ZM31.824 -72.007L31.824 -16.742L37.338 -16.742L37.338 -72.007ZM57.556 -60.954L57.556 -38.848L63.07 -38.848L63.07 -60.954ZM57.556 -38.848C57.556 -37.325 58.79 -36.091 60.313 -36.091C61.835 -36.091 63.07 -37.325 63.07 -38.848ZM63.07 -60.954C63.07 -62.476 61.835 -63.711 60.313 -63.711C58.79 -63.711 57.556 -62.476 57.556 -60.954ZM77.148 -3.24L83.931 3.461L87.806 -0.461L81.023 -7.162ZM83.931 3.461C85.014 4.532 86.76 4.521 87.83 3.438C88.9 2.355 88.889 0.609 87.806 -0.461ZM81.023 -7.162C79.94 -8.233 78.195 -8.222 77.124 -7.139C76.054 -6.056 76.065 -4.31 77.148 -3.24ZM80.233 -14.528C80.233 -11.658 79.08 -9.094 77.208 -7.221L81.107 -3.323C83.971 -6.188 85.747 -10.169 85.747 -14.528ZM77.208 -7.221C75.335 -5.348 72.772 -4.195 69.903 -4.195L69.903 1.319C74.262 1.319 78.243 -0.458 81.107 -3.323ZM69.903 -4.195C67.035 -4.195 64.472 -5.348 62.599 -7.221L58.7 -3.323C61.564 -0.458 65.544 1.319 69.903 1.319ZM62.599 -7.221C60.726 -9.094 59.573 -11.658 59.573 -14.528L54.059 -14.528C54.059 -10.169 55.836 -6.187 58.7 -3.323ZM59.573 -14.528C59.573 -17.398 60.726 -19.962 62.599 -21.835L58.7 -25.734C55.836 -22.869 54.059 -18.888 54.059 -14.528ZM62.599 -21.835C64.472 -23.708 67.035 -24.861 69.903 -24.861L69.903 -30.375C65.544 -30.375 61.564 -28.598 58.7 -25.734ZM69.903 -24.861C72.772 -24.861 75.335 -23.708 77.208 -21.835L81.107 -25.734C78.243 -28.598 74.262 -30.375 69.903 -30.375ZM77.208 -21.835C79.08 -19.962 80.233 -17.398 80.233 -14.528L85.747 -14.528C85.747 -18.888 83.971 -22.869 81.107 -25.734Z"/></svg>';
function addSearch(container, map, features, annotations, moved) {
const doc = root.document;
const index = root.STWStyle.searchIndex(features);
if (!doc || index.length === 0 || !mapkit.CoordinateRegion || !mapkit.CoordinateSpan) return null;
const box = doc.createElement("div");
box.className = "stw-search";
const input = doc.createElement("input");
input.type = "search";
input.className = "stw-search-input";
input.placeholder = "Search";
input.autocomplete = "off";
input.setAttribute("aria-label", "Search the map");
input.setAttribute("role", "combobox");
input.setAttribute("aria-expanded", "false");
const list = doc.createElement("ul");
list.className = "stw-search-list";
list.setAttribute("role", "listbox");
list.hidden = true;
const icon = doc.createElement("span");
icon.className = "stw-search-icon";
icon.setAttribute("aria-hidden", "true");
icon.innerHTML = SEARCH_ICON_SVG;
box.appendChild(icon);
box.appendChild(input);
input.addEventListener("focus", function () {
container.querySelectorAll(".stw-tip-close").forEach(function (close) { close.click(); });
});
box.appendChild(list);
container.appendChild(box);
followScheme(map, box, "stw-search--dark");
let rows = [];
let active = -1;
function close() {
list.hidden = true;
input.setAttribute("aria-expanded", "false");
active = -1;
}
function highlight(next) {
active = next;
Array.prototype.forEach.call(list.children, function (row, i) {
row.classList.toggle("stw-search-row--active", i === active);
row.setAttribute("aria-selected", i === active ? "true" : "false");
});
}
function reveal(entry) {
let done = false;
function open() {
if (done) return;
done = true;
const found = annotations().filter(function (item) { return item.data && item.data.stwKey === entry.key; })[0];
if (!found) return;
if (found.data.calloutId !== undefined && container.querySelector) {
const element = container.querySelector('[data-stw-callout="' + found.data.calloutId + '"]');
if (element) {
element.classList.add("stw-callout--found");
root.setTimeout(function () { element.classList.remove("stw-callout--found"); }, 3000);
}
} else {
map.selectedAnnotation = found;
}
}
if (map.addEventListener) {
const once = function () { map.removeEventListener("region-change-end", once); open(); };
map.addEventListener("region-change-end", once);
}
root.setTimeout(open, 1500);
}
function flyTo(entry) {
moved();
const current = map.region && map.region.span ? map.region.span.latitudeDelta : 0.004;
const span = Math.min(current || 0.004, 0.004);
const center = new mapkit.Coordinate(entry.latitude, entry.longitude);
map.setRegionAnimated(new mapkit.CoordinateRegion(center, new mapkit.CoordinateSpan(span, span)));
reveal(entry);
}
function showAll(entries) {
moved();
const bounds = root.STWStyle.searchBounds(entries);
if (!bounds) return;
const latitude = Math.max((bounds.north - bounds.south) * 1.5, 0.002);
const longitude = Math.max((bounds.east - bounds.west) * 1.5, 0.002);
const center = new mapkit.Coordinate((bounds.north + bounds.south) / 2, (bounds.east + bounds.west) / 2);
map.setRegionAnimated(new mapkit.CoordinateRegion(center, new mapkit.CoordinateSpan(latitude, longitude)));
}
function choose(row) {
if (!row) return;
input.value = row.entry ? row.entry.title : input.value;
close();
if (row.entry) flyTo(row.entry);
else showAll(row.all);
}
function addRow(row, label, detail) {
const item = doc.createElement("li");
item.className = "stw-search-row";
item.setAttribute("role", "option");
const name = doc.createElement("span");
name.className = "stw-search-title";
name.textContent = label;
item.appendChild(name);
if (detail) {
const sub = doc.createElement("span");
sub.className = "stw-search-detail";
sub.textContent = detail;
item.appendChild(sub);
}
item.addEventListener("mousedown", function (event) { event.preventDefault(); choose(row); });
list.appendChild(item);
rows.push(row);
}
function update() {
const matches = root.STWStyle.searchMatches(index, input.value);
list.innerHTML = "";
rows = [];
active = -1;
if (matches.length === 0) {
if (input.value.trim()) {
const none = doc.createElement("li");
none.className = "stw-search-none";
none.textContent = "No matches";
list.appendChild(none);
list.hidden = false;
input.setAttribute("aria-expanded", "true");
} else {
close();
}
return;
}
if (matches.length > 1) addRow({ all: matches }, "Show all " + matches.length + " matches", "");
matches.slice(0, SEARCH_LIMIT).forEach(function (entry) { addRow({ entry: entry }, entry.title, entry.description); });
list.hidden = false;
input.setAttribute("aria-expanded", "true");
}
input.addEventListener("input", update);
input.addEventListener("focus", update);
input.addEventListener("blur", close);
input.addEventListener("keydown", function (event) {
if (event.key === "ArrowDown" && rows.length) { event.preventDefault(); highlight((active + 1) % rows.length); }
else if (event.key === "ArrowUp" && rows.length) { event.preventDefault(); highlight(active <= 0 ? rows.length - 1 : active - 1); }
else if (event.key === "Enter") {
event.preventDefault();
choose(rows[active >= 0 ? active : 0]);
} else if (event.key === "Escape") { input.value = ""; update(); }
});
["pointerdown", "wheel", "keydown"].forEach(function (name) { box.addEventListener(name, function (event) { event.stopPropagation(); }); });
return box;
}
function addFullscreenButton(container, showsMapType, map, changed) {
const doc = root.document;
if (!doc || !root.location || !container.appendChild) return null;
const button = doc.createElement("button");
button.type = "button";
button.className = showsMapType ? "stw-fullscreen-button" : "stw-fullscreen-button stw-fullscreen-button--alone";
const svg = "http://www.w3.org/2000/svg";
const icon = doc.createElementNS(svg, "svg");
icon.setAttribute("viewBox", "0 0 29 29");
const path = doc.createElementNS(svg, "path");
icon.appendChild(path);
button.appendChild(icon);
container.appendChild(button);
function tint() {
const key = mapTypeKey(map);
button.classList.toggle("stw-fullscreen-button--dark", key === "Satellite" || key === "Hybrid" || mapIsDark(map));
}
tint();
if (map.addEventListener) map.addEventListener("map-type-change", tint);
const scheme = root.matchMedia ? root.matchMedia("(prefers-color-scheme: dark)") : null;
if (scheme && scheme.addEventListener) scheme.addEventListener("change", tint);
if (root.addEventListener) root.addEventListener("stw-colorscheme", tint);
const framed = root.parent && root.parent !== root;
let on = false;
function show(next) {
const was = on;
on = next;
if (changed && was !== next) changed(next);
button.title = on ? "Exit full screen" : "Full screen";
button.setAttribute("aria-label", button.title);
if (on) {
path.setAttribute("d", FULLSCREEN_IN);
path.setAttribute("fill", "none");
path.setAttribute("stroke", "currentColor");
path.setAttribute("stroke-width", "2");
} else {
path.setAttribute("d", FULLSCREEN_OUT);
path.setAttribute("fill", "currentColor");
path.removeAttribute("stroke");
}
}
function toggle() {
if (doc.fullscreenEnabled) {
if (doc.fullscreenElement) doc.exitFullscreen(); else doc.documentElement.requestFullscreen();
} else if (framed) {
show(!on);
root.parent.postMessage({ type: "stw-fullscreen", on: on }, "*");
}
}
button.addEventListener("click", toggle);
doc.addEventListener("fullscreenchange", function () { show(!!doc.fullscreenElement); });
doc.addEventListener("keydown", function (event) {
if (event.key === "Escape" && on && !doc.fullscreenElement) toggle();
});
root.addEventListener("message", function (event) {
if (event.data && event.data.type === "stw-fullscreen-exit") show(false);
});
show(false);
return button;
}
function iconButton(doc, className, icon) {
const button = doc.createElement("button");
button.type = "button";
button.className = className;
const svg = "http://www.w3.org/2000/svg";
const element = doc.createElementNS(svg, "svg");
button.appendChild(element);
button.setIcon = function (name) {
const glyph = ICONS[name];
element.setAttribute("viewBox", glyph.viewBox);
while (element.firstChild) element.removeChild(element.firstChild);
(glyph.shapes || [[glyph.path, "ink"]]).forEach(function (shape) {
const path = doc.createElementNS(svg, "path");
path.setAttribute("d", shape[0]);
path.setAttribute("class", "stw-icon-" + shape[1]);
element.appendChild(path);
});
};
button.setIcon(icon);
return button;
}
function followTint(map, button) {
function tint() {
const key = mapTypeKey(map);
button.classList.toggle("stw-lightswitch-button--dark", key === "Satellite" || key === "Hybrid" || mapIsDark(map));
}
tint();
if (map.addEventListener) map.addEventListener("map-type-change", tint);
const scheme = root.matchMedia ? root.matchMedia("(prefers-color-scheme: dark)") : null;
if (scheme && scheme.addEventListener) scheme.addEventListener("change", tint);
if (root.addEventListener) root.addEventListener("stw-colorscheme", tint);
}
function addLightswitchButton(container, map, column) {
const doc = root.document;
if (!doc || !container.appendChild) return null;
const button = iconButton(doc, "stw-lightswitch-button", "darkMode");
button.style.setProperty("--stw-column", String(column));
container.appendChild(button);
let dark = mapIsDark(map);
function refresh(force) {
if (force) {
map.colorScheme = dark ? mapkit.ColorScheme.Dark : mapkit.ColorScheme.Light;
announceScheme();
}
button.title = dark ? "Show light map" : "Show dark map";
button.setAttribute("aria-label", button.title);
}
refresh(false);
followTint(map, button);
button.addEventListener("click", function () { dark = !dark; refresh(true); });
return button;
}
function addMuteButton(container, map, column) {
const doc = root.document;
if (!doc || !container.appendChild) return null;
const button = iconButton(doc, "stw-lightswitch-button stw-mute-button", "mute");
button.style.setProperty("--stw-column", String(column));
container.appendChild(button);
function refresh() {
const muted = map.mapType === mapkit.MapType.MutedStandard;
button.setIcon(muted ? "unmute" : "mute");
button.setAttribute("aria-pressed", muted ? "true" : "false");
button.title = muted ? "Show the standard map" : "Show the muted map";
button.setAttribute("aria-label", button.title);
}
refresh();
followTint(map, button);
button.addEventListener("click", function () {
map.mapType = map.mapType === mapkit.MapType.MutedStandard ? mapkit.MapType.Standard : mapkit.MapType.MutedStandard;
refresh();
});
if (map.addEventListener) map.addEventListener("map-type-change", refresh);
return button;
}
function addHomeButton(container, map, column) {
const doc = root.document;
if (!doc || !container.appendChild || !root.location) return null;
const button = iconButton(doc, "stw-lightswitch-button stw-home-button", "home");
button.style.setProperty("--stw-column", String(column));
button.title = "Go to " + root.location.origin + "/";
button.setAttribute("aria-label", button.title);
container.appendChild(button);
followTint(map, button);
button.addEventListener("click", function () {
const target = root.top && root.top !== root ? root.top : root;
target.location.href = root.location.origin + "/";
});
return button;
}
function afterMapControls(container, callback) {
if (!root.MutationObserver || !root.setTimeout || !container.querySelector) { callback(); return; }
const drawn = function () { return !!container.querySelector(".mk-controls-container:not(.mk-logo-hidden)"); };
if (drawn()) { callback(); return; }
let done = false;
const observer = new root.MutationObserver(function () { if (drawn()) finish(); });
function finish() {
if (done) return;
done = true;
observer.disconnect();
callback();
}
observer.observe(container, { childList: true, subtree: true });
root.setTimeout(finish, 3000);
}
function render(map, container, geojson, tileJSON) {
const features = geojson.type === "FeatureCollection" ? geojson.features || [] : geojson.type === "Feature" ? [geojson] : [];
const mapshot = geojson.stw || {};
map.mapType = mapkit.MapType[S.mapType(mapshot)];
const search = root.location ? root.location.search : "";
const scheme = /[?&]scheme=(light|dark)(&|$)/.exec(search);
map.colorScheme = scheme ? (scheme[1] === "dark" ? mapkit.ColorScheme.Dark : mapkit.ColorScheme.Light) : mapkit.ColorScheme.Adaptive;
const startMuted = /[?&]muted=1(&|$)/.test(search);
if (map.mapType === mapkit.MapType.Standard || map.mapType === mapkit.MapType.MutedStandard) {
map.mapType = startMuted ? mapkit.MapType.MutedStandard : mapkit.MapType.Standard;
}
const interactive = !/[?&]interactive=0(&|$)/.test(search);
const rotates = interactive && !/[?&]rotate=0(&|$)/.test(search) && S.buttonShows(mapshot, "rotate");
map.showsMapTypeControl = interactive && !/[?&]maptype=0(&|$)/.test(search) && S.buttonShows(mapshot, "maptype");
let moved = false;
let current = null;
function fit() {
if (!current || current.length === 0) return;
const view = S.view(mapshot);
if (view && mapkit.CoordinateRegion && mapkit.CoordinateSpan) {
const width = container.clientWidth || 800;
const height = container.clientHeight || 600;
const scale = 360 / Math.pow(2, S.effectiveZoom(view.zoom, width, height)) / 256;
const latitudeDelta = Math.min(170, height * scale * Math.cos(view.latitude * Math.PI / 180));
map.setRegionAnimated(new mapkit.CoordinateRegion(new mapkit.Coordinate(view.latitude, view.longitude),
new mapkit.CoordinateSpan(latitudeDelta, Math.min(359, width * scale))), false);
} else {
map.showItems(current, { animate: false, padding: new mapkit.Padding(60, 60, 60, 60) });
}
const heading = /[?&]heading=(\d+)(&|$)/.exec(search);
if (heading && rotates) map.rotation = Number(heading[1]) % 360;
}
if (container.addEventListener) {
["pointerdown", "wheel", "touchstart", "keydown"].forEach(function (name) {
container.addEventListener(name, function () { moved = true; }, { passive: true });
});
}
if (!/[?&]fullscreen=0(&|$)/.test(search)) {
const showsMapType = map.showsMapTypeControl;
let painted = false;
const paint = function () {
if (painted) return;
painted = true;
addFullscreenButton(container, showsMapType, map, function () {
if (!moved && root.setTimeout) root.setTimeout(fit, 400);
});
};
afterMapControls(container, paint);
}
const wants = function (name) {
const match = new RegExp("[?&]" + name + "=([01])(&|$)").exec(search);
return interactive && (match ? match[1] === "1" : isDebug);
};
const showsLight = wants("colorscheme") && S.buttonShows(mapshot, "colorscheme");
const showsMute = wants("mutedbutton") && S.buttonShows(mapshot, "muted");
const showsHome = interactive && isDebug && !/[?&]homebutton=0(&|$)/.test(search);
if (showsLight || showsMute || showsHome) {
let lightPainted = false;
const paintLight = function () {
if (lightPainted) return;
lightPainted = true;
let column = (map.showsMapTypeControl ? 1 : 0) + (/[?&]fullscreen=0(&|$)/.test(search) ? 0 : 1);
if (showsLight) {
addLightswitchButton(container, map, column);
column += 1;
}
if (showsMute) {
addMuteButton(container, map, column);
column += 1;
}
if (showsHome) addHomeButton(container, map, column);
};
afterMapControls(container, paintLight);
}
map.isRotationEnabled = rotates;
map.showsCompass = rotates ? mapkit.FeatureVisibility.Adaptive : mapkit.FeatureVisibility.Hidden;
map.showsZoomControl = interactive;
map.isScrollEnabled = interactive;
map.isZoomEnabled = interactive;
map.showsScale = /[?&]scale=0(&|$)/.test(search) || !S.buttonShows(mapshot, "scale") ? mapkit.FeatureVisibility.Hidden : mapkit.FeatureVisibility.Visible;
let slot = S.appearance(mapIsDark(map), mapTypeKey(map));
let entries = [];
let pending = null;
function newEntries() {
const list = [];
list.created = function (tries) {
if (pending || !root.setTimeout) return;
pending = root.setTimeout(function () {
pending = null;
if (!layoutCallouts(map, container, entries) && (tries || 0) < 20) list.created((tries || 0) + 1);
}, 100);
};
return list;
}
entries = newEntries();
const items = buildItems(features, mapshot, slot, entries);
const capturing = /[?&]capture=1(&|$)/.test(search);
if (capturing && root.document) {
const ready = function () { root.document.documentElement.setAttribute("data-stw-ready", "1"); };
if (map.addEventListener) map.addEventListener("region-change-end", function () { root.setTimeout(ready, 2500); });
root.setTimeout(ready, 8000);
}
const tiles = root.mapkit && mapkit.TileOverlay ? S.tileOverlay(tileJSON) : null;
if (tiles && map.addTileOverlay) {
const options = {};
if (tiles.minimumZ !== undefined) options.minimumZ = tiles.minimumZ;
if (tiles.maximumZ !== undefined) options.maximumZ = tiles.maximumZ;
options.opacity = S.mapkitOpacity(mapshot);
const overlay = new mapkit.TileOverlay(tiles.urlTemplate, options);
if (tiles.urlTemplate.indexOf("{bbox-epsg-3857}") >= 0) {
overlay.urlForTile = function (x, y, z) { return S.tileURL(tiles.urlTemplate, z, x, y); };
}
map.addTileOverlay(overlay);
let appliedKey = "";
const applyClamp = function () {
const latitude = map.center ? map.center.latitude : 0;
const width = container.clientWidth;
const key = latitude.toFixed(2) + "/" + width;
if (key === appliedKey) return;
const clamp = S.zoomRange(mapshot, tiles, latitude, width);
if (clamp && root.mapkit.CameraZoomRange) {
try { map.cameraZoomRange = new mapkit.CameraZoomRange(clamp[0], clamp[1] === Infinity ? 1e9 : clamp[1]); appliedKey = key; } catch (error) {   }
}
};
applyClamp();
if (map.addEventListener) map.addEventListener("region-change-end", applyClamp);
if (interactive && S.buttonShows(mapshot, "opacity")) addOpacitySlider(container, map, overlay, options.opacity, /[?&]demo=1(&|$)/.test(search) || mapshot.demo === true);
}
if (mapshot.mapkit && mapshot.mapkit.replaceMap === true && root.mapkit && mapkit.maps) {
Array.prototype.forEach.call(mapkit.maps, function (each) { try { each._showsDefaultTiles = false; } catch (error) {   } });
}
if (debugTools) debugMap(map, container);
current = items;
if (interactive && (/[?&]search=1(&|$)/.test(search) || S.buttonOn(mapshot, "search"))) addSearch(container, map, features, function () { return current; }, function () { moved = true; });
if (S.view(mapshot) && mapkit.CoordinateRegion && mapkit.CoordinateSpan) map.addItems(items);
fit();
const caption = capturing ? null : addCaption(container, mapshot);
if (caption) setTextVariables(caption, S.textStyle(null, mapshot, slot));
lightLabels(map);
let baseDensity = 1;
let basePadding = 60;
const maxZoomDensity = S.calloutDensity(mapshot.calloutDensityAtMaxZoom);
function atMaxZoom() {
try { return typeof map.maxZoomLevel === "number" && map._impl.zoomLevel >= map.maxZoomLevel - 0.05; } catch (error) { return false; }
}
function relayout() { const atMax = atMaxZoom(); density = atMax ? maxZoomDensity : baseDensity; padding = atMax ? 0 : basePadding; layoutCallouts(map, container, entries); }
const densityQuery = /[?&]density=([0-9.]+)(&|$)/.exec(search);
baseDensity = S.calloutDensity(densityQuery ? Number(densityQuery[1]) : mapshot.calloutDensity);
density = baseDensity;
const paddingQuery = /[?&]padding=([0-9]+)(&|$)/.exec(search);
basePadding = S.calloutPadding(paddingQuery ? Number(paddingQuery[1]) : mapshot.calloutPadding);
padding = basePadding;
if (debugTools && interactive) addDensitySlider(container, baseDensity, function (value) { baseDensity = value; relayout(); });
if (debugTools && interactive) addPaddingSlider(container, basePadding, function (value) { basePadding = value; relayout(); });
if (map.addEventListener) map.addEventListener("region-change-end", relayout);
if (map.addEventListener && container.querySelector) {
const toggle = function (event, on) {
const id = event.annotation && event.annotation.data ? event.annotation.data.calloutId : undefined;
if (id === undefined) return;
const element = container.querySelector('[data-stw-callout="' + id + '"]');
if (element) element.classList.toggle("stw-callout--found", on);
pinnedId = on ? id : (pinnedId === id ? null : pinnedId);
relayout();
};
map.addEventListener("select", function (event) { toggle(event, true); });
map.addEventListener("deselect", function (event) { toggle(event, false); });
}
function restyle() {
lightLabels(map);
const next = S.appearance(mapIsDark(map), mapTypeKey(map));
if (next === slot) return;
slot = next;
map.removeItems(current);
entries = newEntries();
current = buildItems(features, mapshot, slot, entries);
map.addItems(current);
if (caption) setTextVariables(caption, S.textStyle(null, mapshot, slot));
}
if (map.addEventListener) map.addEventListener("map-type-change", restyle);
const query = root.matchMedia ? root.matchMedia("(prefers-color-scheme: dark)") : null;
if (query && query.addEventListener) query.addEventListener("change", restyle);
if (root.addEventListener) root.addEventListener("stw-colorscheme", restyle);
return items;
}
const CROSSHAIRS_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-39 -39 78 78"><g fill="none" stroke-linecap="round">' +
'<g stroke="#fff" stroke-width="5.4"><circle r="26.5"/><path d="M0 -35.3V-17.6M0 35.3V17.6M-35.3 0H-17.6M35.3 0H17.6"/></g>' +
'<g stroke="#000" stroke-width="4.4"><circle r="26.5"/><path d="M0 -35.3V-17.6M0 35.3V17.6M-35.3 0H-17.6M35.3 0H17.6"/></g></g>' +
'<circle r="3.8" fill="#fff"/><circle r="3.3" fill="#000"/></svg>';
function addCrosshairs(container) {
if (!root.document || !container.appendChild) return;
const crosshairs = root.document.createElement("div");
crosshairs.className = "stw-crosshairs";
crosshairs.setAttribute("aria-hidden", "true");
crosshairs.innerHTML = CROSSHAIRS_SVG;
container.appendChild(crosshairs);
}
function addDensitySlider(container, value, onChange) {
const doc = root.document;
if (!doc || !container.appendChild) return;
const box = doc.createElement("label");
box.className = "stw-density";
const text = doc.createElement("span");
const show = function (v) { text.textContent = "calloutDensity: " + Number(v).toFixed(2) + " "; };
show(value);
box.appendChild(text);
const slider = doc.createElement("input");
slider.type = "range";
slider.min = "0";
slider.max = "1";
slider.step = "0.05";
slider.value = String(value);
slider.title = "calloutDensity, a unitless fraction from 0 to 1. A prioritised label gets (1 - calloutDensity) x 60 CSS pixels of clear space on every side, so 0 shows the fewest labels and 1 hides a label only when it overlaps another.";
slider.setAttribute("aria-label", "Callout density");
slider.addEventListener("input", function () {
show(slider.value);
onChange(Number(slider.value));
if (root.console && root.console.log) root.console.log('[stw] "calloutDensity": ' + slider.value + ' (copy into the "stw" object of the GeoJSON, or add ?density=' + slider.value + ' to the URL)');
});
box.appendChild(slider);
container.appendChild(box);
}
function addPaddingSlider(container, value, onChange) {
const doc = root.document;
if (!doc || !container.appendChild) return;
const box = doc.createElement("label");
box.className = "stw-density stw-density--padding";
const text = doc.createElement("span");
const show = function (v) { text.textContent = "calloutPadding: " + v + " px "; };
show(value);
box.appendChild(text);
const slider = doc.createElement("input");
slider.type = "range";
slider.min = "0";
slider.max = "75";
slider.step = "1";
slider.value = String(value);
slider.title = "calloutPadding, a whole number of CSS pixels from 0 to 75 (default 60). A prioritised label keeps (1 - calloutDensity) x calloutPadding pixels clear on every side.";
slider.setAttribute("aria-label", "Callout padding");
slider.addEventListener("input", function () {
show(slider.value);
onChange(Number(slider.value));
if (root.console && root.console.log) root.console.log('[stw] "calloutPadding": ' + slider.value + ' (copy into the "stw" object of the GeoJSON, or add ?padding=' + slider.value + ' to the URL)');
});
box.appendChild(slider);
container.appendChild(box);
}
function debugMap(map, container) {
addCrosshairs(container);
const limit = function (value) { return typeof value === "number" ? value.toFixed(4) : "n/a"; };
try { mapkit.maps[0]._showsTileInfo = true; } catch (error) {   }
if (!map.addEventListener || !root.console || !root.console.log) return;
map.addEventListener("region-change-end", function () {
try {
const lon = Number(map.center.longitude.toPrecision(7));
const lat = Number(map.center.latitude.toPrecision(7));
const zoom = map._impl.zoomLevel;
const distance = map.cameraDistance;
const height = container.clientHeight || (container.getBoundingClientRect ? container.getBoundingClientRect().height : 0);
const width = container.clientWidth || (container.getBoundingClientRect ? container.getBoundingClientRect().width : 0);
const cut2 = (value) => Math.floor(value * 100) / 100;
const estimated = S.estimatedZoom(distance, lat, width);
const feature = {
type: "Feature",
properties: { title: "", description: "" },
geometry: { type: "Point", coordinates: [lon, lat] }
};
let log =    "[stw] \"center\": [" + lon + ", " + lat + "], \"zoom\": " + cut2(zoom);
log += "\n[stw] \"lat, lon\": " + lat + ", " + lon;
log += "\n[stw]  zoom " + cut2(zoom);
log += "\n[stw] *zoom " + cut2(estimated);
log += "\n[stw] min zoom " + cut2(S.worldFitZoom(width, height)) + " (log2(max(" + width + ", " + height + ") / 256))";
log += "\n[stw] MapKit min zoom " + limit(map.minZoomLevel) + "   max zoom " + limit(map.maxZoomLevel);
log += "\n[stw] " + JSON.stringify(feature);
root.console.log(log);
sendZoomSample(map, container, zoom, distance, height, estimated);
} catch (error) {   }
});
}
function sendZoomSample(map, container, zoom, distance, height, estimated) {
if (!root.fetch || !root.location) return;
const width = container.clientWidth || 0;
const fields = [new Date().toISOString(), root.location.pathname, zoom, distance, map.center.latitude, map.center.longitude, height, width,
root.devicePixelRatio || 1, map.rotation || 0, map.pitch === undefined ? "" : map.pitch, map.mapType, estimated];
const line = fields.map(function (value) { return typeof value === "string" && /[",\n]/.test(value) ? '"' + value.replace(/"/g, '""') + '"' : value; }).join(",");
root.fetch("http://" + root.location.hostname + ":1952/zoom", { method: "POST", mode: "no-cors", body: line }).catch(function () {   });
}
const VERSION = "26.11.30.1";
function colophon() {
if (!root.console || !root.console.info) return;
const version = root.mapkit && root.mapkit.version ? root.mapkit.version : "unknown";
root.console.info([
"[stw] Colophon",
"* Made with Swift Built Maps and Share the World JS v" + VERSION,
"* Built on MapKit JS v" + version,
"* Icons:",
"  * Hugeicons dark-mode.svg, used for the light and dark map mode toggle",
"  * Hugeicons volume-mute-01.svg and volume-mute-02.svg",
"    * used for the standard and muted standard map mode toggle",
"  * MapLibre full screen control SVG",
"    * used for the full screen map mode toggle",
"  * The standard MapKit JS map type control",
"    * used for switching between standard, satellite, and hybrid map modes",
"  * Font Awesome Free crosshairs (CC BY 4.0), drawn at the center of the map on a debug host only",
"  * Hugeicons maps-search.svg, drawn in the search field",
"  * All icons are scaled appropriately for the map controls to match the size of Apple map type control",
"* Hugeicons (https://hugeicons.com) is an MIT licensed icon set, used here in the Regular weight.",
"* MapLibre (https://maplibre.org) is the open source map library",
"* Open Symbols (https://opensymbols.dev) converts the Hugeicons templates to the SVG paths drawn on the buttons."
].join("\n"));
}
async function show(container, geojsonURL, tokenURL) {
mapkit.init({
authorizationCallback: function (done) {
fetch(tokenURL).then(function (response) { return response.text(); }).then(function (token) { done(token.trim()); });
},
});
colophon();
const map = new mapkit.Map(container);
const geojson = await (await fetch(geojsonURL)).json();
let tileJSON = null;
const address = S.tileJSONAddress(geojson.stw, geojsonURL);
if (address) {
try { tileJSON = await (await fetch(address)).json(); } catch (error) { tileJSON = null; }
if (root.console && root.console.log) {
root.console.log("[stw] tilejson " + address + "\n" + (tileJSON ? JSON.stringify(tileJSON, null, 2) : "(could not be read)"));
}
}
render(map, container, geojson, tileJSON);
return map;
}
root.STWGeoJSON = { render: render, show: show };
})(typeof globalThis !== "undefined" ? globalThis : this);