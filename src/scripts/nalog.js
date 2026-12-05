// Koristi $, api, posalji i mojId iz post.js
const prozor = $("postavke-dialog");
const profil = $("profil-forma");
const POLJA = ["ime", "prezime", "mail", "korisnickoime"];

// Prijavljen vidi Podešavanja i Odjavu, gost vidi Prijavu i Registraciju
$("postavke").hidden = !mojId;
$("odjava").hidden = !mojId;
$("nav-moje").hidden = !mojId;
$("post").hidden = !mojId;
$("composer").hidden = !mojId;
document.querySelectorAll(".gost").forEach((e) => (e.hidden = Boolean(mojId)));

// Provera trenutne lozinke preko login rute
async function potvrdi() {
    const ja = await api(`/korisnici/${mojId}`);
    const lozinka = profil.trenutna.value;
    if (!lozinka) throw new Error("Upiši trenutnu lozinku.");
    await posalji("/login", { korisnickoime: ja.korisnickoime, lozinka });
    return ja;
}

// ---------- PROFILNA SLIKA ----------
function prikaziAvatar(ja) {
    $("pregled").replaceChildren(napraviAvatar(ja));
    $("ukloni-avatar").hidden = !ja.avatar;
}

async function sacuvajAvatar(avatar) {
    const ja = await api(`/korisnici/${mojId}/avatar`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ avatar }),
    });
    localStorage.setItem("korisnik", JSON.stringify(ja));
    prikaziAvatar(ja);
    await ucitajFeed(true);
}

$("avatar-fajl").addEventListener("change", async (e) => {
    const fajl = e.target.files[0];
    if (!fajl) return;
    try {
        if (fajl.size > 5 * 1024 * 1024) throw new Error("Slika mora biti manja od 5 MB.");
        $("poruka").textContent = "Otpremanje...";
        const { url } = await api("/upload", { method: "POST", headers: { "Content-Type": fajl.type }, body: fajl });
        await sacuvajAvatar(url);
        $("poruka").textContent = "Profilna slika je sačuvana.";
    } catch (err) {
        $("poruka").textContent = err.message;
    }
    e.target.value = "";
});

$("ukloni-avatar").addEventListener("click", async () => {
    try {
        await sacuvajAvatar(null);
        $("poruka").textContent = "Slika je uklonjena.";
    } catch (err) {
        $("poruka").textContent = err.message;
    }
});

$("postavke").addEventListener("click", async () => {
    try {
        const ja = await api(`/korisnici/${mojId}`);
        profil.reset();
        prikaziAvatar(ja);
        POLJA.forEach((p) => (profil.elements[p].value = ja[p]));
        $("poruka").textContent = "";
        prozor.showModal();
    } catch (err) {
        javi(err.message);
    }
});

$("zatvori-postavke").addEventListener("click", () => prozor.close());

profil.addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
        const ja = await potvrdi();
        const podaci = { uloga: ja.uloga, lozinka: profil.elements.nova.value || null };
        POLJA.forEach((p) => (podaci[p] = profil.elements[p].value.trim()));
        const novi = await api(`/korisnici/${mojId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(podaci),
        });
        localStorage.setItem("korisnik", JSON.stringify(novi));
        location.reload();
    } catch (err) {
        $("poruka").textContent = err.message;
    }
});

$("obrisi-nalog").addEventListener("click", async () => {
    const dugme = $("obrisi-nalog");
    try {
        await potvrdi();
        // brisanje naloga se ne moze vratiti, zato trazi drugi klik
        if (!dugme.dataset.potvrda) {
            dugme.dataset.potvrda = "1";
            dugme.textContent = "Klikni opet za brisanje";
            setTimeout(() => {
                delete dugme.dataset.potvrda;
                dugme.textContent = "Obriši nalog";
            }, 4000);
            return;
        }
        await api(`/korisnici/${mojId}`, { method: "DELETE" });
        $("odjava").click();
    } catch (err) {
        $("poruka").textContent = err.message;
    }
});