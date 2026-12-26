const TOUR = {
  genres: ["Travel", "Adventure", "Food"],
  badge: "Rated <b>10/10</b> by the director",
  summary: "A one-day educational tour in Davao City, with visits to PLDT VITRO, Jairosoft, Central 911 and the Public Safety and Security Office.",
  director: "Al Rashid Sayre",
  year: 2026,
  length: "1 day",
  rating: "9.8",
  info: [
    ["Duration", "1 day"],
    ["Language", "English, Filipino, Bisaya"],
    ["Tour date", "November 24, 2026"]
  ],
  days: [
    { title: "Boarding the bus", time: "7:30 AM", text: "We assembled at the HCDC campus, met our tour guides and boarded our assigned coaster. At 8:00 a.m. we set off for the company visits.", photos: [0, 1, 2] }
  ],
  photos: [
    { src: "images/ep1-boarding.webp", caption: "Boarding the bus", shape: "tall" },
    { src: "images/ep1-coaster.webp", caption: "Inside the coaster", shape: "tall" },
    { src: "images/ep1-itinerary.webp", caption: "Our itinerary for the day", shape: "tall" }
  ],
  cast: { name: "Al Rashid Sayre", role: "Explorer, photographer, director", photo: "images/al-rashid.jpg" },
  links: [["Email", ""], ["Facebook", ""], ["Instagram", ""]]
};

const $ = s => document.querySelector(s);
$("#genres").innerHTML = TOUR.genres.join("<i>&bull;</i>");
$("#badge").innerHTML = "<b>&#9733;</b> " + TOUR.badge;
$("#meta").innerHTML = `${TOUR.year} <span class="tag">4K</span> ${TOUR.length} <span class="star">&#9733; ${TOUR.rating}</span>`;
$("#director").textContent = TOUR.director;
$("#desc").textContent = TOUR.summary;
$("#info").innerHTML = "<dl>" + TOUR.info.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("") + "</dl>";

const hues = [160, 28, 190, 120, 12, 205];
const tileArt = (p, i) => p.src
  ? `<img src="${p.src}" alt="${p.caption}" loading="lazy" onerror="this.outerHTML='<div class=ph>Photo missing</div>'">`
  : `<div class="ph" style="background:linear-gradient(140deg,hsl(${hues[i % 6]} 55% 22%),#060b0c)">${p.caption.split(":")[0]}</div>`;
$("#grid").innerHTML = TOUR.photos.map((p, i) =>
  `<button class="tile ${p.shape}" data-i="${i}" data-cap="${p.caption}" aria-label="Open ${p.caption}">${tileArt(p, i)}</button>`).join("");

$("#days").innerHTML = TOUR.days.map((d, i) =>
  `<article class="day"><span class="n">${i + 1}</span><div><h3>${d.title}</h3><p>${d.text}</p><div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:14px">` +
  d.photos.map(n => `<button class="tile" data-i="${n}" data-cap="${TOUR.photos[n].caption}" aria-label="Open ${TOUR.photos[n].caption}" style="width:150px;height:110px">${tileArt(TOUR.photos[n], n)}</button>`).join("") +
  `</div></div><span class="t">${d.time}</span></article>`).join("");

const c = TOUR.cast, initials = c.name.split(" ").map(w => w[0]).slice(0, 2).join("");
$("#castRow").innerHTML = `<div class="member"><div class="avatar"><img src="${c.photo}" alt="${c.name}"></div><b>${c.name}</b><span>${c.role}</span></div>`;
const av = $(".avatar"); const img = av.querySelector("img");
img.onerror = () => { img.remove(); av.append(initials); };
$("#foot").innerHTML = `<span>&copy; ${TOUR.year} ${TOUR.director}. Davao City, Philippines.</span><span>` +
  TOUR.links.filter(l => l[1]).map(l => `<a href="${l[1]}" rel="noopener">${l[0]}</a>`).join("") + "</span>";

$("#play").onclick = () => $("#itinerary").scrollIntoView();
$("#save").onclick = () => print();
$("#share").onclick = async () => {
  try { await navigator.clipboard.writeText(location.href); $("#share").title = "Link copied!"; } catch { prompt("Copy this link:", location.href); }
};

let cur = 0;
const lb = $("#lb"), show = i => {
  cur = (i + TOUR.photos.length) % TOUR.photos.length;
  const p = TOUR.photos[cur];
  $("#lbf").innerHTML = tileArt(p, cur) + `<figcaption>${p.caption}</figcaption>`;
  lb.hidden = false;
};
$("#grid").onclick = $("#days").onclick = e => { const t = e.target.closest(".tile"); if (t) show(+t.dataset.i); };
$("#view").onclick = () => show(0);
$("#lbx").onclick = () => (lb.hidden = true);
$("#lbp").onclick = () => show(cur - 1);
$("#lbn").onclick = () => show(cur + 1);
lb.onclick = e => { if (e.target === lb) lb.hidden = true; };
addEventListener("keydown", e => {
  if (lb.hidden) return;
  if (e.key === "Escape") lb.hidden = true;
  if (e.key === "ArrowLeft") show(cur - 1);
  if (e.key === "ArrowRight") show(cur + 1);
});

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