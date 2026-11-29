const API_URL = import.meta.env?.VITE_API_URL || "http://localhost:8000"

const form = document.getElementById("register-form")

form.addEventListener("submit", async (e) => {
    e.preventDefault()

    const data = {
        korisnickoime: document.getElementById("korisnickoime").value.trim(),
        ime: document.getElementById("ime").value.trim(),
        prezime: document.getElementById("prezime").value.trim(),
        mail: document.getElementById("mail").value.trim(),
        lozinka: document.getElementById("lozinka").value,
    }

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