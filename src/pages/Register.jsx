import { useState } from "react";

const API = import.meta.env.VITE_API_URL;
console.log("API URL:", API);

const empty = { ime: "", prezime: "", mail: "", korisnickoime: "", lozinka: "" };

export default function Register() {
  const [form, setForm] = useState(empty);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch(`${API}/korisnici`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => null);

      if (res.ok) {
        setMessage(`Uspešno! Dobrodošao, ${data.korisnickoime}`);
        setForm(empty);
      } else if (Array.isArray(data?.detail)) {
        setMessage(data.detail.map((d) => `${d.loc.at(-1)}: ${d.msg}`).join(" | "));
      } else {
        setMessage(`Greška ${res.status}: ${data?.detail || res.statusText || "bez poruke"}`);
      }
    } catch (err) {
      console.error(err);
      setMessage("Ne mogu da stignem do servera");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 320, margin: "40px auto", display: "grid", gap: 12 }}>
      <h2>Registracija</h2>

      // Form fields for user registration, including first name, last name, email, username, and password.
      // Set minlength for everything except password to 3 chars
      <input name="ime" placeholder="Ime" value={form.ime} onChange={handleChange} required minLength={3} maxLength={40} />
      <input name="prezime" placeholder="Prezime" value={form.prezime} onChange={handleChange} required minLength={3} maxLength={40} />
      <input name="mail" type="email" placeholder="Email" value={form.mail} onChange={handleChange} required minLength={3} maxLength={100} />
      <input name="korisnickoime" placeholder="Korisničko ime" value={form.korisnickoime} onChange={handleChange} required minLength={3} maxLength={40} />
      <input name="lozinka" type="password" placeholder="Lozinka (min. 8 karaktera)" value={form.lozinka} onChange={handleChange} required minLength={8} maxLength={128} />

      <button disabled={loading}>{loading ? "Šaljem..." : "Registruj se"}</button>
      <p>{message}</p>
    </form>
  );
}