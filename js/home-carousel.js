/* ============================================================
   home-carousel.js — 3D coverflow project carousel + live clock
   Controls: arrows, keyboard (when the stage is focused), swipe,
   and clicking a side card brings it to the front.
   ============================================================ */

const carousel = document.querySelector("[data-carousel]");

if (carousel) {
    const slides = Array.from(carousel.querySelectorAll(".st-cf-slide"));
    const stage = carousel.querySelector("[data-cf-stage]");
    const titleEl = carousel.querySelector("[data-cf-title]");
    const catEl = carousel.querySelector("[data-cf-cat]");
    const indexEl = carousel.querySelector("[data-cf-index]");
    const linkEl = carousel.querySelector("[data-cf-link]");
    let current = 0;

    const render = () => {
        const n = slides.length;

        slides.forEach((slide, i) => {
            let distance = i - current;
            if (distance > n / 2) distance -= n;
            if (distance < -n / 2) distance += n;

            const offset = Math.max(-3, Math.min(3, distance));
            slide.dataset.offset = String(offset);
            slide.classList.toggle("is-active", distance === 0);
            slide.setAttribute("aria-hidden", distance === 0 ? "false" : "true");
        });

        const active = slides[current];
        if (!active) return;

        if (titleEl) titleEl.textContent = active.dataset.title || "";
        if (catEl) catEl.textContent = active.dataset.category || "";
        if (indexEl) indexEl.textContent = String(current + 1).padStart(2, "0");

        if (linkEl) {
            linkEl.href = active.dataset.href || "#";
            linkEl.innerHTML =
                "Open " + (active.dataset.title || "the site") +
                ' <span aria-hidden="true">&#8599;</span>';
        }
    };

    const go = (next) => {
        const n = slides.length;
        current = ((next % n) + n) % n;
        render();
    };

    carousel.querySelector("[data-cf-prev]")?.addEventListener("click", () => go(current - 1));
    carousel.querySelector("[data-cf-next]")?.addEventListener("click", () => go(current + 1));

    slides.forEach((slide, i) => {
        slide.addEventListener("click", (event) => {
            if (slide.classList.contains("is-active")) return;
            event.preventDefault();
            go(i);
        });
    });

    if (stage) {
        stage.addEventListener("keydown", (event) => {
            if (event.key === "ArrowLeft") {
                event.preventDefault();
                go(current - 1);
            }
            if (event.key === "ArrowRight") {
                event.preventDefault();
                go(current + 1);
            }
        });

        let startX = null;
        let startY = null;

        stage.addEventListener("pointerdown", (event) => {
            startX = event.clientX;
            startY = event.clientY;
        });

        stage.addEventListener("pointerup", (event) => {
            if (startX === null) return;
            const dx = event.clientX - startX;
            const dy = event.clientY - startY;
            startX = null;
            if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
                go(current + (dx < 0 ? 1 : -1));
            }
        });

        stage.addEventListener("pointercancel", () => {
            startX = null;
        });
    }

    render();
}

/* ---------- Live local time in Assam ---------- */
const clockEl = document.querySelector("[data-clock]");

if (clockEl) {
    const tick = () => {
        try {
            clockEl.textContent = new Intl.DateTimeFormat("en-GB", {
                timeZone: "Asia/Kolkata",
                hour: "2-digit",
                minute: "2-digit",
                hour12: false
            }).format(new Date());
        } catch (error) {
            clockEl.textContent = "";
        }
    };

    tick();
    setInterval(tick, 20000);
}
