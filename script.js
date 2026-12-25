const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
window.addEventListener("load", () =>
  setTimeout(() => $("#preloader").classList.add("done"), 450),
);
const menu = $("#menuToggle"),
  nav = $("#navLinks");
menu.addEventListener("click", () => {
  let open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
});
$$(".nav-link").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
  }),
);

// Light/dark on-off toggle; visitor preference is retained locally.
const theme = $("#themeToggle");
if (localStorage.getItem("amir-theme") === "dark")
  document.body.classList.add("dark-mode");
theme.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  localStorage.setItem(
    "amir-theme",
    document.body.classList.contains("dark-mode") ? "dark" : "light",
  );
});

// Self-writing hero line.
const phrases = window.DATA.phrases.split("\n").filter(Boolean);
if (!phrases.length) phrases.push("");
let pi = 0,
  ci = 0,
  del = false;
const typed = $("#typedText");
function type() {
  let word = phrases[pi];
  typed.textContent = word.slice(0, ci);
  if (!del && ci < word.length) {
    ci++;
    setTimeout(type, 75);
  } else if (!del) {
    del = true;
    setTimeout(type, 1450);
  } else if (ci > 0) {
    ci--;
    setTimeout(type, 32);
  } else {
    del = false;
    pi = (pi + 1) % phrases.length;
    setTimeout(type, 250);
  }
}
setTimeout(type, 800);
const name = window.DATA.typedName;
let ni = 0;
function writeName() {
  if (ni <= name.length) {
    $("#typingName").textContent = name.slice(0, ni++);
    setTimeout(writeName, 120);
  }
}
setTimeout(writeName, 650);

// Reveal on scroll.
const observer = new IntersectionObserver(
  (entries, obs) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        obs.unobserve(e.target);
      }
    }),
  { threshold: 0.12 },
);
$$(".reveal").forEach((el) => observer.observe(el));

// Header, active navigation and back-to-top.
const header = $("#header"),
  back = $("#backTop"),
  sections = $$("main section[id]");
function scrollUI() {
  header.classList.toggle("scrolled", scrollY > 15);
  back.classList.toggle("show", scrollY > 450);
  let current = "home";
  sections.forEach((s) => {
    if (scrollY >= s.offsetTop - 160) current = s.id;
  });
  $$(".nav-link").forEach((a) =>
    a.classList.toggle("active", a.getAttribute("href") === "#" + current),
  );
}
addEventListener("scroll", scrollUI, { passive: true });
scrollUI();
back.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

// Portfolio carousel: buttons, autoplay, pause on hover and touch swipe.
const track = $("#carouselTrack"),
  cards = $$(".work-card"),
  viewport = $(".carousel-window");
let index = 0,
  timer;
const perView = () => (innerWidth <= 720 ? 1 : 2),
  max = () => Math.max(0, cards.length - perView());
function slide(i) {
  if (!cards.length) return;
  index = Math.max(0, Math.min(i, max()));
  let width = cards[0].getBoundingClientRect().width + 24;
  track.style.transform = `translateX(${-index * width}px)`;
  $("#carouselProgress").style.width =
    `${Math.min(100, ((index + perView()) / cards.length) * 100)}%`;
  $("#carouselCount").textContent =
    `${String(index + 1).padStart(2, "0")} / ${String(cards.length).padStart(2, "0")}`;
}
function startAuto() {
  timer = setInterval(() => slide(index >= max() ? 0 : index + 1), 5200);
}
function restart() {
  clearInterval(timer);
  startAuto();
}
$("#prevWork").addEventListener("click", () => {
  slide(index <= 0 ? max() : index - 1);
  restart();
});
$("#nextWork").addEventListener("click", () => {
  slide(index >= max() ? 0 : index + 1);
  restart();
});
viewport.addEventListener("mouseenter", () => clearInterval(timer));
viewport.addEventListener("mouseleave", startAuto);
let touchX = 0;
viewport.addEventListener(
  "touchstart",
  (e) => (touchX = e.changedTouches[0].screenX),
  { passive: true },
);
viewport.addEventListener(
  "touchend",
  (e) => {
    let d = e.changedTouches[0].screenX - touchX;
    if (Math.abs(d) > 45)
      slide(
        d < 0
          ? index >= max()
            ? 0
            : index + 1
          : index <= 0
            ? max()
            : index - 1,
      );
    restart();
  },
  { passive: true },
);
addEventListener("resize", () => slide(Math.min(index, max())));
slide(0);
startAuto();

// Skills tabs.
$$(".skill-tab").forEach((tab) =>
  tab.addEventListener("click", () => {
    $$(".skill-tab").forEach((t) => t.classList.toggle("active", t === tab));
    $$(".skill-panel").forEach((p) =>
      p.classList.toggle("active", p.id === tab.dataset.panel),
    );
  }),
);

// WhatsApp: insert international number without +, spaces or dashes.
const WHATSAPP_NUMBER =
    (window.DATA.whatsapp || "").replace(/\D/g, "") || "YOUR_WHATSAPP_NUMBER",
  wa = $("#whatsappLink");
if (WHATSAPP_NUMBER !== "YOUR_WHATSAPP_NUMBER") {
  wa.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Amir, I'd like to discuss a project.")}`;
  wa.target = "_blank";
  wa.rel = "noopener noreferrer";
} else
  wa.addEventListener("click", (e) => {
    e.preventDefault();
    alert("WhatsApp is not set up yet. Please send an email instead.");
  });

// Contact form hands off to the visitor's email application. A backend/form service is needed for direct submissions.
$("#contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  let f = new FormData(e.currentTarget);
  if (!e.currentTarget.reportValidity()) return;
  let subject = encodeURIComponent(`Project enquiry — ${f.get("service")}`);
  let body = encodeURIComponent(
    `Hello Amir,\n\n${f.get("message")}\n\nName: ${f.get("name")}\nEmail: ${f.get("email")}\nService: ${f.get("service")}\nBudget: ${f.get("budget") || "Not specified"}`,
  );
  $("#formFeedback").textContent = "Opening your email application...";
  location.href = `mailto:${window.DATA.email}?subject=${subject}&body=${body}`;
});
$("#year").textContent = new Date().getFullYear();

const h = $(".hero h1");
h.firstChild.textContent = window.DATA.headline + " ";
const mail = $('a.contact-method[href^="mailto:"]');
mail.href = "mailto:" + window.DATA.email;
mail.querySelector("b").textContent = window.DATA.email;
document.addEventListener("play", () => clearInterval(timer), true);
