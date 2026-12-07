const API_URL = "https://maratalk-backend.onrender.com"

const form = document.getElementById("register-form")
const MAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function neispravno(tekst, polje) {
    alert(tekst)
    polje.focus()
    return false
}

form.addEventListener("submit", async (e) => {
    e.preventDefault()

    const polja = {
        korisnickoime: document.getElementById("korisnickoime"),
        ime: document.getElementById("ime"),
        prezime: document.getElementById("prezime"),
        mail: document.getElementById("mail"),
        lozinka: document.getElementById("lozinka"),
    }

    const data = {
        korisnickoime: polja.korisnickoime.value.trim(),
        ime: polja.ime.value.trim(),
        prezime: polja.prezime.value.trim(),
        mail: polja.mail.value.trim(),
        lozinka: polja.lozinka.value,
    }

    if (data.korisnickoime.length < 3) return neispravno("Korisničko ime mora imati bar 3 znaka.", polja.korisnickoime)
    if (data.korisnickoime.length > 40) return neispravno("Korisničko ime je predugačko.", polja.korisnickoime)
    if (/\s/.test(data.korisnickoime)) return neispravno("Korisničko ime ne sme imati razmake.", polja.korisnickoime)
    if (data.ime.length < 2) return neispravno("Upiši ime.", polja.ime)
    if (data.prezime.length < 2) return neispravno("Upiši prezime.", polja.prezime)
    if (!MAIL.test(data.mail)) return neispravno("Unesi ispravan email.", polja.mail)
    if (data.lozinka.length < 8) return neispravno("Lozinka mora imati bar 8 znakova.", polja.lozinka)
    if (data.lozinka.length > 128) return neispravno("Lozinka je predugačka.", polja.lozinka)

    try {
        const res = await fetch(`${API_URL}/korisnici`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        })

        if (res.status === 201) {
            window.location.href = "/src/pages/login.html"
            return;
        }

        const err = await res.json().catch(() => ({}));

        if (res.status === 409) {
            alert(err.detail || "Korisnik već postoji.")
        } else if (res.status === 422) {
            alert("Proveri uneta polja.")
        } else {
            alert(err.detail || "Došlo je do greške.")
        }
    } catch (error) {
        alert("Server nije dostupan.")
        console.error(error);
    }
})