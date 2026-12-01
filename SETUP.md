# Firebase beállítás (ingyenes, Spark csomag)

Nem kell bankkártya és nem kell Blaze csomag. Az inaktivitási feladatot a GitHub Actions futtatja naponta.

1. **Projekt:** https://console.firebase.google.com → Add project (Analytics nem kell).
2. **Bejelentkezés:** Build → Authentication → Get started → Sign-in method → *Email/Password* → Enable (az „Email link" kapcsolót hagyd kikapcsolva).
3. **Engedélyezett domain:** Authentication → Settings → Authorized domains → Add domain: `FELHASZNALONEV.github.io`.
4. **Adatbázis:** Build → Firestore Database → Create database → válaszd az EU régiót (pl. `eur3`) → Production mode. Utána *Rules* fül → másold be a `firestore.rules` tartalmát → Publish.
5. **Webes app:** Project settings (fogaskerék) → General → Your apps → `</>` (Web) → regisztráld → a `firebaseConfig` értékeit írd be a `firebase-config.js`-be.
6. **Push kulcs:** Project settings → Cloud Messaging → Web Push certificates → Generate key pair → a kulcsot írd a `FIREBASE_VAPID` helyére.
7. **Szolgáltatásfiók (titok!):** Project settings → Service accounts → Generate new private key → letöltődik egy `.json`. **Ezt ne töltsd fel a repóba és ne küldd el senkinek.** GitHub repó → Settings → Secrets and variables → Actions → New repository secret: név `FIREBASE_SERVICE_ACCOUNT`, érték: a JSON teljes tartalma.
8. **Próba:** GitHub → Actions → „Inaktivitás" → Run workflow. A naplóban „törölve: 0 értesítve: 0" jelenik meg, ha rendben van.
9. Töltsd fel a fájlokat a repóba (GitHub Pages), nyisd meg az appot → Menü → Felhő és mentés → kapcsold be.

Tudnivalók:
- A GitHub a nyilvános repók időzített feladatait 60 nap repóaktivitás nélkül leállítja; ilyenkor az Actions fülön egy kattintással újra bekapcsolható (vagy egy új commit is elég).
- Az időzítés perceket késhet. Ez a 30 + 3 napos szabályt nem érinti érdemben.
- Ingyenes kvóta (Spark): napi 20 000 írás és 50 000 olvasás Firestore-ban, ez több száz felhasználóra bőven elég.
