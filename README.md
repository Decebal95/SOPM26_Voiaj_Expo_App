# Voiaj ✈️

Aplicație mobilă dezvoltată în **React Native (Expo)** pentru planificarea călătoriilor: căutare de zboruri, cazări și mașini de închiriat, sugestii aleatorii de destinații, calculator valutar în timp real și salvarea ofertelor favorite.

---

## Echipa și împărțirea sarcinilor

### Iordache Decebal-Andrei — Logica aplicației și fluxul de căutare
* **Arhitectura și navigarea:** configurarea proiectului Expo, structura ecranelor, bara de navigare și comutarea între categorii (`App.js`, `NavBar`, `TabSwitcher`, `SearchPage`).
* **Căutare, validare și servicii de date:** formulare de căutare, validarea datelor și integrarea surselor live/demonstrative (`SearchForm`, `api.js`, `demo.js`, `useCautare`, `validare.js`, `destinatii.js`).
* **Filtrare și destinații surpriză:** sortarea și filtrarea rezultatelor (preț maxim, zboruri directe) și ruleta de destinații (`ResultList`, `SurpriseBanner`, `NumarAnimat`).
* **Utilitare comune:** `date.js`, `text.js`, `id.js`.

### Iordache Cristian-Sebastian — Interfață, stocare și funcții auxiliare
* **Interfață vizuală și teme dinamice:** paletele cromatice pe categorii (Zboruri, Cazări, Mașini), iconografia SVG și designul cardurilor (`theme.js`, `TemaContext`, `ResultCard`, `Icons`).
* **Favorite și stocare locală:** salvarea ofertelor cu `AsyncStorage`, calculul bugetului estimat și lista de favorite (`SalvateContext`, `SavedPage`, `FavoriteButton`, `useAsyncStorage`).
* **Calculator valutar și componente auxiliare:** conversie în timp real pe baza cursului BCE (Frankfurter API), notificări și pagina informativă (`CurrencyModal`, `useCursValutar`, `ToastContext`, `AboutPage`).

### Flux de lucru Git
* Fiecare membru lucrează pe propriul branch: `decebal/partea-1` și `cristian/partea-2`.
* Modificările ajung în `main` prin Pull Request, după review reciproc.

---

## Funcționalități principale

* **Căutare multi-categorie:** Zboruri (cu coduri IATA și escale), cazări (calcul total pe nopți) și închirieri auto (calcul pe zile).
* **Surprinde-mă:** Alege aleatoriu o destinație de vacanță cu animație tip panou de aeroport și pornește automat căutarea.
* **Favorite și buget:** Ofertele salvate persistă local pe telefon și calculează automat bugetul total estimat.
* **Calculator valutar:** Conversie rapidă între EUR, USD, GBP și RON folosind cursul Băncii Centrale Europene.

---

## Tehnologii utilizate

* **Framework:** React Native & Expo (Expo Go)
* **Stocare locală:** `@react-native-async-storage/async-storage`
* **Componente UI:** `expo-linear-gradient`, `react-native-svg`, `@react-native-community/datetimepicker`, `@react-native-community/slider`
* **API-uri:** Frankfurter API (curs valutar), RapidAPI – Kiwi & Booking (opțional, cu fallback pe date demonstrative)

---

## Rulare locală

```bash
# 1. Instalarea dependențelor
npm install

# 2. Pornirea serverului Expo
npx expo start
```
