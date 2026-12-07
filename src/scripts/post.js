const API = "https://maratalk-backend.onrender.com";
const PO_STRANI = 20;
const START = new Date("2027-04-17T09:00:00+02:00");

const $ = (id) => document.getElementById(id);
const feed = $("feed");
const forma = $("forma");
const dialog = $("post-dialog");

const mojId = Number(localStorage.getItem("idkorisnika")) || 0;
const samoMoje = new URLSearchParams(location.search).has("moje");
let offset = 0;

// Poruka koja sama nestane (umesto alert prozora)
let tajmer;
function javi(tekst) {
    const t = $("toast");
    t.textContent = tekst;
    if (t.matches(":popover-open")) t.hidePopover();
    t.showPopover(); // prikazuje se i preko otvorenog dijaloga
    clearTimeout(tajmer);
    tajmer = setTimeout(() => t.hidePopover(), 3000);
}

function el(tag, klasa, tekst) {
    const e = document.createElement(tag);
    if (klasa) e.className = klasa;
    if (tekst !== undefined) e.textContent = tekst;
    return e;
}

async function api(putanja, opcije = {}) {
    const res = await fetch(API + putanja, opcije);
    if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(typeof err.detail === "string" ? err.detail : "Došlo je do greške.");
    }
    return res.status === 204 ? null : res.json();
}

const posalji = (putanja, telo) => api(putanja, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(telo),
});

function prijavljen() {
    if (mojId) return true;
    javi("Prvo se prijavi.");
    return false;
}

// Profilna slika, ili inicijali ako je nema
function napraviAvatar(k) {
    if (k.avatar) {
        const img = el("img", "avatar");
        img.src = k.avatar;
        img.alt = `${k.ime} ${k.prezime}`;
        return img;
    }
    return el("div", "avatar", (k.ime.charAt(0) + k.prezime.charAt(0)).toUpperCase());
}

function vreme(datum) {
    const s = Math.max(0, (Date.now() - new Date(datum)) / 1000);
    if (s < 60) return "sada";
    if (s < 3600) return `${Math.floor(s / 60)} min`;
    if (s < 86400) return `${Math.floor(s / 3600)} h`;
    return new Date(datum).toLocaleDateString("sr-Latn-RS");
}

async function otvoriKomentare(o, kutija, dugme) {
    const lista = await api(`/posts/${o.idobjave}/komentari`);
    const redovi = lista.map((k) => {
        const red = el("div", "komentar");
        red.append(el("b", "", `@${k.korisnickoime} `), el("span", "", k.tekst));
        return red;
    });

    const f = el("form");
    const unos = el("input");
    unos.placeholder = "Napiši komentar";
    unos.maxLength = 300;
    unos.required = true;
    const salji = el("button", "primarno", "Pošalji");
    f.append(unos, salji);
    f.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!prijavljen() || !unos.value.trim()) return;
        salji.disabled = true;
        try {
            await posalji(`/posts/${o.idobjave}/komentari`, { idkorisnika: mojId, tekst: unos.value.trim() });
            o.broj_komentara++;
            dugme.textContent = `💬 ${o.broj_komentara}`;
            await otvoriKomentare(o, kutija, dugme);
        } catch (err) {
            javi(err.message);
            salji.disabled = false;
        }
    });

    kutija.replaceChildren(...redovi, f);
}

function napraviObjavu(o) {
    const clanak = el("article", "post");
    const sadrzaj = el("div", "sadrzaj");

    const zaglavlje = el("div", "zaglavlje");
    zaglavlje.append(
        el("b", "", `${o.ime} ${o.prezime}`),
        el("span", "sivo", `@${o.korisnickoime} · ${vreme(o.datum)}`),
    );
    if (o.trka) zaglavlje.append(el("span", "oznaka", o.trka));

    sadrzaj.append(zaglavlje, el("h2", "", o.naziv), el("p", "opis", o.opis));

    if (o.slika) {
        const img = el("img", "slika");
        img.src = o.slika;
        img.alt = o.naziv;
        img.loading = "lazy";
        sadrzaj.append(img);
    }

    const akcije = el("div", "akcije");
    const komentari = el("div", "komentari");
    komentari.hidden = true;

    const lajk = el("button");
    const crtajLajk = () => {
        lajk.textContent = `${o.lajkovano ? "❤️" : "🤍"} ${o.broj_lajkova}`;
        lajk.classList.toggle("lajkovano", o.lajkovano);
    };
    crtajLajk();
    lajk.addEventListener("click", async () => {
        if (!prijavljen()) return;
        lajk.disabled = true;
        try {
            Object.assign(o, await posalji(`/posts/${o.idobjave}/lajk`, { idkorisnika: mojId }));
            crtajLajk();
        } catch (err) {
            javi(err.message);
        }
        lajk.disabled = false;
    });

    const kom = el("button", "", `💬 ${o.broj_komentara}`);
    kom.addEventListener("click", async () => {
        komentari.hidden = !komentari.hidden;
        if (komentari.hidden) return;
        try {
            await otvoriKomentare(o, komentari, kom);
        } catch (err) {
            javi(err.message);
        }
    });

    akcije.append(lajk, kom);

    if (o.idkorisnika === mojId) {
        const obrisi = el("button", "", "🗑️ Obriši");
        obrisi.addEventListener("click", async () => {
            obrisi.disabled = true;
            try {
                await api(`/posts/${o.idobjave}?idkorisnika=${mojId}`, { method: "DELETE" });
                clanak.remove();
                offset--;
                javi("Objava je obrisana.");
            } catch (err) {
                obrisi.disabled = false;
                javi(err.message);
            }
        });
        akcije.append(obrisi);
    }

    sadrzaj.append(akcije, komentari);
    clanak.append(napraviAvatar(o), sadrzaj);
    return clanak;
}

async function ucitajFeed(ispocetka = false) {
    if (ispocetka) offset = 0;
    $("status").textContent = "Učitavanje...";
    $("jos").disabled = true;
    try {
        let url = `/posts?limit=${PO_STRANI}&offset=${offset}&korisnik=${mojId}`;
        if (samoMoje) url += `&autor=${mojId}`;
        const objave = await api(url);
        if (ispocetka) feed.replaceChildren();
        feed.append(...objave.map(napraviObjavu));
        offset += objave.length;
        $("jos").hidden = objave.length < PO_STRANI;
        $("status").textContent = offset ? "" : "Još nema objava. Budi prvi!";
    } catch (err) {
        $("status").textContent = "Feed nije mogao da se učita.";
        console.error(err);
    }
    $("jos").disabled = false;
}

function otvori() {
    if (prijavljen()) dialog.showModal();
}

$("post").addEventListener("click", otvori);
$("composer").addEventListener("click", otvori);
$("zatvori").addEventListener("click", () => dialog.close());
$("jos").addEventListener("click", () => ucitajFeed());
forma.opis.addEventListener("input", () => {
    $("brojac").textContent = `${forma.opis.value.length} / 500`;
});

forma.addEventListener("submit", async (e) => {
    e.preventDefault();
    const naziv = forma.naziv.value.trim();
    const opis = forma.opis.value.trim();
    if (!naziv || !opis) return javi("Popuni naslov i opis.");

    $("salji").disabled = true;
    try {
        let slika = null;
        const fajl = $("fajl").files[0];
        if (fajl) {
            if (fajl.size > 5 * 1024 * 1024) throw new Error("Slika mora biti manja od 5 MB.");
            slika = (await api("/upload", {
                method: "POST",
                headers: { "Content-Type": fajl.type },
                body: fajl,
            })).url;
        }
        await posalji("/posts", { idkorisnika: mojId, naziv, opis, slika, trka: forma.trka.value || null });
        forma.reset();
        $("brojac").textContent = "0 / 500";
        dialog.close();
        await ucitajFeed(true);
    } catch (err) {
        javi(err.message);
    }
    $("salji").disabled = false;
});

$("odjava").addEventListener("click", () => {
    localStorage.removeItem("idkorisnika");
    localStorage.removeItem("korisnik");
    location.reload();
});

function odbrojavanje() {
    const min = Math.max(0, Math.floor((START - Date.now()) / 60000));
    $("odbrojavanje").textContent = min
        ? `${Math.floor(min / 1440)} d ${Math.floor(min / 60) % 24} h ${min % 60} min`
        : "Trka je počela!";
}
odbrojavanje();
setInterval(odbrojavanje, 60000);

$(samoMoje ? "nav-moje" : "nav-home").classList.add("aktivna");
if (samoMoje) $("naslov").textContent = "Moje objave";

if (samoMoje && !mojId) $("status").textContent = "Prijavi se da vidiš svoje objave.";
else ucitajFeed(true);