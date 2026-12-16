// gifts.js: the gift-opening pop-up.
// Needs fadeClose() and earnStamp() from script.js, and GIFTS from gifts-data.js.
(function () {
  const dialog = document.getElementById("gift-dialog");
  const openButton = document.getElementById("open-gifts");
  const stage = dialog.querySelector(".gift-stage");
  const row = dialog.querySelector(".gift-row");
  const caption = dialog.querySelector(".gift-caption");
  const hint = dialog.querySelector(".gift-hint");
  const title = dialog.querySelector(".gift-title");
  const message = dialog.querySelector(".gift-message");
  const takeBtn = dialog.querySelector(".gift-take");

  const STAMP = "gift";               // which stamp finishing earns
  const SPIN_DEG_PER_MS = 0.15;       // 0.15 = one full turn every 2.4 seconds
  const MAX_SCALE = 1.9;              // how big a box gets when focused

  const reduce = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let session = 0;                    // bumps when the dialog closes, which cancels any unfinished animation
  const step = async (ms, mine) => {
    await new Promise(r => setTimeout(r, reduce() ? 30 : ms));
    return mine === session;
  };

  // ----- box drawing -----
  function shade(hex, f) {            // f < 1 = darker, f > 1 = lighter
    const n = parseInt(hex.slice(1), 16);
    const m = c => Math.round(f < 1 ? c * f : c + (255 - c) * (f - 1));
    return "#" + [n >> 16, (n >> 8) & 255, n & 255].map(c => m(c).toString(16).padStart(2, "0")).join("");
  }

  function boxSVG(color, ribbon) {
    const left = shade(color, 0.78), top = shade(color, 1.25), inside = shade(color, 0.4);
    return '<svg class="gift-box" viewBox="0 0 100 100" aria-hidden="true">' +
      '<ellipse cx="50" cy="93" rx="38" ry="6" fill="rgba(0,0,0,0.18)"/>' +
      '<g stroke="#2a2622" stroke-width="1.6" stroke-linejoin="round">' +
        '<polygon points="18,42 50,58 50,92 18,76" fill="' + left + '"/>' +
        '<polygon points="82,42 50,58 50,92 82,76" fill="' + color + '"/>' +
        '<polygon points="50,26 82,42 50,58 18,42" fill="' + inside + '"/>' +
        '<polygon points="65.1,50.45 70.9,47.55 70.9,81.55 65.1,84.45" fill="' + ribbon + '" stroke="none"/>' +
        '<g class="lid">' +
          '<polygon points="14,32 50,50 50,62 14,44" fill="' + left + '"/>' +
          '<polygon points="86,32 50,50 50,62 86,44" fill="' + color + '"/>' +
          '<polygon points="50,14 86,32 50,50 14,32" fill="' + top + '"/>' +
          '<polygon points="29.1,24.4 34.9,21.6 70.9,39.6 65.1,42.4" fill="' + ribbon + '" stroke="none"/>' +
          '<polygon points="65.1,42.4 70.9,39.6 70.9,51.6 65.1,54.4" fill="' + ribbon + '" stroke="none"/>' +
          '<ellipse cx="41" cy="25" rx="9" ry="5" transform="rotate(-20 41 25)" fill="' + ribbon + '"/>' +
          '<ellipse cx="59" cy="25" rx="9" ry="5" transform="rotate(20 59 25)" fill="' + ribbon + '"/>' +
          '<circle cx="50" cy="28" r="3.6" fill="' + ribbon + '"/>' +
        '</g>' +
      '</g></svg>';
  }

  // ----- the spinning gift (turns smoothly, and finishes its turn before stopping) -----
  function makeSpinner(img) {
    let angle = 0, raf = 0, last = 0, settling = false;
    function stop() { cancelAnimationFrame(raf); raf = 0; angle = 0; settling = false; img.style.transform = ""; }
    function frame(now) {
      const dt = Math.min(now - last, 50); last = now;
      if (settling) {
        const target = Math.ceil(angle / 360 - 0.01) * 360;
        angle += (target - angle) * Math.min(1, dt / 120);
        if (target - angle < 0.5) { stop(); return; }
      } else {
        angle += dt * SPIN_DEG_PER_MS;
      }
      img.style.transform = "rotateY(" + angle + "deg)";
      raf = requestAnimationFrame(frame);
    }
    return {
      start() { stop(); if (reduce()) return; last = performance.now(); raf = requestAnimationFrame(frame); },
      settle() { if (raf) settling = true; },
      stop
    };
  }

  // ----- build the boxes from GIFTS -----
  const slots = [], spinners = [], opened = new Set();
  let current = -1, busy = false, stamped = false;

  row.style.setProperty("--per-row", Math.min(GIFTS.length, 5));
  GIFTS.forEach((g, i) => {
    const slot = document.createElement("div");
    slot.className = "gift-slot";
    slot.style.setProperty("--d", (i * 0.35) + "s");
    slot.innerHTML =
      '<button type="button" class="gift"><span class="gift-inner">' +
        '<span class="gift-shine"><span class="gift-rays"></span></span>' +
        boxSVG(g.color || "#a8483a", g.ribbon || "#f3ecd9") +
        '<span class="gift-sprite-wrap"><span class="gift-bob"><img class="gift-sprite" alt=""></span></span>' +
      '</span></button><span class="gift-label"></span>';
    const img = slot.querySelector(".gift-sprite");
    img.src = g.image;
    img.alt = g.name || "";
    if (g.pixel) img.style.imageRendering = "pixelated";
    slot.querySelector(".gift-label").textContent = g.label || "";
    slot.querySelector(".gift").setAttribute("aria-label", "Open gift" + (g.label ? ": " + g.label : ""));
    slot.querySelector(".gift").addEventListener("click", () => focusGift(i));
    row.append(slot);
    slots.push(slot);
    spinners.push(makeSpinner(img));
  });

  const updateHint = () => { hint.textContent = opened.size === GIFTS.length ? GIFT_DONE : GIFT_INTRO; };
  function checkDone() {
    if (!stamped && current === -1 && opened.size === GIFTS.length) { stamped = true; earnStamp(STAMP); }
  }
  updateHint();

  // ----- click a box: it moves to the middle, the others slide away, the lid comes off -----
  async function focusGift(i) {
    if (busy || current !== -1) return;
    busy = true; current = i;
    const mine = session;
    const slot = slots[i], btn = slot.querySelector(".gift"), g = GIFTS[i];
    title.textContent = g.name || "";
    message.textContent = g.message || "";

    const sr = stage.getBoundingClientRect(), br = btn.getBoundingClientRect(), B = br.width;
    const s = Math.max(0.9, Math.min(MAX_SCALE, 0.5 * sr.height / B, 0.9 * sr.width / (1.7 * B)));
    btn.style.setProperty("--tx", (sr.left + sr.width / 2) - (br.left + br.width / 2) + "px");
    btn.style.setProperty("--ty", (sr.top + sr.height / 2 + 0.395 * B * s) - (br.top + br.height / 2) + "px");
    btn.style.setProperty("--s", s);

    slots.forEach((other, j) => {
      if (j === i) return;
      const r = other.getBoundingClientRect();
      const toLeft = r.left + r.width / 2 < br.left + br.width / 2;
      other.style.setProperty("--ax", (toLeft ? -(r.right - sr.left + 40) : (sr.right - r.left + 40)) + "px");
      other.classList.add("is-away");
      other.inert = true;
    });
    slot.classList.add("is-focus");
    dialog.classList.add("has-focus");

    if (!(await step(750, mine))) return;                                   // wait for the move
    if (!opened.has(i)) {
      slot.classList.add("is-open");                                        // lid comes off
      if (!(await step(650, mine))) return;
    }
    opened.add(i);
    slot.classList.remove("is-collected");
    slot.classList.add("is-revealed");                                      // gift rises out, shine appears
    spinners[i].start();
    if (!(await step(600, mine))) return;
    caption.classList.add("show");
    takeBtn.focus();
    busy = false;
  }

  // ----- "Take it": the box goes back, the others slide back in -----
  async function finishGift() {
    if (busy || current === -1) return;
    busy = true;
    const mine = session, i = current, slot = slots[i];
    caption.classList.remove("show");
    spinners[i].settle();
    slot.classList.remove("is-revealed", "is-focus");
    slot.classList.add("is-collected");
    slots.forEach(s => { s.classList.remove("is-away"); s.inert = false; });
    dialog.classList.remove("has-focus");
    if (!(await step(800, mine))) return;
    current = -1; busy = false;
    updateHint();
    checkDone();
    slot.querySelector(".gift").focus();
  }

  // ----- closing the dialog puts everything back (instantly, since nobody is watching) -----
  function resetInstant() {
    session++;
    if (current !== -1) {
      spinners[current].stop();
      slots[current].classList.remove("is-revealed", "is-focus");
      if (opened.has(current)) slots[current].classList.add("is-collected");
    }
    slots.forEach(s => { s.classList.remove("is-away", "is-focus"); s.inert = false; });
    dialog.classList.remove("has-focus");
    caption.classList.remove("show");
    current = -1; busy = false;
    updateHint();
    checkDone();
  }

  takeBtn.addEventListener("click", finishGift);
  openButton.addEventListener("click", () => dialog.showModal());
  dialog.querySelector(".gift-close").addEventListener("click", () => fadeClose(dialog));
  dialog.addEventListener("cancel", e => { e.preventDefault(); fadeClose(dialog); });   // Esc key
  dialog.addEventListener("close", resetInstant);
})();