(function () {
"use strict";
const CLASS = "stw-fullscreen-frame";
const style = document.createElement("style");
style.textContent = "iframe." + CLASS + " { position: fixed !important; inset: 0 !important; width: 100vw !important; height: 100vh !important; " +
"max-width: none !important; margin: 0 !important; z-index: 2147483647 !important; background: #fff; }";
document.head.appendChild(style);
function frameOf(source) {
return Array.prototype.find.call(document.querySelectorAll("iframe"), function (frame) { return frame.contentWindow === source; });
}
function logFrames() {
Array.prototype.forEach.call(document.querySelectorAll("iframe.stw-map"), function (frame) {
console.log("[stw] " + new URL(frame.getAttribute("src"), document.baseURI).href);
});
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", logFrames);
else logFrames();
const ICON_IN = "M5 5l7.5 7.5M12.5 7v5.5H7M24 5l-7.5 7.5M16.5 7v5.5H22M5 24l7.5-7.5M12.5 22v-5.5H7M24 24l-7.5-7.5M16.5 22v-5.5H22";
const buttonStyle = document.createElement("style");
buttonStyle.textContent = ".stw-frame-wrapper { position: relative; } " +
".stw-frame-button { position: absolute; top: 9px; left: 9px; z-index: 2; width: 36px; height: 36px; padding: 0; border: 0; border-radius: 50%; " +
"display: flex; align-items: center; justify-content: center; cursor: pointer; color: #6e7479; background: rgba(255,255,255,0.72); " +
"box-shadow: 0 0 0 0.5px rgba(0,0,0,0.14); -webkit-backdrop-filter: blur(20px); backdrop-filter: blur(20px); } " +
".stw-frame-button--right { left: auto; right: 9px; } .stw-frame-button:hover { background: rgba(255,255,255,0.9); } " +
".stw-frame-button svg { width: 54%; height: 54%; } @media (pointer: coarse) { .stw-frame-button { width: 44px; height: 44px; } }";
document.head.appendChild(buttonStyle);
function addFrameButton(frame) {
const wrapper = document.createElement("div");
wrapper.className = "stw-frame-wrapper";
frame.parentNode.insertBefore(wrapper, frame);
wrapper.appendChild(frame);
const button = document.createElement("button");
button.type = "button";
button.className = "stw-frame-button" + (frame.dataset.fullscreen === "top-right" ? " stw-frame-button--right" : "");
button.setAttribute("aria-label", "Full screen");
button.title = "Full screen";
button.innerHTML = '<svg viewBox="0 0 29 29" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + ICON_IN + '"/></svg>';
button.addEventListener("click", function () {
if (document.fullscreenElement === frame) document.exitFullscreen();
else if (frame.requestFullscreen) frame.requestFullscreen();
else frame.classList.toggle(CLASS);
});
wrapper.appendChild(button);
}
function addFrameButtons() {
Array.prototype.forEach.call(document.querySelectorAll("iframe[data-fullscreen]"), addFrameButton);
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", addFrameButtons);
else addFrameButtons();
window.addEventListener("message", function (event) {
if (!event.data || event.data.type !== "stw-fullscreen") return;
const frame = frameOf(event.source);
if (frame) frame.classList.toggle(CLASS, !!event.data.on);
});
document.addEventListener("keydown", function (event) {
if (event.key !== "Escape") return;
Array.prototype.forEach.call(document.querySelectorAll("iframe." + CLASS), function (frame) {
frame.classList.remove(CLASS);
frame.contentWindow.postMessage({ type: "stw-fullscreen-exit" }, "*");
});
});
})();