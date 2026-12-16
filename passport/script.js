const pages = Array.from(document.querySelectorAll(".page"));
const controls = document.getElementById("controls");
const indicator = document.getElementById("indicator");
const status = document.getElementById("status");
const backPage = document.getElementById("back-page");
const backCanvas = backPage.querySelector("canvas");
const backImg = backPage.querySelector("img");

// Little placeholder sprites for the left page (# = pixel). Swap in your own art with data-back-art.
const SPRITES = [
    [".##...##.", "####.####", "#########", "#########", ".#######.", "..#####..", "...###...", "....#...."],
    ["....#....", "....#....", "...###...", "#########", ".#######.", "..#####..", "..##.##..", ".##...##.", ".#.....#."],
    ["..#####..", ".#.....#.", "#..#.#..#", "#.......#", "#.#...#.#", "#..###..#", ".#.....#.", "..#####.."]
];

function drawSprite(canvas, rows) {
    const K = 2, w = rows[0].length, h = rows.length;      // each sprite pixel is K x K canvas pixels
    canvas.width = w * K + 1; canvas.height = h * K + 1;
    const ctx = canvas.getContext("2d");
    const style = getComputedStyle(document.documentElement);
    const dark = style.getPropertyValue("--emboss").trim();
    const light = style.getPropertyValue("--emboss-light").trim();
    rows.forEach((row, y) => [...row].forEach((c, x) => {
    if (c !== "#") return;
    ctx.fillStyle = light; ctx.fillRect(x * K + 1, y * K + 1, K, K);   // highlight, offset by one pixel
    ctx.fillStyle = dark;  ctx.fillRect(x * K, y * K, K, K);           // the pressed-in shape
    }));
}

function showBack(page, n) {
    const src = page.dataset.backArt;
    if (src) { backImg.src = src; backImg.hidden = false; backCanvas.hidden = true; }
    else { drawSprite(backCanvas, SPRITES[n % SPRITES.length]); backCanvas.hidden = false; backImg.hidden = true; }
}

const earned = new Set();   // names of stamps she has earned
let current = 0;

function show(index) {
    current = index;
    pages.forEach((page, i) => {
    page.classList.toggle("is-current", i === index);
    page.inert = i !== index;   // only the open page is clickable
    });
    document.body.classList.toggle("is-open", index > 0);
    backPage.style.setProperty("--stack", Math.min(index, 8));
    if (index > 0) showBack(pages[index - 1], index - 1);
    controls.hidden = index === 0;
    indicator.textContent = index + " / " + (pages.length - 1);
    status.textContent = "";
}

function isLocked(page) {
    const name = page.dataset.stamp;
    return Boolean(name) && !earned.has(name);
}

document.getElementById("start").addEventListener("click", () => show(1));
document.getElementById("prev").addEventListener("click", () => show(current - 1));
document.getElementById("next").addEventListener("click", () => {
    if (isLocked(pages[current])) {
    status.textContent = "Earn this stamp to turn the page.";
    return;
    }
    if (current < pages.length - 1) show(current + 1);
});

// Each stamp page's game should call earnStamp() when she finishes it.
function earnStamp(name) {
    earned.add(name);
    document.querySelector('[data-stamp="' + name + '"]').classList.add("stamped");
    status.textContent = "Stamp earned. You can turn the page.";
}

document.querySelectorAll(".complete").forEach((btn) => {
    btn.addEventListener("click", () => earnStamp(btn.closest(".page").dataset.stamp));
});


// Collage pop-up
const collageDialog = document.getElementById("collage-dialog");

function closeCollage() {
    if (collageDialog.classList.contains("closing")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { collageDialog.close(); return; }
    collageDialog.classList.add("closing");
    collageDialog.addEventListener("animationend", () => {
        collageDialog.classList.remove("closing");
        collageDialog.close();
    }, { once: true });
}

document.getElementById("open-collage").addEventListener("click", () => collageDialog.showModal());
document.getElementById("close-collage").addEventListener("click", closeCollage);
collageDialog.addEventListener("click", (e) => { if (e.target === collageDialog) closeCollage(); });
collageDialog.addEventListener("cancel", (e) => { e.preventDefault(); closeCollage(); });   // Esc key
collageDialog.addEventListener("close", () => earnStamp("collage"));

// ---------- Quiz engine ----------
function fadeClose(dialog) {
    if (dialog.classList.contains("closing")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { dialog.close(); return; }
    dialog.classList.add("closing");
    dialog.addEventListener("animationend", () => {
        dialog.classList.remove("closing");
        dialog.close();
    }, { once: true });
}

function createQuiz(dialog, openButton, questions, results, stampName) {
    if (!questions.length) return;
    const photo = dialog.querySelector(".quiz-photo img");
    const progress = dialog.querySelector(".quiz-progress");
    const clue = dialog.querySelector(".quiz-clue");
    const list = dialog.querySelector(".quiz-answers");
    const legend = list.querySelector("legend");
    const note = dialog.querySelector(".quiz-note");
    const confirmBtn = dialog.querySelector(".quiz-confirm");
    let index = 0, score = 0, confirmed = false, finished = false;

    function show() {
        const q = questions[index];
        confirmed = false;
        dialog.removeAttribute("data-result");
        dialog.classList.remove("is-done");
        photo.src = q.photo;
        photo.alt = q.alt || "";
        progress.textContent = "Question " + (index + 1) + " of " + questions.length;
        clue.textContent = q.clue || "";
        note.textContent = "";

        const answers = q.answers.map(a => ({ text: a.replace(/^\*/, ""), right: a.startsWith("*") }));
        if (answers.filter(a => a.right).length !== 1) console.warn("Each question needs exactly one answer starting with *:", q);

        const labels = answers.map((a, i) => {
        const label = document.createElement("label");
        label.className = "answer";
        label.innerHTML = '<input type="radio" name="' + dialog.id + '-answer"><span class="letter"><svg class="ring" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" pathLength="1"/></svg><span class="ch"></span></span><span class="text"></span>';
        label.querySelector("input").value = i;
        label.querySelector(".letter .ch").textContent = String.fromCharCode(97 + i);   // a, b, c...
        label.querySelector(".text").textContent = a.text;
        label.dataset.right = a.right;
        return label;
        });
        list.replaceChildren(legend, ...labels);
        confirmBtn.textContent = "Confirm";
        confirmBtn.disabled = true;
    }

    function finish() {
        finished = true;
        dialog.classList.add("is-done");
        dialog.removeAttribute("data-result");
        const share = score / questions.length;
        const result = results.find(r => share >= r.min) || results[results.length - 1];
        progress.textContent = "All done";
        clue.textContent = result.title;
        list.replaceChildren(legend);
        note.textContent = "You got " + score + " of " + questions.length + " right.";
        confirmBtn.textContent = "Play again";
        confirmBtn.disabled = false;
        earnStamp(stampName);
    }

    list.addEventListener("change", () => { if (!confirmed) confirmBtn.disabled = false; });

    confirmBtn.addEventListener("click", () => {
        if (finished) { index = 0; score = 0; finished = false; show(); return; }
        if (confirmed) {
        if (index < questions.length - 1) { index++; show(); } else { finish(); }
        return;
        }
        const chosen = list.querySelector("input:checked");
        if (!chosen) return;
        confirmed = true;
        const rows = Array.from(list.querySelectorAll(".answer"));
        const chosenRow = chosen.closest(".answer");
        const keyRow = rows.find(r => r.dataset.right === "true");
        const right = chosenRow === keyRow;
        if (right) score++;
        rows.forEach(r => { r.querySelector("input").disabled = true; });
        chosenRow.classList.add("is-chosen");
        dialog.dataset.result = right ? "right" : "wrong";
        if (keyRow) keyRow.classList.add("is-key");
        note.textContent = questions[index].note || "";
        confirmBtn.textContent = index === questions.length - 1 ? "See result" : "Next";
    });

    openButton.addEventListener("click", () => dialog.showModal());
    dialog.querySelector(".quiz-close").addEventListener("click", () => fadeClose(dialog));
    dialog.addEventListener("cancel", e => { e.preventDefault(); fadeClose(dialog); });   // Esc key
    show();
}

createQuiz(
    document.getElementById("quiz-dialog"),
    document.getElementById("open-quiz"),
    PHOTO_QUESTIONS, PHOTO_RESULTS, "photos"
);

createQuiz(
    document.getElementById("moment-dialog"),
    document.getElementById("open-moments"),
    MOMENT_QUESTIONS, MOMENT_RESULTS, "music"
);

show(0);