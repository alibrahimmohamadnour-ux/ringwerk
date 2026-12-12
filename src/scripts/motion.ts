// RINGWERK – leichte Bewegung. Läuft nur, wenn der Nutzer keine reduzierte Bewegung wünscht.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// 1) Abschnitte beim Scrollen einblenden.
//    Nur Elemente UNTERHALB des sichtbaren Bereichs werden versteckt – so blitzt nichts auf
//    und der erste Bildschirm erscheint sofort.
const revealTargets = [
  ".section-head",
  ".grid",
  ".week",
  ".plan",
  ".faq__list",
  ".gym",
  ".story",
  ".statement__text",
  ".signup",
  ".steps",
  ".notes",
  ".rules",
  ".groups",
  ".contact",
  ".section-link",
];

// 2) Ringseile zeichnen, sobald sie ins Bild kommen
const drawTargets = ".ropes";

if (!reduce && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
  );

  const fold = window.innerHeight;
  document.querySelectorAll<HTMLElement>(revealTargets.join(",")).forEach((el) => {
    if (el.getBoundingClientRect().top > fold) {
      el.classList.add("reveal");
      observer.observe(el);
    }
  });

  document.querySelectorAll<HTMLElement>(drawTargets).forEach((el) => {
    el.classList.add("is-drawable");
    observer.observe(el);
  });
}

// 3) Rundenglocke (reine Dekoration): zählt 3:00 → 0:00 und beginnt dann neu
const bell = document.querySelector<HTMLElement>("[data-bell-time]");
if (bell && !reduce) {
  const ROUND = 180;
  let left = ROUND;
  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  window.setInterval(() => {
    if (document.hidden) return;
    left = left <= 0 ? ROUND : left - 1;
    bell.textContent = fmt(left);
  }, 1000);
}
