# NoDrink 1.3.0

Magyar nyelvű, adatvédelmi szemléletű szokáskövető webapp (PWA). Eredetileg ivásmentes napok követésére készült, de energiaital, cigi, kávé és több más szokás is követhető. Szerver nélkül működik: minden adat a telefonodon marad (`localStorage`), telepíthető a kezdőképernyőre, offline is megy.

> Az app nem orvosi eszköz és nem helyettesíti a szakember segítségét. Nagy mennyiségű, napi ivás után ne hagyd abba orvosi felügyelet nélkül.

## Telepítés és futtatás

1. Töltsd fel a repó teljes tartalmát GitHub Pagesre (Settings → Pages → Deploy from branch → `main` / root).
2. Nyisd meg a Pages címet telefonon, majd: Chrome → Menü → *Hozzáadás a kezdőképernyőhöz*; iPhone Safari → Megosztás → *Főképernyőhöz adás*.
3. A parancsikonok (hosszú nyomás az ikonon) telepítés után jelennek meg; már telepített appnál újra kell telepíteni.

Fájlok: `index.html` (váz), `style.css`, `app.js` (logika), `data.js` (ital-adatbázis és angol fordítás), `sw.js` (offline gyorsítótár és frissítés), `manifest.json`, ikonok.

## Új kiadás (frissítés) menete

Verziót mindig kettő helyen kell növelni: `APP_VER` az `app.js`-ben és `VER` az `sw.js`-ben. Ezután a már telepített appban megjelenik az „Új verzió érhető el – Frissítés" gomb.

## Funkciók

### Követések
- Beépített követések: **Alkohol**, **Energiaital**.
- Hozzáadható szokások: Cigi, Vape / e-cigi, Nasi / édesség, Kávé, Cukros üdítő, Gyorsétel, Szerencsejáték, Közösségi média, Videójáték, Impulzusvásárlás, Saját (egyedi névvel).
- Követésenként külön adatok, célok, szín és megfogalmazás; gyors váltás a követések között; összevetés (kereszt-statisztika).

### Naptár és rögzítés
- Havi naptár, napok kijelölése (több nap egyszerre is).
- **Mindig a mai naptól visszamenőleg 60 nap szerkeszthető.**
- Napi bejegyzés: ivás/nem ivás, tételek (ital, mennyiség, mértékegység), költség, ok, késztetés (0–10), hangulat, jegyzet, esti reflexió, hely/társaság/időpont, joker nap.
- Napi rákérdezés („Ugye nem ittál ma?") egy koppintásos rögzítéssel, visszavonás (Undo).
- Jegyzetek és napló keresése, éves áttekintés.

### Italok, tételek, árak
- Beépített ital-adatbázis becsült átlagárakkal (alkohol, energiaital), betéttel.
- **Tartós saját ár-felülírás**, új tételek felvétele az adatbázisba.
- Saját italkönyvtár, saját mértékegységek, saját számlálók.
- Kalória, tiszta alkohol, koffein számítása a tételekből.

### Költés és megtakarítás
- Napi költés beállítása kézzel.
- **Kalkulátor:** az utolsó aktív hét összes költése ÷ 7 = napi költés; vagy írd be a heti összeget, és elosztja 7-tel.
- **Automatikus mód:** a napi költés magától frissül az utolsó aktív hét alapján.
- Megspórolt pénz becslése, megtakarítási cél állapotjelzővel.
- **Jutalmak:** saját jutalmak (pl. mozi, 3000 Ft); az app jelzi, ha a megspórolt összeg elérte.

### Statisztika és grafikonok
- Széria, legjobb széria, ivásmentes arány (30 nap), havi ivós/ivásmentes napok, havi költés, késztetés-átlag.
- Heti összefoglaló és heti grafikon, havi hőtérkép, heti keret (napi/heti limit), kockázatos, kiváltó helyzetek és helyzet-elemzés.
- **Trendek:** havi (30 nap) és éves (12 hónap) vonaldiagram a szériáról, a költésről és a késztetésről.
- Jelvények, „Mi történhet a testeddel?" idővonal, részletes statisztika oldal.

### Támogatás és motiváció
- **SOS gomb** kívánás esetére: vezetett légzés, időzítő, alternatív tevékenységek, „Átvészeltem".
- Napi check-in (reggel/este), 30 napos jellegű kihívások, tervezhető alkalmak (események) bannerrel.
- Ünneplés mérföldköveknél (konfetti), motiváló tények a szériához.

### Kezdőlap
- Testreszabható widgetek (átrendezés húzással, méretezés), sablonok: Minimál, Kiegyensúlyozott, Részletes.
- Bemutató (intro), első indítási varázsló, rövid betöltő animáció.

### Biztonság és adatok
- PIN-zár automatikus zárolással.
- Jelszavas **AES-GCM titkosítás** (PBKDF2 kulcsképzés) az adatokra.
- Automatikus biztonsági pillanatképek (az utolsó 7), visszaállítás.
- Riport CSV-ben és nyomtatható riport, adatátvitel másik telefonra (export/import), adatok törlése.

### Megjelenés, nyelv, formátum
- Világos/sötét/automatikus téma, magyar és angol felület.
- Kímélő mód, csökkentett mozgás, akadálymentességi beállítások.
- **Magyar formátumok:** dátum („2026. dec. 1."), pénz (1 250 Ft), állítható **hétkezdő nap** (hétfő vagy vasárnap).

### Telepíthető app (PWA)
- Offline működés, kezdőképernyős ikon.
- **Gyorsgombok** az ikonon: „Ma nem ittam" és „SOS".
- **Verziószám és frissítésjelző** („Frissítés" gomb), nincs szükség erőltetett újratöltésre.
- **Hibajelentő:** adatok nélküli diagnosztika (verzió, böngésző, beállítások, utolsó hibák) mentése fájlba.

## Felhőmentés (Firebase, opcionális)

- Automatikus mentés a változtatások után (4 mp késleltetéssel), **csak a nyers naplóadatok** (bejegyzések, kezdőnap, cél, napi költés), gzip-pel tömörítve, egy dokumentumban. Nem kerül fel név, PIN, jelszó, téma, elrendezés.
- Az app használata regisztrációhoz kötött (e-mail + jelszó); más eszközön ugyanazzal a fiókkal belépve a mentés visszaállítható. A felhőmentés a feltételek elfogadása után automatikus. Helyi titkosítás mellett szünetel.
- **Inaktivitás:** 30 nap után „Itt vagy még?" push értesítés; ha 3 napon belül nem nyitod meg az appot, a felhőadat és a névtelen fiók törlődik (értesítés nélkül a 33. napon). Az app megnyitása jelzésnek számít.
- Menü → *Felhő és mentés*: be/ki, értesítés engedélyezése, mentés most, visszaállítás, felhőadatok törlése. Menü → *Felhasználási feltételek*.
- Beállítás ingyen (Spark csomag): lásd `SETUP.md`. Az inaktivitási feladatot a GitHub Actions futtatja (`.github/workflows/inactivity.yml`, `scripts/inactivity.js`), Cloud Functions és Blaze csomag nélkül.
- Inaktivitás miatti törlésnél a fiók (e-mail-cím) is törlődik.

## Adatvédelem
Alapértelmezetten nincs szerver, nincs követés, nincs hirdetés. Az adatok a készüléken vannak, felhőmentés csak külön hozzájárulással; a mentést, átvitelt és riportot te indítod. Titkosítás bekapcsolása után a jelszó nélkül az adatok nem olvashatók, elfelejtett jelszó nem állítható vissza.

## Ismert hiányok / tervek
- **Segítség oldal** magyar segélyvonalakkal és szakemberhez fordulási tájékoztatóval (az SOS gombról is elérhetően). A számokat beépítés előtt ellenőrizni kell.
- Támogató személy: előre megírt üzenet küldése.
- Valódi telefonon az eszközök és böngészők széles körén további tesztelés.

## Változásnapló

**1.3.0** – Átláthatóbb felépítés: a Profil csak a profilról szól (név, cél, napi költés, keretek, alternatívák), egy gombbal elérhető a csoportokra osztott teljes menü (Profil és követések, Testreszabás, Tervezés és napló, Elemzés, Adatok és biztonság, Információ); egységes lekerekítések és elrendezés (design tokenek), csúszás elleni CSS-szabályok.

**1.2.0** – Kötelező regisztráció és belépés (e-mail + jelszó, jelszó-visszaállítás), több eszközös elérés, teljes felhasználási feltételek és adatkezelési tájékoztató (saját felelősség, MI-vel fejlesztett app, 16+), fiók- és adattörlés.

**1.1.2** – Firebase-projekt (nodrink-app) beállításainak beépítése.

**1.1.1** – Ingyenes (Spark) megoldás: az inaktivitási értesítést és törlést GitHub Actions végzi Cloud Functions helyett.

**1.1.0** – Firebase felhőmentés (automatikus, csak nyers adat), felhasználási feltételek az appban, inaktivitási értesítés és automatikus törlés (30 + 3 nap).

**1.0.0** – Rolling 60 napos szerkesztési ablak; gyorsgombok; frissítésjelző és verziószám; hibajelentő; trend-grafikonok; ár- és adatbázis-szerkesztés; jutalmak; magyar formátumok és hétkezdő nap; napi költés kalkulátor és automatikus mód; a kód szétbontása (`index.html`, `style.css`, `app.js`, `data.js`).
