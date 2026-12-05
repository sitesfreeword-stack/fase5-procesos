const VIDEO_ID = "QRf4jf-GXP4";

const menu = document.getElementById("siteNav");
const menuToggle = document.getElementById("menuToggle");
menuToggle?.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "Cerrar" : "Índice";
});
menu?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  menu.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
  if (menuToggle) menuToggle.textContent = "Índice";
}));

const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".index-nav a")];
const progressBar = document.getElementById("progressBar");
const path = document.getElementById("threadPath");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
let pathLength = 0;
if (path) {
  pathLength = path.getTotalLength();
  path.style.strokeDasharray = `${pathLength}`;
  path.style.strokeDashoffset = reducedMotion ? "0" : `${pathLength}`;
}
let queued = false;
function updateReadingPosition() {
  queued = false;
  const max = document.documentElement.scrollHeight - innerHeight;
  const amount = max > 0 ? scrollY / max : 0;
  if (progressBar) {
    progressBar.style.width = `${Math.min(100, amount * 100)}%`;
    progressBar.style.background = amount < .34 ? "var(--blue)" : amount < .68 ? "var(--terracotta)" : "var(--green)";
  }
  if (path && !reducedMotion) path.style.strokeDashoffset = `${pathLength * (1 - amount)}`;
}
addEventListener("scroll", () => {
  if (!queued) { queued = true; requestAnimationFrame(updateReadingPosition); }
}, { passive: true });
addEventListener("resize", updateReadingPosition);
updateReadingPosition();

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(link => link.classList.toggle("active", link.hash === `#${entry.target.id}`));
  });
}, { rootMargin: "-25% 0px -65% 0px" });
sections.forEach(section => observer.observe(section));

const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add("visible"); revealObserver.unobserve(entry.target); }
}), { threshold: .08 });
if (!reducedMotion) document.querySelectorAll(".section-head,.process,.timeline article,.pasted,.records article").forEach(el => {
  el.classList.add("reveal"); revealObserver.observe(el);
});

const slider = document.getElementById("activation");
const activationLabel = document.getElementById("activationLabel");
const activationText = document.getElementById("activationText");
const curveDot = document.getElementById("curveDot");
function updateCurve() {
  const value = Number(slider.value);
  if (activationLabel) activationLabel.value = `${value}%`;
  if (activationText) activationText.textContent = value < 34
    ? "Apatía: no hay impulso."
    : value > 67 ? "Desborde: la atención se estrecha y el pensamiento se bloquea."
      : "Zona óptima: atento y con energía.";
  if (curveDot) {
    const x = 28 + (value / 100) * 254;
    const y = 32 + Math.pow((value - 50) / 50, 2) * 98;
    curveDot.setAttribute("cx", x); curveDot.setAttribute("cy", y);
  }
}
slider?.addEventListener("input", updateCurve);
updateCurve();

const videoMount = document.getElementById("videoMount");
if (VIDEO_ID && videoMount) {
  if (location.protocol === "file:" || location.origin === "null") {
    const note = document.createElement("p");
    note.className = "placeholder";
    note.textContent = "Para reproducir el video incrustado, abre el sitio desde GitHub Pages. También puedes verlo directamente en YouTube.";
    videoMount.replaceChildren(note);
  } else {
    const embedUrl = new URL(`https://www.youtube-nocookie.com/embed/${encodeURIComponent(VIDEO_ID)}`);
    embedUrl.searchParams.set("origin", location.origin);
    const frame = document.createElement("iframe");
    frame.src = embedUrl.href;
    frame.title = "Video: Foco, Pulso y Mente";
    frame.loading = "eager";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    frame.allowFullscreen = true;
    videoMount.replaceChildren(frame);
  }
}

const reflectionImages = [...document.querySelectorAll(".reflection-photo img")];
const reflectionPlaceholder = document.getElementById("reflectionPlaceholder");
const dialog = document.getElementById("lightbox");
reflectionImages.forEach(reflectionImage => {
  reflectionImage.addEventListener("error", () => {
    reflectionImage.closest("figure").hidden = true;
    if (reflectionImages.every(image => image.closest("figure").hidden)) reflectionPlaceholder.hidden = false;
  });
  reflectionImage.addEventListener("click", () => {
    if (reflectionImage.naturalWidth) {
      const enlarged = dialog.querySelector("img");
      enlarged.src = reflectionImage.src;
      enlarged.alt = reflectionImage.alt;
      dialog.showModal();
    }
  });
});
dialog?.querySelector(".dialog-close")?.addEventListener("click", () => dialog.close());
dialog?.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
