const ITEMS = [{
        id: "01",
        ed: "SEATING · ED. 01",
        title: "Vela Lounge Chair",
        designer: "Søren Lindqvist, 2023",
        material: "Oiled oak, bouclé",
        size: "74 × 78 × 71 cm",
        note: "A low-slung solid oak frame softened by a tailored linen sling.",
        photo: "./images/image-1.png",
        colors: ["#D8D5C9", "#B8A58D", "#777A70"],
    },
    {
        id: "02",
        ed: "SEATING · ED. 02",
        title: "Kanso Armchair",
        designer: "Hana Takahashi, 2024",
        material: "Molded beech, felt",
        size: "68 × 72 × 74 cm",
        note: "A sculptural plywood shell shaped in one continuous, quiet curve.",
        photo: "./images/image-2.png",
        colors: ["#E4DED2", "#AFA89A", "#5C625B"],
    },
    {
        id: "03",
        ed: "LOUNGE · ED. 03",
        title: "Monolith Daybed",
        designer: "Atelier Nord, 2022",
        material: "Leather, turned ash",
        size: "192 × 82 × 41 cm",
        note: "Generous proportions meet a restrained, architectural silhouette.",
        photo: "./images/image-3.png",
        colors: ["#C8B9A6", "#82776B", "#3E4540"],
    },
    {
        id: "04",
        ed: "OBJECTS · ED. 04",
        title: "Plinth Side Table",
        designer: "Studio Brera, 2024",
        material: "Honed travertine",
        size: "Ø 44 × 48 cm",
        note: "A monolithic form with naturally varied mineral texture.",
        photo: "./images/image-4.png",
        colors: ["#E5D9C6", "#B8A58B", "#777064"],
    },
    {
        id: "05",
        ed: "SEATING · ED. 05",
        title: "Serein Dining Chair",
        designer: "Maison Élan, 2023",
        material: "Walnut, woven cane",
        size: "52 × 56 × 79 cm",
        note: "A refined balance of warm timber and delicate woven texture.",
        photo: "./images/image-5.png",
        colors: ["#B58F6B", "#D8CBB7", "#55564C"],
    },
    {
        id: "06",
        ed: "LIGHTING · ED. 06",
        title: "Aurelia Floor Lamp",
        designer: "Luca Moretti, 2024",
        material: "Brushed brass, opal glass",
        size: "Ø 32 × 148 cm",
        note: "A soft ambient glow held within a slender sculptural frame.",
        photo: "./images/image-6.png",
        colors: ["#C5A978", "#D7D0C2", "#5E5A50"],
    },
    {
        id: "07",
        ed: "LOUNGE · ED. 07",
        title: "Forma Accent Chair",
        designer: "Studio Audo, 2022",
        material: "Bouclé, smoked oak",
        size: "76 × 70 × 72 cm",
        note: "Soft volume and a grounded frame create an inviting retreat.",
        photo: "./images/image-7.png",
        colors: ["#D5CFC2", "#9D927F", "#494B45"],
    },
    {
        id: "08",
        ed: "OBJECTS · ED. 08",
        title: "Arc Console",
        designer: "Atelier Forme, 2024",
        material: "Dark oak, brushed steel",
        size: "140 × 38 × 76 cm",
        note: "A precise, understated line designed to anchor an entrance.",
        photo: "./images/image-8.png",
        colors: ["#4A4035", "#9B8C78", "#B9B5AA"],
    },
];

const deck = document.getElementById("deck");
const indicator = document.getElementById("indicator");
const counter = document.getElementById("counter");

const tabs = [...document.querySelectorAll(".tab")];

let order = ITEMS.map((_, i) => i);

let mode = "home";
let raf = null;
let last = 0;
let pointer = null;

function slotFor(slot) {
    const depth = [
        { x: 0, y: 0, r: -1.5, s: 1, o: 1, z: 80 },
        { x: -17, y: -7, r: -5.4, s: 0.975, o: 0.92, z: 70 },
        { x: 16, y: -14, r: 5.1, s: 0.95, o: 0.82, z: 60 },
        { x: -12, y: -21, r: -8.2, s: 0.925, o: 0.7, z: 50 },
        { x: 10, y: -27, r: 7.4, s: 0.9, o: 0.57, z: 40 },
        { x: -7, y: -33, r: -10, s: 0.875, o: 0.44, z: 30 },
        { x: 5, y: -39, r: 11, s: 0.85, o: 0.31, z: 20 },
        { x: 0, y: -45, r: -12, s: 0.825, o: 0.19, z: 10 },
    ];

    return depth[Math.min(slot, depth.length - 1)];
}

const cards = ITEMS.map((item, i) => {
            const el = document.createElement("article");

            el.className = "card";

            el.innerHTML = `

    <div class="card-topline"></div>

    <div class="row">

      <span class="meta">${item.ed}</span>

      <span class="meta">${item.id} / 08</span>

    </div>


    <div class="stage">

      <div class="media">

    <img
        src="${item.photo}"
        alt="${item.title}"
        draggable="false"
        loading="eager"
        onerror="console.error('Image failed to load:', this.src)"
    >
        </div>


      <div class="specs">

        <div class="spec-line">
          <span class="meta">Designer</span>
          <span>${item.designer}</span>
        </div>

        <div class="spec-line">
          <span class="meta">Material</span>
          <span>${item.material}</span>
        </div>

        <div class="spec-line">
          <span class="meta">Dimensions</span>
          <span>${item.size}</span>
        </div>

        <p class="note">
          ${item.note}
        </p>

      </div>

    </div>


    <div class="row">

      <h2 class="title">
        ${item.title}
      </h2>

      <div class="swatches">

        ${item.colors
          .map(
            (hex, si) => `

          <button
            class="swatch ${si === 0 ? "is-active" : ""}"
            data-sw="${si}"
            style="background:${hex}"
            aria-label="Finish ${si + 1}"
          ></button>

        `,
          )
          .join("")}

      </div>

    </div>

  `;

  deck.appendChild(el);

  const p = slotFor(i);

  return {
    i,
    el,

    sw: 0,

    x: p.x,
    y: p.y,
    r: p.r,
    s: p.s,
    o: p.o,

    vx: 0,
    vy: 0,
    vr: 0,

    tx: p.x,
    ty: p.y,
    tr: p.r,

    ts: p.s,
    to: p.o,

    drag: false,
    throwing: null,
    timer: null,
  };
});

function wake() {
  if (raf === null) {
    last = performance.now();

    raf = requestAnimationFrame(tick);
  }
}

function sync(progress = 0) {
  order.forEach((id, slot) => {
    const c = cards[id];

    c.el.classList.toggle("is-front", slot === 0);

    if (c.drag || c.throwing === "out" || c.throwing === "in") return;

    const a = slotFor(slot);

    const b = slot > 0 ? slotFor(slot - 1) : a;

    c.tx = a.x + (b.x - a.x) * progress;

    c.ty = a.y + (b.y - a.y) * progress;

    c.tr = a.r + (b.r - a.r) * progress;

    c.ts = a.s + (b.s - a.s) * progress;

    c.to = a.o + (b.o - a.o) * progress;

    c.el.style.zIndex = a.z;
  });

  counter.textContent = `${ITEMS[order[0]].id} / 08`;

  wake();
}

function tick(now) {
  const dt = Math.min((now - last) / 1000, 0.032);

  last = now;

  let active = false;

  for (const c of cards) {
    if (c.drag) {
      active = true;
    } else {
      c.vx += (240 * (c.tx - c.x) - 24 * c.vx) * dt;

      c.vy += (240 * (c.ty - c.y) - 24 * c.vy) * dt;

      c.vr += (260 * (c.tr - c.r) - 26 * c.vr) * dt;

      c.x += c.vx * dt;

      c.y += c.vy * dt;

      c.r += c.vr * dt;

      c.s += (c.ts - c.s) * Math.min(1, dt * 14);

      c.o += (c.to - c.o) * Math.min(1, dt * 14);

      if (
        Math.abs(c.tx - c.x) > 0.1 ||
        Math.abs(c.ty - c.y) > 0.1 ||
        Math.abs(c.vx) > 0.4 ||
        Math.abs(c.vy) > 0.4 ||
        Math.abs(c.tr - c.r) > 0.1 ||
        Math.abs(c.ts - c.s) > 0.002 ||
        Math.abs(c.to - c.o) > 0.002
      ) {
        active = true;
      } else if (c.throwing === "back") {
        c.throwing = null;

        c.el.style.zIndex = slotFor(order.indexOf(c.i)).z;
      }
    }

    c.el.style.transform = `translate3d(
        ${c.x.toFixed(1)}px,
        ${c.y.toFixed(1)}px,
        0
      )
      rotate(${c.r.toFixed(2)}deg)
      scale(${c.s.toFixed(3)})`;

    c.el.style.opacity = c.o.toFixed(3);
  }

  raf = active ? requestAnimationFrame(tick) : null;
}

function cycle(dir = 1, velocity = 700) {
  const id = dir > 0 ? order.shift() : order.pop();

  if (dir > 0) {
    order.push(id);
  } else {
    order.unshift(id);
  }

  const c = cards[id];

  clearTimeout(c.timer);

  c.drag = false;

  c.throwing = dir > 0 ? "out" : "in";

  c.el.style.zIndex = dir > 0 ? 100 : 5;

  if (dir > 0) {
    c.tx = (Math.sign(velocity) || 1) * 330;

    c.ty = -35;

    c.tr = (Math.sign(velocity) || 1) * 17;

    c.ts = 0.93;

    c.to = 0;
  } else {
    c.x = -260;

    c.y = -20;

    c.r = -14;

    c.o = 0.15;

    c.tx = slotFor(0).x;

    c.ty = slotFor(0).y;

    c.tr = slotFor(0).r;

    c.ts = slotFor(0).s;

    c.to = 1;
  }

  sync(0);

  c.timer = setTimeout(() => {
    c.throwing = null;

    c.el.style.zIndex = slotFor(order.indexOf(c.i)).z;

    sync(0);
  }, 155);
}

function setMode(next) {
  mode = next;

  document.body.dataset.mode = next;

  tabs.forEach((t) => {
    const selected = t.dataset.mode === next;

    t.setAttribute("aria-selected", String(selected));

    if (selected) {
      indicator.style.width = `${t.offsetWidth}px`;

      indicator.style.transform = `translateX(${t.offsetLeft - 4}px)`;
    }
  });

  cards.forEach((c) => {
    c.el.style.backgroundColor =
      next === "color" ? ITEMS[c.i].colors[c.sw] : "";
  });
}

cards.forEach((c) => {
  c.el.querySelectorAll(".swatch").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();

      c.sw = Number(button.dataset.sw);

      c.el
        .querySelectorAll(".swatch")
        .forEach((sw, index) =>
          sw.classList.toggle("is-active", index === c.sw),
        );

      if (mode === "color") {
        c.el.style.backgroundColor = ITEMS[c.i].colors[c.sw];
      }
    });
  });

  c.el.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button")) return;

    if (order[0] !== c.i) return;

    c.drag = true;

    c.throwing = null;

    clearTimeout(c.timer);

    pointer = {
      id: e.pointerId,

      card: c,

      sx: e.clientX,

      sy: e.clientY,

      ox: c.x,

      oy: c.y,
    };

    c.el.setPointerCapture(e.pointerId);

    c.el.classList.add("is-dragging");

    wake();
  });

  c.el.addEventListener("pointermove", (e) => {
    if (!pointer || pointer.card !== c || pointer.id !== e.pointerId || !c.drag)
      return;

    const dx = e.clientX - pointer.sx;

    const dy = e.clientY - pointer.sy;

    c.x = pointer.ox + dx;

    c.y = pointer.oy + dy;

    c.r = slotFor(0).r + dx * 0.045;

    sync(Math.min(1, Math.hypot(dx, dy) / 125));
  });

  const finish = (e) => {
    if (!pointer || pointer.card !== c || pointer.id !== e.pointerId || !c.drag)
      return;

    const dx = e.clientX - pointer.sx;

    const dy = e.clientY - pointer.sy;

    c.drag = false;

    c.el.classList.remove("is-dragging");

    pointer = null;

    if (Math.hypot(dx, dy) > 95) {
      cycle(1, dx || 1);
    } else {
      sync(0);
    }

    wake();
  };

  c.el.addEventListener("pointerup", finish);

  c.el.addEventListener("pointercancel", finish);
});

tabs.forEach((t) => {
  t.addEventListener("click", () => setMode(t.dataset.mode));
});

document.getElementById("prev").addEventListener("click", () => cycle(-1));

document.getElementById("next").addEventListener("click", () => cycle(1));

window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") {
    cycle(1);
  }

  if (e.key === "ArrowLeft") {
    cycle(-1);
  }
});

window.addEventListener("resize", () => {
  setMode(mode);
});

sync(0);

setMode("home");