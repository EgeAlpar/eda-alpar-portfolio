(() => {
  "use strict";

  const root = document.documentElement;

  /* Reveal sections as they scroll into view. */
  if ("IntersectionObserver" in window) {
    root.classList.add("js");
    const io = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .forEach((e) => {
            e.target.classList.add("in");
            io.unobserve(e.target);
          });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    document.querySelectorAll(".work-head, .work-text, .g-item").forEach((el) => io.observe(el));
  }

  /* Lightbox: browses the images of the work that was clicked. */
  const box = document.querySelector(".lightbox");
  if (!box || typeof box.showModal !== "function") return;

  const view = box.querySelector("img");
  const cap = box.querySelector(".lb-cap");
  const prev = box.querySelector(".lb-prev");
  const next = box.querySelector(".lb-next");
  let state = { items: [], index: 0 };

  const render = () => {
    const img = state.items[state.index];
    /* Show the page-size image at once, then swap in the full-size one when it has loaded. */
    view.src = img.currentSrc || img.src;
    const full = img.dataset.full;
    if (full) {
      const hi = new Image();
      hi.onload = () => {
        if (state.items[state.index] === img) view.src = full;
      };
      hi.src = full;
    }
    view.alt = img.alt;
    cap.textContent = `${img.alt}  ·  ${state.index + 1} / ${state.items.length}`;
    const multi = state.items.length > 1;
    prev.hidden = !multi;
    next.hidden = !multi;
  };

  const step = (delta) => {
    const n = state.items.length;
    state = { ...state, index: (state.index + delta + n) % n };
    render();
  };

  document.querySelectorAll(".gallery").forEach((gallery) => {
    const items = Array.from(gallery.querySelectorAll(".zoom img"));
    gallery.querySelectorAll(".zoom").forEach((btn, index) => {
      btn.addEventListener("click", () => {
        state = { items, index };
        render();
        box.showModal();
      });
    });
  });

  prev.addEventListener("click", () => step(-1));
  next.addEventListener("click", () => step(1));
  box.querySelector(".lb-close").addEventListener("click", () => box.close());
  box.addEventListener("click", (e) => {
    if (e.target === box) box.close();
  });
  box.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
})();
