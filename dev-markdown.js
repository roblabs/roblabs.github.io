// dev-markdown.js
// Shows the exact Markdown a page was built from, at the bottom of the page. `just dev` copies Content/ to
// Output/md/, so the file exists only in development; a deployed site has none and shows nothing. Above the first map, a list links to the
// source of every embedded map (the iframe of an `stw` fence).
// Runs only on debug hosts. ?md=0 hides it, ?md=1 (or no md parameter) shows it when the file exists.
(function () {
    "use strict";
    const params = new URLSearchParams(location.search);
    if (params.get("md") === "0") return;
    // Debug hosts only (`.local`, `localhost`, `127.*`): production never fetches /md/ or logs a 404.
    if (!/\.local$|^localhost$|^127\./.test(location.hostname)) return;
    const path = location.pathname.replace(/\/$/, "").replace(/\.html$/, "");
    // Links to the source of each embedded map (the iframe of an `stw` fence), so the rendered page and the web map can both be tested.
    // Debug hosts only (`.local`, `localhost`, `127.*`), so a deployed site never shows the list.
    const isDebugHost = /\.local$|^localhost$|^127\./.test(location.hostname);
    function addEmbedLinks() {
        if (!isDebugHost) return;
        const frames = Array.prototype.slice.call(document.querySelectorAll("iframe.stw-map, iframe[src*='/stw/']"));
        if (frames.length === 0 || document.querySelector(".dev-embeds")) return;
        const list = document.createElement("ol");
        list.className = "dev-embeds";
        list.style.cssText = "max-width:60em;margin:1em auto;padding:0 0 0 2em;font-size:0.8em;text-align:left;";
        frames.forEach(function (frame, index) {
            const src = frame.getAttribute("src");
            const item = document.createElement("li");
            const link = document.createElement("a");
            link.href = src;
            link.target = "_blank";
            link.textContent = (frame.title ? frame.title + ": " : "Map " + (index + 1) + ": ") + src;
            item.appendChild(link);
            list.appendChild(item);
        });
        const heading = document.createElement("p");
        heading.className = "dev-embeds";
        heading.style.cssText = "max-width:60em;margin:1em auto 0;font-size:0.8em;text-align:left;font-weight:bold;";
        heading.textContent = "Embedded maps (development only)";
        const first = frames[0];
        let container = first.parentElement;
        let insertBefore = first;
        if (container && container.classList && container.classList.contains("blt-review-grid")) {
            insertBefore = container;
            container = container.parentElement;
        }
        container.insertBefore(heading, insertBefore);
        container.insertBefore(list, insertBefore);
    }
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", addEmbedLinks, { once: true });
    } else {
        addEmbedLinks();
    }
    fetch("/md" + (path === "" ? "/index" : path) + ".md", { cache: "no-store" })
        .then(function (response) { return response.ok ? response.text() : null; })
        .then(function (markdown) {
            if (markdown === null) return;
            const pre = document.createElement("pre");
            pre.className = "dev-markdown";
            pre.style.cssText = "max-width:60em;margin:2em auto;padding:1em;overflow:auto;font-size:0.8em;white-space:pre-wrap;text-align:left;";
            pre.textContent = markdown;
            document.body.appendChild(pre);
        })
        .catch(function () {});
})();
