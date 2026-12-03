// UI v2 behaviours — pure enhancement layer; reader logic in book.js is untouched.
// 1) Loader: add Bencho-style morphing dots above the progress bar.
// 2) Dock: magnifying dots — dots near the cursor swell, macOS-dock style.
(() => {
  const loaderIn = document.querySelector(".loader-in");
  if (loaderIn) {
    const dots = document.createElement("div");
    dots.className = "ui2-dots";
    dots.setAttribute("aria-hidden", "true");
    dots.innerHTML = "<i></i><i></i><i></i>";
    loaderIn.insertBefore(dots, loaderIn.querySelector(".bar"));
  }

  const wrap = document.getElementById("dots");
  if (wrap) {
    wrap.addEventListener("mousemove", (e) => {
      wrap.querySelectorAll(".dot").forEach((d) => {
        const r = d.getBoundingClientRect();
        const dist = Math.abs(e.clientX - (r.left + r.width / 2));
        const s = Math.max(1, 2 - dist / 46);
        d.style.transform = "scale(" + s.toFixed(2) + ")";
      });
    });
    wrap.addEventListener("mouseleave", () => {
      wrap.querySelectorAll(".dot").forEach((d) => { d.style.transform = ""; });
    });
  }
})();
