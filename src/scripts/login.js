const API_URL = "https://maratalk-backend.onrender.com"

const form = document.getElementById("login-form")

form.addEventListener("submit", async (e) => {
    e.preventDefault()

    const data = {
        korisnickoime: document.getElementById("korisnickoime").value.trim(),
        lozinka: document.getElementById("lozinka").value,
    };

    try {
        const res = await fetch(`${API_URL}/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });

        if (res.ok) {
            const korisnik = await res.json();
            localStorage.setItem("korisnik", JSON.stringify(korisnik));
            localStorage.setItem("idkorisnika", korisnik.idkorisnika);
            window.location.href = "/index.html";
            return;
        }

        const err = await res.json().catch(() => ({}))

        if (res.status === 401) {
            alert(err.detail || "Pogrešno korisničko ime ili lozinka.")
        } else if (res.status === 422) {
            alert("Proveri uneta polja.")
        } else {
            alert(err.detail || "Došlo je do greške.")
        }
    } catch (error) {
        alert("Server nije dostupan.")
        console.error(error)
    }
})