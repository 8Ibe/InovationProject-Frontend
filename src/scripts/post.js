const API = "http://127.0.0.1:8000";
const forma = document.getElementById("forma");
const feed = document.getElementById("feed");
const dialog = document.getElementById("post-dialog");

document.getElementById("post").addEventListener("click", () => dialog.showModal());
document.getElementById("zatvori").addEventListener("click", () => dialog.close());

function napraviObjavu(o) {
    const div = document.createElement("div");
    div.className = "post";

    const autor = document.createElement("small");
    autor.textContent = `@${o.korisnickoime}`;
    const naslov = document.createElement("h2");
    naslov.textContent = o.naziv;
    const opis = document.createElement("p");
    opis.textContent = o.opis;
    div.append(autor, naslov, opis);

    if (o.slika) {
        const img = document.createElement("img");
        img.src = o.slika;
        img.alt = o.naziv;
        div.append(img);
    }
    return div;
}

async function ucitajFeed() {
    const res = await fetch(`${API}/posts`);
    if (!res.ok) return;
    const objave = await res.json();
    feed.replaceChildren(...objave.map(napraviObjavu));
}

forma.addEventListener("submit", async (e) => {
    e.preventDefault();

    const id = Number(localStorage.getItem("idkorisnika"));
    if (!id) return alert("Prvo se prijavi");

    const podaci = Object.fromEntries(new FormData(forma));
    podaci.slika = podaci.slika || null;
    podaci.idkorisnika = id;

    const res = await fetch(`${API}/posts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(podaci),
    });
    if (!res.ok) return alert("Objava nije sačuvana");

    forma.reset();
    dialog.close();
    ucitajFeed();
});

ucitajFeed();