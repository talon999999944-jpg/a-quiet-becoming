// Contents overlay for NEAR, NOT BESIDE — added 2026-12-03.
// Reads window.PHOTOBOOK.chapters from book-data.js and navigates by
// clicking the reader's own spread dots (dot k = position k, where
// position 0 is the cover and spread i (1-based) sits at position i).
(() => {
  const BOOK = window.PHOTOBOOK;
  if (!BOOK || !Array.isArray(BOOK.chapters) || !BOOK.chapters.length) return;
  const dots = document.getElementById("dots");
  const stage = document.getElementById("stage");
  if (!dots || !stage) return;

  const NUM = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
  const chapters = BOOK.chapters.map((c, i) => ({
    ...c,
    num: NUM[i] || String(i + 1),
    pos: c.startSpread, // dot index: cover=0, spread 1=1, ...
    pages: "Pages " + (c.startSpread * 2 - 1) + "–" + (c.endSpread * 2),
    range: "s" + String(c.startSpread).padStart(2, "0") + "–s" + String(c.endSpread).padStart(2, "0"),
  }));

  // ---------- header button ----------
  const right = document.querySelector(".top .right");
  const btn = document.createElement("button");
  btn.id = "tocBtn";
  btn.className = "pill";
  btn.type = "button";
  btn.setAttribute("aria-haspopup", "menu");
  btn.setAttribute("aria-expanded", "false");
  btn.setAttribute("aria-controls", "tocPanel");
  btn.title = "Contents (T)";
  btn.innerHTML = '<span>Contents</span>';
  if (right) right.prepend(btn);

  // ---------- panel ----------
  const panel = document.createElement("div");
  panel.id = "tocPanel";
  panel.className = "toc-panel";
  panel.setAttribute("role", "menu");
  panel.setAttribute("aria-label", "Contents");
  panel.hidden = true;
  const head = document.createElement("div");
  head.className = "toc-head";
  head.innerHTML = '<span class="toc-book">' + BOOK.title + '</span><span class="toc-sub">Contents</span>';
  panel.appendChild(head);
  const items = chapters.map((c) => {
    const b = document.createElement("button");
    b.className = "toc-item";
    b.type = "button";
    b.setAttribute("role", "menuitem");
    b.innerHTML =
      '<span class="toc-num">' + c.num + '</span>' +
      '<span class="toc-txt"><b>' + c.en + '</b>' +
      '<span class="toc-spec">' + c.pages + " · " + c.range + '</span></span>';
    b.addEventListener("click", () => {
      const dot = dots.children[c.pos];
      if (dot) dot.click();
      close();
    });
    panel.appendChild(b);
    return b;
  });
  document.body.appendChild(panel);

  // ---------- chapter tag in the dock ----------
  const row = document.querySelector(".dock .row");
  const tag = document.createElement("span");
  tag.id = "chapterTag";
  tag.className = "chapter-tag";
  if (row) row.appendChild(tag);

  function chapterAt(k) {
    let cur = null;
    for (const c of chapters) if (k >= c.pos) cur = c;
    return k === 0 ? null : cur;
  }
  function sync() {
    const k = parseInt(stage.dataset.spread || "0", 10);
    const cur = chapterAt(k);
    tag.textContent = cur ? cur.num + " · " + cur.en : "";
    items.forEach((b, i) => b.setAttribute("aria-current", String(cur === chapters[i])));
  }
  new MutationObserver(sync).observe(stage, { attributes: true, attributeFilter: ["data-spread"] });
  sync();

  // ---------- open / close ----------
  function open() {
    panel.hidden = false;
    btn.setAttribute("aria-expanded", "true");
    sync();
  }
  function close() {
    panel.hidden = true;
    btn.setAttribute("aria-expanded", "false");
  }
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    panel.hidden ? open() : close();
  });
  document.addEventListener("click", (e) => {
    if (!panel.hidden && !panel.contains(e.target)) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
    if ((e.key === "t" || e.key === "T") && !e.metaKey && !e.ctrlKey && !e.altKey) {
      panel.hidden ? open() : close();
    }
  });
})();
