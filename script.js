const TOUR = {
  genres: ["Travel", "Adventure", "Food"],
  summary: "A one-day educational tour in Davao City, with visits to PLDT VITRO, Jairosoft and the Public Safety and Security Office PLUS a BUFFET 101.",
  director: "Al Rashid Sayre",
  year: 2026,
  length: "1 day",
  rating: "10/10",
  info: [
    ["Duration", "1 day"],
    ["Language", "English, Filipino, Bisaya"],
    ["Tour date", "November 24, 2026"]
  ],
  days: [
    { title: "Boarding the bus", time: "7:30 AM", text: "We assembled at the HCDC campus, met our tour guides and boarded our assigned coaster. At 8:00 a.m. we set off for the company visits.", photos: [
      { src: "images/ep1-boarding.webp", caption: "Boarding the bus", shape: "tall" },
      { src: "images/ep1-coaster.webp", caption: "Inside the coaster", shape: "tall" },
      { src: "images/ep1-itinerary.webp", caption: "Our itinerary for the day", shape: "tall" }
    ] },
    { title: "PLDT VITRO, Inc.", time: "9:00 AM", text: "Our first company visit. We sat in on a presentation at the PLDT Innolab, where one topic was how NFV enables flexible, scalable telecom infrastructure.", photos: [
      { src: "images/ep2-pldt-arrival.webp", caption: "Arriving at PLDT", shape: "tall" },
      { src: "images/ep2-pldt-talk.webp", caption: "Presentation at PLDT Innolab", shape: "tall" }
    ] },
    { title: "Lunch at Buffet 101", time: "11:30 AM", text: "Time for an eat-all-you-can lunch at Buffet 101 International Cuisine in SM Lanang, with a look around the Christmas-decorated mall afterwards.", photos: [
      { src: "images/ep3-buffet-entrance.webp", caption: "Arriving at Buffet 101", shape: "tall" },
      { src: "images/ep3-buffet-plate.webp", caption: "My plate", shape: "tall" },
      { src: "images/ep3-buffet-counter.webp", caption: "The Japanese food counter", shape: "tall" },
      { src: "images/ep3-mall-cover.webp", video: "images/ep3-mall.mp4", caption: "\u25B6 Video: inside SM Lanang", shape: "tall" }
    ] },
    { title: "Jairosoft, Inc.", time: "2:00 PM", text: "Our next company visit was Jairosoft, where we saw a networking practice lab and a computer room, and sat down for a presentation.", photos: [
      { src: "images/ep4-jairosoft-building.webp", caption: "The Jairosoft building", shape: "tall" },
      { src: "images/ep4-jairosoft-network-lab.webp", caption: "Networking practice lab", shape: "wide" },
      { src: "images/ep4-jairosoft-computer-lab.webp", caption: "Computer room", shape: "wide" },
      { src: "images/ep4-jairosoft-lobby.webp", caption: "Gathering in the lobby", shape: "wide" },
      { src: "images/ep4-jairosoft-talk.webp", caption: "Presentation at Jairosoft", shape: "tall" }
    ] },
    { title: "Public Safety and Security Office", time: "4:30 PM", text: "Our last visit of the day was the Public Safety and Security Office of Davao City, where we gathered in a conference room for a briefing that showed the City Government quality policy.", photos: [
      { src: "images/ep5-psso-building.webp", caption: "The PSSO building", shape: "tall" },
      { src: "images/ep5-psso-entrance.webp", caption: "Entering the office", shape: "tall" },
      { src: "images/ep5-psso-briefing.webp", caption: "In the conference room", shape: "tall" },
      { src: "images/ep5-psso-emblem.webp", caption: "The PSSO emblem and flags", shape: "tall" },
      { src: "images/ep5-psso-quality-policy.webp", caption: "The quality policy on screen", shape: "tall" },
      { src: "images/ep5-psso-outside.webp", caption: "View from outside the office", shape: "tall" },
      { src: "images/ep5-psso-video-cover.webp", video: "images/ep5-psso.mp4", caption: "\u25B6 Video: inside the conference room", shape: "tall" }
    ] }
  ],
  cast: { name: "Al Rashid Sayre", role: "Explorer, photographer, director", photo: "images/al-rashid.jpg" },
  links: [["Email", ""], ["Facebook", ""], ["Instagram", ""]]
};

const $ = s => document.querySelector(s);
const set = (s, html) => { const el = $(s); el.innerHTML = html || ""; el.hidden = !html; };
const photos = TOUR.days.flatMap(d => d.photos);

set("#genres", TOUR.genres.join("<i>&bull;</i>"));
set("#badge", TOUR.badge && "<b>&#9733;</b> " + TOUR.badge);
set("#meta", `${TOUR.year} <span class="tag">4K</span> ${TOUR.length} <span class="star">&#9733; ${TOUR.rating}</span>`);
set("#director", TOUR.director);
set("#desc", TOUR.summary);
set("#info", "<dl>" + TOUR.info.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("") + "</dl>");

const art = p => `<img src="${p.src}" alt="${p.caption}" loading="lazy" decoding="async">`;
const tile = (p, shape = "") =>
  `<button class="tile ${shape}" data-i="${photos.indexOf(p)}" data-cap="${p.caption}" aria-label="Open ${p.caption}">${art(p)}</button>`;

set("#days", TOUR.days.map((d, i) =>
  `<article class="day"><span class="n">${i + 1}</span><div><h3>${d.title}</h3><p>${d.text}</p><div>${d.photos.map(p => tile(p)).join("")}</div></div><span class="t">${d.time}</span></article>`).join(""));
set("#grid", photos.map(p => tile(p, p.shape)).join(""));

const { cast } = TOUR;
set("#castRow", `<div class="member"><div class="avatar"><img src="${cast.photo}" alt="${cast.name}"></div><b>${cast.name}</b><span>${cast.role}</span></div>`);
$(".avatar img").onerror = e => e.target.replaceWith(cast.name.split(" ").map(w => w[0]).slice(0, 2).join(""));
set("#foot", `<span>&copy; ${TOUR.year} ${TOUR.director}. Davao City, Philippines.</span><span>` +
  TOUR.links.filter(l => l[1]).map(l => `<a href="${l[1]}" rel="noopener">${l[0]}</a>`).join("") + "</span>");

const lb = $("#lb"), frame = $("#lbf");
let cur = 0, opener, startX = null;

const show = i => {
  if (lb.hidden) opener = document.activeElement;
  cur = (i + photos.length) % photos.length;
  const p = photos[cur];
  frame.innerHTML = (p.video
    ? `<video src="${p.video}" poster="${p.src}" controls autoplay playsinline></video>`
    : art(p)) + `<figcaption>${p.caption} (${cur + 1} of ${photos.length})</figcaption>`;
  lb.hidden = false;
  document.body.style.overflow = "hidden";
  if (!lb.contains(document.activeElement)) $("#lbx").focus();
};
const shut = () => {
  lb.hidden = true;
  frame.innerHTML = "";
  document.body.style.overflow = "";
  opener?.focus({ preventScroll: true });
};

$("#grid").onclick = $("#days").onclick = e => { const t = e.target.closest(".tile"); if (t) show(+t.dataset.i); };
$("#view").onclick = () => show(0);
$("#lbx").onclick = shut;
$("#lbp").onclick = () => show(cur - 1);
$("#lbn").onclick = () => show(cur + 1);
lb.onclick = e => { if (e.target === lb) shut(); };
frame.ontouchstart = e => { startX = e.target.tagName === "VIDEO" ? null : e.touches[0].clientX; };
frame.ontouchend = e => {
  if (startX === null) return;
  const moved = e.changedTouches[0].clientX - startX;
  if (Math.abs(moved) > 50) show(cur - Math.sign(moved));
};
addEventListener("keydown", e => {
  if (lb.hidden) return;
  if (e.key === "Escape") shut();
  if (e.key === "ArrowLeft") show(cur - 1);
  if (e.key === "ArrowRight") show(cur + 1);
});

$("#play").onclick = () => $("#itinerary").scrollIntoView();
$("#save").onclick = () => print();
$("#share").onclick = async () => {
  try {
    if (navigator.share) return await navigator.share({ title: document.title, url: location.href });
    await navigator.clipboard.writeText(location.href);
    $("#share").innerHTML = "&#10003;";
    $("#share").title = "Link copied";
  } catch (err) {
    if (err.name !== "AbortError") prompt("Copy this link:", location.href);
  }
};

const links = [...document.querySelectorAll(".pill a")];
["#home", "#itinerary", "#gallery", "#cast"].forEach(id => new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === id));
}), { rootMargin: "-45% 0px -50% 0px" }).observe($(id)));

(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cv = $("#ash"), x = cv.getContext("2d"); let w, h;
  const fit = () => { w = cv.width = innerWidth; h = cv.height = innerHeight; };
  fit(); addEventListener("resize", fit);
  const ps = Array.from({ length: 70 }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 2 + .8, v: Math.random() * .6 + .25, d: Math.random() * 2 - .6, e: Math.random() < .2 }));
  (function tick() {
    x.clearRect(0, 0, w, h);
    for (const p of ps) {
      p.y += p.v; p.x += p.d * .4 + Math.sin(p.y / 60) * .3;
      if (p.y > h) { p.y = -6; p.x = Math.random() * w; }
      x.fillStyle = p.e ? "rgba(255,140,60,.85)" : "rgba(210,255,200,.5)";
      x.fillRect(p.x, p.y, p.r, p.r);
    }
    requestAnimationFrame(tick);
  })();
})();