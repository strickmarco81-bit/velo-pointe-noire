/* Vélo Pointe-Noire — logique de la place de marché locale */
const BIKES = [
  {
    id: "vtt-rockrider",
    titre: "VTT 26 pouces, 21 vitesses",
    cat: "vtt", catLabel: "VTT",
    prix: 95000, etat: "Bon état", quartier: "Loandjili",
    img: "assets/vtt.jpg",
    desc: "VTT tout-terrain avec fourche suspendue, 21 vitesses et pneus crantés récents. Entretenu, freins réglés, chaîne graissée. Idéal pour les pistes de sable et les trajets quotidiens.",
    specs: { "Taille": "26 pouces", "Cadre": "Aluminium", "Année": "2022", "Inclus": "Antivol"}
  },
  {
    id: "ville-retro",
    titre: "Vélo de ville rétro, panier avant",
    cat: "ville", catLabel: "Ville",
    prix: 120000, etat: "Très bon état", quartier: "Lumumba",
    img: "assets/ville.jpg",
    desc: "Vélo de ville à cadre ouvert, selle cuir et panier avant. Parfait pour le centre-ville et les trajets courts. Révision complète faite la semaine dernière.",
    specs: { "Taille": "Cadre 52", "Vitesses": "7", "Année": "2023", "Inclus": "Panier, béquille"}
  },
  {
    id: "route-legere",
    titre: "Vélo de route léger, guidon course",
    cat: "route", catLabel: "Route",
    prix: 80000, etat: "Bon état", quartier: "Tié-Tié",
    img: "assets/route.jpg",
    desc: "Vélo de route en aluminium, roues 700c, transmission propre. Quelques traces d'usage sur le cadre, rien de mécanique. Vendu avec deux chambres à air neuves.",
    specs: { "Taille": "Cadre 54", "Roues": "700c", "Année": "2020", "Inclus": "2 chambres à air"}
  },
  {
    id: "enfant-16",
    titre: "Vélo enfant 16 pouces",
    cat: "enfant", catLabel: "Enfant",
    prix: 35000, etat: "Bon état", quartier: "Mongo-Mpoukou",
    img: "assets/enfant.jpg",
    desc: "Vélo enfant bleu, roues de 16 pouces, pour 4 à 7 ans. Les petites roues ont été retirées, le vélo est stable et les freins fonctionnent bien. Pneus gonflés, prêt à rouler.",
    specs: { "Taille": "16 pouces", "Âge": "4 – 7 ans", "État": "Bon", "Inclus": "Sonnette"}
  },
  {
    id: "bmx-freestyle",
    titre: "BMX freestyle, pegs avant et arrière",
    cat: "bmx", catLabel: "BMX",
    prix: 60000, etat: "Bon état", quartier: "Mvoumvou",
    img: "assets/bmx.jpg",
    desc: "BMX freestyle cadre acier, guidon quatre pièces, pegs avant et arrière. Rayures d'usage sur le cadre, roulements et chaîne en bon état. Pour riders de 1,60 m et plus.",
    specs: { "Roues": "20 pouces", "Cadre": "Acier", "Année": "2021", "Inclus": "Pegs"}
  },
  {
    id: "electrique-pliant",
    titre: "Vélo électrique pliant, batterie 36 V",
    cat: "electrique", catLabel: "Électrique",
    prix: 320000, etat: "Comme neuf", quartier: "Ngoyo",
    img: "assets/electrique.jpg",
    desc: "Vélo électrique pliant avec batterie 36 V et chargeur d'origine. Environ 40 km d'autonomie en usage urbain. Acheté il y a huit mois, très peu servi, facture disponible.",
    specs: { "Roues": "20 pouces", "Batterie": "36 V", "Autonomie": "≈ 40 km", "Inclus": "Chargeur, facture"}
  }
];

const fcfa = n => new Intl.NumberFormat("fr-FR").format(n) + " FCFA";
const waLink = txt => "https://wa.me/?text=" + encodeURIComponent(txt);

/* ---------- grille ---------- */
const grid = document.getElementById("bikeGrid");
function renderBikes(filter = "tous") {
  grid.innerHTML = "";
  BIKES.filter(b => filter === "tous" || b.cat === filter).forEach(b => {
    const el = document.createElement("article");
    el.className = "card";
    el.innerHTML = `
      <div class="ph">
        <img src="${b.img}" alt="${b.titre}" loading="lazy">
        <span class="badge">${b.catLabel}</span>
      </div>
      <div class="body">
        <h3>${b.titre}</h3>
        <p class="meta">${b.etat} · ${b.quartier}</p>
        <p class="price">${fcfa(b.prix)} <small>négociable</small></p>
        <button class="btn ghost" type="button">Voir le vélo</button>
      </div>`;
    el.querySelector("button").addEventListener("click", () => openBike(b));
    grid.appendChild(el);
  });
}
renderBikes();

document.getElementById("filters").addEventListener("click", e => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
  renderBikes(btn.dataset.f);
});

/* ---------- fiche vélo ---------- */
const modal = document.getElementById("modal");
let lastMessage = "";
function openBike(b) {
  document.getElementById("mImg").src = b.img;
  document.getElementById("mImg").alt = b.titre;
  document.getElementById("mCat").textContent = b.catLabel + " · " + b.quartier;
  document.getElementById("mTitle").textContent = b.titre;
  document.getElementById("mPrice").textContent = fcfa(b.prix);
  document.getElementById("mDesc").textContent = b.desc;
  const specs = document.getElementById("mSpecs");
  specs.innerHTML = Object.entries(b.specs)
    .map(([k, v]) => `<li><span>${k}</span>${v}</li>`).join("");
  lastMessage = `Bonjour, je vous écris au sujet du « ${b.titre} » à ${fcfa(b.prix)}, vu sur Vélo Pointe-Noire. Est-il toujours disponible ?`;
  document.getElementById("mWa").href = waLink(lastMessage);
  modal.hidden = false;
  modal.style.display = "flex";
  document.body.style.overflow = "hidden";
}
function closeModal() {
  modal.hidden = true;
  modal.style.display = "none";
  document.body.style.overflow = "";
}
document.getElementById("closeModal").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeModal(); });
document.getElementById("mCopy").addEventListener("click", async e => {
  try {
    await navigator.clipboard.writeText(lastMessage);
    e.target.textContent = "Message copié";
    setTimeout(() => (e.target.textContent = "Copier le message"), 1800);
  } catch {
    window.prompt("Copiez ce message :", lastMessage);
  }
});

/* ---------- calculateur de prix ---------- */
const typeEl = document.getElementById("calcType");
const newEl = document.getElementById("calcNew");
const ageEl = document.getElementById("calcAge");
const stateEl = document.getElementById("calcState");
const resEl = document.getElementById("calcResult");

function estimate() {
  const base = Number(newEl.value) || 0;
  const type = Number(typeEl.value);
  const ref = base * type;
  let value = ref * (1 - Math.min(0.35, 0.18 * Number(ageEl.value)));
  value *= Number(stateEl.value);
  const floor = Math.max(10000, Math.round(value * 0.88 / 5000) * 5000);
  const ceil = Math.round(value * 1.12 / 5000) * 5000;
  resEl.textContent = base > 0
    ? `${new Intl.NumberFormat("fr-FR").format(floor)} – ${new Intl.NumberFormat("fr-FR").format(ceil)} FCFA`
    : "—";
}
[typeEl, newEl, ageEl, stateEl].forEach(el => el.addEventListener("input", estimate));
estimate();

/* ---------- dépôt d'annonce ---------- */
const KEY = "velo-pn-annonces";
const form = document.getElementById("adForm");
const myAds = document.getElementById("myAds");

function loadAds() {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
}
function saveAds(list) {
  try { localStorage.setItem(KEY, JSON.stringify(list)); } catch {}
}
function renderAds() {
  const list = loadAds();
  myAds.innerHTML = list.length
    ? `<p class="eyebrow dark">Tes annonces sur cet appareil</p>` + list.map((a, i) => `
      <div class="myad">
        <div><b>${a.titre}</b><span class="tiny">${fcfa(a.prix)} · ${a.etat} · ${a.quartier}</span></div>
        <div class="cta-row" style="margin:0">
          <a class="btn ghost small" href="${waLink(a.message)}" target="_blank" rel="noopener">WhatsApp</a>
          <button class="btn ghost small" data-del="${i}" type="button">Retirer</button>
        </div>
      </div>`).join("")
    : "";
  myAds.querySelectorAll("[data-del]").forEach(btn => {
    btn.addEventListener("click", () => {
      const list = loadAds();
      list.splice(Number(btn.dataset.del), 1);
      saveAds(list);
      renderAds();
    });
  });
}
renderAds();

form.addEventListener("submit", e => {
  e.preventDefault();
  const d = new FormData(form);
  const titre = (d.get("titre") || "").trim();
  const prix = Number(d.get("prix"));
  if (titre.length < 4 || !prix || prix < 5000) {
    form.reportValidity();
    return;
  }
  const ad = {
    titre,
    prix,
    cat: d.get("cat"),
    etat: d.get("etat"),
    quartier: d.get("quartier"),
    tel: (d.get("tel") || "").trim(),
    desc: (d.get("desc") || "").trim(),
    date: new Date().toISOString()
  };
  ad.message =
    `ANNONCE VÉLO — POINTE-NOIRE\n` +
    `${ad.titre}\n` +
    `Prix : ${fcfa(ad.prix)}\n` +
    `État : ${ad.etat}\n` +
    `Quartier : ${ad.quartier}\n` +
    (ad.desc ? `\n${ad.desc}\n` : "") +
    (ad.tel ? `\nContact : ${ad.tel}` : "") +
    `\n\nPublié via Vélo Pointe-Noire.`;
  const list = loadAds();
  list.unshift(ad);
  saveAds(list);
  renderAds();
  form.reset();
  window.open(waLink(ad.message), "_blank", "noopener");
});

/* ---------- installation PWA ---------- */
let deferred = null;
const installBtn = document.getElementById("installBtn");
window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault();
  deferred = e;
  installBtn.hidden = false;
});
installBtn.addEventListener("click", async () => {
  if (!deferred) return;
  deferred.prompt();
  await deferred.userChoice;
  deferred = null;
  installBtn.hidden = true;
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}
