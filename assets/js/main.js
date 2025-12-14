// ===== Mobile menu =====
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");

if (burger && menu) {
  burger.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });

  // auto close when click link
  menu.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => menu.classList.remove("open"));
  });
}

// ===== Typing effect =====
const typingEl = document.getElementById("typing");
const phrases = [
  "Frontend/UI + Problem Solving + Algorithms",
  "Build software that is clean, scalable, and usable.",
  "Open to Software Developer Intern opportunities."
];

let p = 0, i = 0, deleting = false;

function tick() {
  if (!typingEl) return;

  const current = phrases[p];
  typingEl.textContent = current.slice(0, i);

  if (!deleting) {
    i++;
    if (i > current.length) {
      deleting = true;
      setTimeout(tick, 900);
      return;
    }
  } else {
    i--;
    if (i === 0) {
      deleting = false;
      p = (p + 1) % phrases.length;
    }
  }

  const speed = deleting ? 35 : 55;
  setTimeout(tick, speed);
}
tick();

// ===== Toast =====
const toast = document.getElementById("toast");
function showToast(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1600);
}

// ===== Copy email button =====
document.querySelectorAll("[data-copy]").forEach(btn => {
  btn.addEventListener("click", async () => {
    const text = btn.getAttribute("data-copy");
    try {
      await navigator.clipboard.writeText(text);
      showToast("Copied: " + text);
    } catch {
      showToast("Không copy được (trình duyệt chặn).");
    }
  });
});

// ===== Scroll down =====
const scrollDown = document.getElementById("scrollDown");
if (scrollDown) {
  scrollDown.addEventListener("click", () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  });
}

// ===== Fake send button =====
document.getElementById("toastBtn")?.addEventListener("click", () => {
  showToast("Sent! (demo)");
});

// ===== Year =====
document.getElementById("year").textContent = new Date().getFullYear();

;
