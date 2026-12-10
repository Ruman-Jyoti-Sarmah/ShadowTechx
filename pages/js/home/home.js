import "../shared/shared.js";
import "../../../js/navbar.js";
import "../../../js/site-pages.js";
import "../../../scroll-reveal.js";
import "../../../js/home-carousel.js";

const heroVideo = document.querySelector(".home-hero-video-media");

if (heroVideo) {
    const heroSection = document.querySelector("#hero");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const setHeroVideoState = (isVisible) => {
        if (!isVisible || reduceMotion.matches) {
            heroVideo.pause();
        } else {
            heroVideo.play().catch(() => {
                // Autoplay can be blocked; the first frame still shows.
            });
        }
    };

    if (heroSection && "IntersectionObserver" in window) {
        const heroObserver = new IntersectionObserver(
            (entries) => setHeroVideoState(entries[0].isIntersecting),
            { threshold: 0.05 }
        );
        heroObserver.observe(heroSection);
    } else {
        setHeroVideoState(true);
    }
}

const proofCounters = document.querySelectorAll(".home-proof-number [data-count]");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const counterDuration = 1800;

proofCounters.forEach((counter) => {
    const target = Number(counter.dataset.count);
    if (!Number.isFinite(target)) return;

    if (prefersReducedMotion) {
        counter.textContent = String(target);
        return;
    }

    counter.textContent = "0";
    const startTime = performance.now();

    const updateCounter = (currentTime) => {
        const progress = Math.min((currentTime - startTime) / counterDuration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        counter.textContent = String(Math.round(target * easedProgress));

        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        }
    };

    requestAnimationFrame(updateCounter);
});
