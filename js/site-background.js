/* ==========================================================================
   Site-wide background video
   Injects one fixed, muted, looping video behind every page: index.mp4 on the
   intro page and background.mp4 everywhere else. Retires the old animated
   backgrounds (3D canvas, particles, purple stage).
   ========================================================================== */

(function () {
    "use strict";

    if (document.querySelector(".site-bg-video")) return;

    var isIntro = document.body.classList.contains("site-bg-dark");
    document.documentElement.classList.add("site-bg-ready");
    if (isIntro) document.documentElement.classList.add("site-bg-dark");

    var video = document.createElement("video");
    video.className = "site-bg-video";
    video.autoplay = true;
    video.muted = true;
    video.loop = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    video.setAttribute("aria-hidden", "true");
    video.setAttribute("preload", "auto");
    var src = isIntro ? "index.mp4" : "background.mp4";
    video.src = new URL(src, document.baseURI).href;

    var veil = document.createElement("div");
    veil.className = "site-bg-veil";
    veil.setAttribute("aria-hidden", "true");

    // Insert as the first children of <body>; negative z-index sits behind
    // all page content while staying above the document background.
    document.body.insertBefore(veil, document.body.firstChild);
    document.body.insertBefore(video, veil);

    // Remove any legacy animated background layers that may still exist.
    [".purple-bg", "#particles-js", ".cinematic-overlay", "#bg-3d"].forEach(
        function (selector) {
            var node = document.querySelector(selector);
            if (node) node.remove();
        }
    );

    var play = function () {
        var attempt = video.play();
        if (attempt && typeof attempt.catch === "function") {
            attempt.catch(function () {
                // Autoplay can be blocked; the first frame still renders.
            });
        }
    };

    play();
    video.addEventListener("loadeddata", play);
    video.addEventListener("canplay", play);

    // Keep it running whenever the tab becomes visible again.
    document.addEventListener("visibilitychange", function () {
        if (!document.hidden) play();
    });
})();
