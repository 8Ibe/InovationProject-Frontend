// Koristi $, el, api, vreme i mojId iz post.js

// ---------- GOOGLE MAPE ----------
const MAPS_KEY = ""; // opciono: Maps Embed API kljuc
const MESTO = encodeURIComponent("Trg republike, Beograd");

$("mapa-link").href = `https://www.google.com/maps/search/?api=1&query=${MESTO}`;
// Sa kljucem: zvanicni Embed API. Bez kljuca: obican Google embed (nezvanican).
$("mapa").src = MAPS_KEY
    ? `https://www.google.com/maps/embed/v1/place?key=${MAPS_KEY}&q=${MESTO}`
    : `https://maps.google.com/maps?q=${MESTO}&z=15&output=embed`;
$("mapa").hidden = false;

// ---------- OBAVESTENJA ----------
const VIDJENO = `vidjeno-${mojId}`;
let obavestenja = [];
let poslednje = 0; // da browser ne javlja isto vise puta

const opisi = (n) =>
    `@${n.korisnickoime} ${n.tip === "lajk" ? "voli" : "komentariše"} tvoju objavu „${n.naziv}“`;

function noviji(od) {
    return obavestenja.filter((n) => Date.parse(n.datum) > od);
}

function crtajZnacku() {
    const broj = noviji(Number(localStorage.getItem(VIDJENO)) || 0).length;
    $("znacka").textContent = broj;
    $("znacka").hidden = !broj;
}

async function proveri() {
    try {
        obavestenja = await api(`/notifikacije/${mojId}`);
    } catch (err) {
        console.error(err);
        return;
    }
    const novo = noviji(poslednje);
    if (poslednje && novo.length && window.Notification?.permission === "granted") {
        new Notification("RoboRoots", { body: opisi(novo[0]) });
    }
    if (obavestenja.length) poslednje = Date.parse(obavestenja[0].datum);
    else poslednje ||= 1;
    crtajZnacku();
}

$("obavestenja").addEventListener("click", () => {
    const redovi = obavestenja.map((n) => el("p", "", `${opisi(n)} · ${vreme(n.datum)}`));
    $("lista-obavestenja").replaceChildren(...(redovi.length ? redovi : [el("p", "sivo", "Još nema obaveštenja.")]));
    $("dozvoli").hidden = !window.Notification || Notification.permission !== "default";
    $("obavestenja-dialog").showModal();
    if (obavestenja.length) localStorage.setItem(VIDJENO, Date.parse(obavestenja[0].datum));
    crtajZnacku();
});

$("zatvori-obavestenja").addEventListener("click", () => $("obavestenja-dialog").close());
$("dozvoli").addEventListener("click", async () => {
    await Notification.requestPermission();
    $("dozvoli").hidden = true;
});

$("obavestenja").hidden = !mojId;
if (mojId) {
    proveri();
    setInterval(proveri, 30000);
}