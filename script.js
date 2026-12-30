const copyBtn = document.getElementById("copyPhoneBtn");
const copyFeedback = document.getElementById("copyFeedback");
const yearEl = document.getElementById("year");

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

if (copyBtn && copyFeedback) {
  copyBtn.addEventListener("click", async () => {
    const phone = "867-332-0784";
    try {
      await navigator.clipboard.writeText(phone);
      copyFeedback.textContent = `Copied: ${phone}`;
    } catch {
      copyFeedback.textContent = `Call us at ${phone}`;
    }

    setTimeout(() => {
      copyFeedback.textContent = "";
    }, 3000);
  });
}

const heroPhoto = document.querySelector(".hero-photo");
const servicePhotos = Array.from(document.querySelectorAll(".service-photo"));
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if ((heroPhoto || servicePhotos.length > 0) && !prefersReducedMotion.matches) {
  let ticking = false;

  const updateParallax = () => {
    const viewportHeight = window.innerHeight || 1;

    if (heroPhoto) {
      const rect = heroPhoto.getBoundingClientRect();
      const offset = Math.max(-28, Math.min(28, -rect.top * 0.16));
      heroPhoto.style.setProperty("--hero-parallax", `${offset.toFixed(1)}px`);
    }

    for (const card of servicePhotos) {
      const rect = card.getBoundingClientRect();
      const centerDelta = (rect.top + rect.height / 2 - viewportHeight / 2) / viewportHeight;
      const offset = Math.max(-18, Math.min(18, -centerDelta * 26));
      card.style.setProperty("--card-parallax", `${offset.toFixed(1)}px`);
    }

    ticking = false;
  };

  const onScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(updateParallax);
      ticking = true;
    }
  };

  updateParallax();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
}
