# 🌍 EcoWatch

**Zajednička platforma za praćenje prirode iz vazduha – građani snimaju, naučnici analiziraju, priroda dobija glas.**

> Inovativni projekat tima **[NAZIV TIMA]** za FIRST LEGO League (FLL) – [GODINA / TEMA SEZONE]

---

## 📖 O projektu

**EcoWatch** je veb i mobilna aplikacija koja povezuje ljude koji lete dronovima (građane, škole, planinare, poljoprivrednike, volontere) sa **naučnicima i ekolozima** kojima su potrebni svež, tačan i redovan podaci sa terena.

Korisnici otpremaju snimke i fotografije sa drona. Aplikacija ih obrađuje, prepoznaje promene na terenu i prikazuje rezultate na interaktivnoj mapi. Naučnici dobijaju ogromnu bazu podataka koju sami nikada ne bi mogli da prikupe, a građani vide da njihov snimak zaista pomaže zaštiti prirode.

## ❗ Problem koji rešavamo

- Naučnici nemaju dovoljno ljudi, vremena i novca da redovno obilaze velike i teško dostupne terene.
- Promene u prirodi (požari, sečа šuma, divlje deponije, sušenje reka, erozija zemljišta, invazivne biljke) se često primete prekasno.
- Mnogi ljudi već lete dronovima, ali njihovi snimci ostaju na telefonu i niko ih ne koristi.

## 💡 Naše rešenje

EcoWatch pretvara običan dron snimak u **naučni podatak**.

| Za koga | Šta dobija |
|---|---|
| 👤 **Građani i škole** | Jednostavno otpremanje snimaka, mapa pregleda, značke i rang lista za doprinos |
| 🔬 **Naučnici** | Pretraživa baza snimaka, vremenske serije istog terena, alati za analizu, izvoz podataka (CSV, GeoJSON) |
| 🏛️ **Lokalna zajednica / institucije** | Upozorenja o problemima na terenu (požar, zagađenje, bespravna gradnja i sl.) |

## ✨ Glavne funkcije

1. **📤 Otpremanje snimaka** – video i fotografije sa drona, uz automatsko čitanje GPS lokacije, visine i vremena.
2. **🗺️ Interaktivna mapa** – svi snimci prikazani na mapi, sa filterom po datumu, tipu terena i temi.
3. **🤖 Automatska analiza terena** – računarski vid prepoznaje:
   - zelene površine i zdravlje vegetacije,
   - krčenje šuma i požarišta,
   - otpad i divlje deponije,
   - promene vodenih površina,
   - eroziju i klizišta,
   - invazivne biljne vrste.
4. **⏳ Poređenje „pre i posle“** – klizač koji pokazuje kako se isti teren menjao tokom meseci i godina.
5. **🚨 Upozorenja** – obaveštenje naučnicima kada se otkrije nagla promena.
6. **🔬 Naučnički panel** – validacija podataka, komentari, izvoz podataka i grafikoni.
7. **🏆 Gejmifikacija** – bodovi, značke i izazovi („Pokrij svoju šumu“, „Mesec čiste reke“) kako bi se ljudi vraćali.
8. **🔒 Privatnost** – automatsko zamućivanje lica i registarskih tablica na snimcima.

## 🔄 Kako radi

```
 Dron snimak ─► Otpremanje ─► Obrada i analiza (AI) ─► Mapa + izveštaj
                                         │
                                         ├─► Naučnik proverava i potvrđuje
                                         └─► Upozorenje ako je promena velika
```

1. Korisnik leti dronom nad terenom i otprema snimak.
2. Aplikacija izdvaja metapodatke i poravnava snimak sa mapom.
3. Model analizira sliku i označava šta je pronađeno.
4. Rezultat se poredi sa ranijim snimcima iste lokacije.
5. Naučnik pregleda, potvrđuje ili odbacuje rezultat.
6. Potvrđeni podaci postaju deo otvorene baze za istraživanje.

## 🛠️ Tehnologije (predlog)

| Deo | Tehnologija |
|---|---|
| Front-end | React / React Native, Leaflet ili Mapbox |
| Back-end | Python (FastAPI) ili Node.js |
| Baza | PostgreSQL + PostGIS (geografski podaci) |
| Skladište snimaka | Cloud storage (npr. S3 kompatibilno) |
| Analiza slike | Python, OpenCV, PyTorch / TensorFlow |
| Indeksi vegetacije | NDVI / VARI iz RGB i multispektralnih snimaka |

> Naš prototip je napravljen kao [DEMO / MAKETA / PROTOTIP – dopuni].

## 🚀 Pokretanje prototipa

```bash
# 1. Kloniraj repozitorijum
git clone https://github.com/[KORISNIK]/ecowatch.git
cd ecowatch

# 2. Instaliraj zavisnosti
npm install            # front-end
pip install -r requirements.txt   # back-end

# 3. Pokreni
npm run dev
```

## 🌱 Uticaj

- **Ekološki:** brže otkrivanje požara, deponija i krčenja šuma.
- **Naučni:** veća količina podataka za istraživanja i zaštitu vrsta.
- **Društveni:** ljudi, posebno mladi, postaju aktivni čuvari prirode.
- **Edukativni:** škole koriste aplikaciju za projekte iz biologije, geografije i informatike.

## 🤝 Partneri i testiranje

Razgovarali smo / planiramo razgovor sa:

- [ekolog / biolog / profesor sa fakulteta – dopuni]
- [udruženje za zaštitu prirode – dopuni]
- [šumarsko preduzeće / nacionalni park – dopuni]
- [piloti dronova / škola – dopuni]

## 🗺️ Plan razvoja

- [x] Ideja i istraživanje problema
- [x] Razgovor sa stručnjacima
- [ ] Prototip aplikacije
- [ ] Testiranje sa prvim korisnicima
- [ ] Integracija modela za prepoznavanje terena
- [ ] Javna beta verzija
- [ ] Saradnja sa institucijama i naučnim ustanovama

## 👥 Tim

| Ime | Uloga |
|---|---|
| [Ime] | Programer |
| [Ime] | Istraživač / komunikacija sa stručnjacima |
| [Ime] | Dizajn aplikacije |
| [Ime] | Prezentacija i projekat |
| [Ime Prezime] | Trener / mentor |

## ⚖️ Etika i bezbednost

- Poštujemo zakone o letenju dronova i zabranjene zone.
- Lične podatke i privatnost ljudi štitimo automatskim zamućivanjem.
- Podaci o osetljivim lokacijama (npr. gnezda ugroženih vrsta) vide samo ovlašćeni naučnici.
- Korisnik uvek zadržava autorska prava nad svojim snimcima.

## 📄 Licenca

Projekat je otvorenog koda pod licencom **MIT** (promeni po potrebi).

---

*Napravljeno sa ❤️ za planetu – FLL tim [NAZIV TIMA].*
