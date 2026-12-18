const P = [
  [
    "Colector",
    "Rolă cu benzi elastice care trage piesele de joc în robot.",
    50,
    87,
    "Intake",
    "A roller with elastic bands that pulls game pieces into the robot.",
  ],
  [
    "Transport pe curele",
    "Două curele care duc piesele spre spate.",
    64,
    62,
    "Belt transport",
    "Two belts that carry pieces to the back.",
  ],
  [
    "Ghidaj printat 3D",
    "Canalul mov care conduce piesele.",
    52,
    29,
    "3D-printed guide",
    "The purple channel that steers the pieces.",
  ],
  [
    "Roată de lansare",
    "Roata neagră montată pe axul din spate.",
    52,
    17,
    "Launch wheel",
    "The black wheel mounted on the rear shaft.",
  ],
  [
    "Control Hub",
    "Controlerul principal al robotului.",
    86,
    54,
    "Control Hub",
    "The robot's main controller.",
  ],
  [
    "Expansion Hub",
    "Porturi în plus pentru motoare și senzori.",
    13,
    54,
    "Expansion Hub",
    "Extra ports for motors and sensors.",
  ],
  [
    "Roți mecanum",
    "Permit deplasarea în orice direcție, inclusiv lateral.",
    22,
    42,
    "Mecanum wheels",
    "Let the robot move in any direction, including sideways.",
  ],
];
const photo = document.getElementById("photo"),
  list = document.getElementById("parts");
function pick(i) {
  [...photo.querySelectorAll(".dot")].forEach((d, j) => d.classList.toggle("on", i === j));
  list.querySelectorAll("button").forEach((b, j) => b.classList.toggle("on", i === j));
}
P.forEach(([n, t, x, y, en, et], i) => {
  const d = document.createElement("button");
  d.className = "dot";
  d.textContent = i + 1;
  d.style.left = x + "%";
  d.style.top = y + "%";
  d.setAttribute("aria-label", n);
  d.onclick = () => pick(i);
  photo.append(d);
  const li = document.createElement("li");
  li.innerHTML = `<button><b>${i + 1}</b><strong data-en="${en}">${n}</strong><span data-en="${et}">${t}</span></button>`;
  li.firstChild.onclick = () => pick(i);
  list.append(li);
});
pick(0);
const z = document.getElementById("zoom");
document.querySelectorAll(".gal button, .reg button, .orig button, .thumbs button, .cur button").forEach(
  (b) =>
    (b.onclick = () => {
      const s = b.firstElementChild;
      z.firstElementChild.src = s.src;
      z.firstElementChild.alt = s.alt;
      z.showModal();
    }),
);
z.onclick = () => z.close();
document.getElementById("copy").onclick = (e) => {
  const sel = () => getSelection().selectAllChildren(document.getElementById("mail"));
  navigator.clipboard
    ? navigator.clipboard
        .writeText("masterbots.team@gmail.com")
        .then(() => (e.target.textContent = en ? "Address copied" : "Adresă copiată"), sel)
    : sel();
};
let en = false;
const L = document.getElementById("lang");
function setLang(v) {
  en = v;
  document.querySelectorAll("[data-en]").forEach((e) => {
    e.dataset.ro ??= e.innerHTML;
    e.innerHTML = v ? e.dataset.en : e.dataset.ro;
  });
  document.querySelectorAll("[data-en-alt]").forEach((e) => {
    e.dataset.roAlt ??= e.alt;
    e.alt = v ? e.dataset.enAlt : e.dataset.roAlt;
  });
  document.documentElement.lang = v ? "en" : "ro";
  L.textContent = v ? "RO" : "EN";
  L.setAttribute("aria-label", v ? "Schimbă în română" : "Switch to English");
}
L.onclick = () => {
  setLang(!en);
  try {
    localStorage.setItem("lang", en ? "en" : "ro");
  } catch (e) {}
};
try {
  if (localStorage.getItem("lang") === "en") setLang(true);
} catch (e) {}
