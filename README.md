# Voiaj ✈️

Aplicație mobilă dezvoltată în **React Native (Expo)** pentru planificarea călătoriilor: căutare de zboruri, cazări și mașini de închiriat, sugestii aleatorii de destinații, calculator valutar în timp real și salvarea ofertelor favorite.

---

## Echipa și împărțirea sarcinilor

### Iordache Decebal-Andrei
* **Arhitectura și navigarea aplicației:** Configurarea proiectului Expo, structura ecranelor, bara de navigare și comutarea între categoriile principale (`App.js`, `NavBar`, `TabSwitcher`).
* **Căutare, validare și servicii de date:** Implementarea formularelor de căutare, validarea datelor introduse și integrarea surselor de date live/demonstrative (`SearchForm`, `api.js`, `demo.js`, `useCautare`).
* **Filtrare și destinații surpriză:** Logica de sortare și filtrare a rezultatelor (preț maxim, zboruri directe) și funcționalitatea ruletei de destinații (`ResultList`, `SurpriseBanner`).

### Iordache Cristian-Sebastian
* **Interfață vizuală și teme dinamice:** Sistemul de palete cromatice adaptate fiecărei categorii (Zboruri, Cazări, Mașini), iconografia SVG și designul cardurilor de oferte (`TemaContext`, `ResultCard`, `Icons`).
* **Sistemul de Favorite și stocare locală:** Salvarea ofertelor pe dispozitiv cu `AsyncStorage`, calculul bugetului estimat și gestionarea listei de favorite (`SalvateContext`, `SavedPage`, `useAsyncStorage`).
* **Calculator valutar și componente auxiliare:** Conversia valutară în timp real pe baza cursului BCE (Frankfurter API), sistemul de notificări și pagina informativă (`CurrencyModal`, `useCursValutar`, `ToastContext`, `AboutPage`).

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