import { useState } from "react";

const API = import.meta.env.VITE_API_URL;
console.log("API URL:", API);

export default function Login() {
    const [korisnickoime, useKorisnickoime]=useState("");
    const [password, usePassword]=useState("");
    const [message, useMessage]=useState("");

    const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${API}/korisnici`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });


if (response.ok){
    const data = await response.json();
    let message = "Ulogovani ste";
}
else {
    let message = "Nalog ne moze biti pronadjen. Pokusajte ponovo";
}
return (
    <h2>Log in</h2>
    <form onSubmit={handleSubmit}>
        <input type="text" id="korisnicko-ime-login" placeholder="Korisniscko ime" value={korisnickoime} onChange={(e) => useKorisnickoime(e.target.value)} required>
        <input type="password" id="password-login" placeholder="Lozinka" value={lozinka} onChange={(e)=>usePassword(e.target.value)}>
<button type="submit">Log in</button>
<p>{message}</p>
    </form>
);
}