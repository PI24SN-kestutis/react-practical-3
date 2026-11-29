# Naudotojų katalogas

Mokymosi užduotis nr. 3 (React): `useMemo`, `useCallback` ir `React.memo`.

Tikslas – suprasti, kada reikia iš naujo filtruoti sąrašą, kada galima pakartotinai naudoti tą pačią įvykio funkciją ir kada nereikia iš naujo atvaizduoti naudotojo kortelės.

## Paleidimas

```
npm install
npm run dev
```

Kitos komandos: `npm run build`, `npm run lint`, `npm run preview`.

## Funkcionalumas

- Naudotojų duomenys įkeliami iš `/users.json` (`useEffect` komponente `App`).
- Įkėlimo metu rodoma „Kraunami naudotojai…“, nepavykus – klaidos pranešimas.
- Paieška pagal vardą (valdomas įvesties laukas), filtruojama įvedant kiekvieną simbolį.
- Kortelėje rodomas vardas, el. paštas ir miestas.
- Nesant atitikmenų – „Naudotojų nerasta.“
- Mygtukas „Valyti paiešką“ grąžina visą sąrašą.

## Duomenys

`public/users.json` – 100 naudotojų (`id`, `name`, `email`, `city`):
pirmi 10 paimti iš [JSONPlaceholder](https://jsonplaceholder.typicode.com/users), likę 90 – išgalvoti.

## Optimizavimas

| Įrankis | Kur naudojamas | Kodėl |
| --- | --- | --- |
| `useMemo` | `App` – `filteredUsers` | Filtravimas kartojamas tik pasikeitus `users` arba `searchText`. Atskiros būsenos rezultatams nėra. |
| `useCallback` | `App` – `onSearchChange(text)` | Ta pati funkcijos nuoroda tarp atvaizdavimų; perduodama į `SearchBar`, kuris ją kviečia įvedant ir valant (`onSearchChange('')`). |
| `React.memo` | `UserCard` | Kortelė nevykdoma iš naujo, jei gauna tą patį `user` objektą. |

Svarbu: `UserCard` perduodamas **esamas** naudotojo objektas iš masyvo (`user={user}`), o ne kopija (`{ ...user }`). `React.memo` lygina nuorodas – kopija būtų naujas objektas ir kortelė būtų vykdoma kiekvieną kartą.

## Demonstracija

Visi žingsniai atliekami dev režime (`npm run dev`), naršyklėje atidarius F12.

Network skirtukas rodo tik tinklo užklausas, todėl jis tinka įkėlimui (`useEffect`) parodyti. Atvaizdavimai (`memo`, `useMemo`) vyksta naršyklėje be tinklo – jiems naudojama Console ir React DevTools.

### 1. Įkėlimas ir klaida – Network

1. Network skirtuke įjunkite **Slow 4G** ir perkraukite puslapį – kol laukiama atsakymo, matomas „Kraunami naudotojai…“.
2. Sąraše matoma užklausa `users.json`. Dev režime jų gali būti dvi, viena nutraukta (*canceled*): StrictMode efektą paleidžia dukart, o `AbortController` nutraukia pirmąją.
3. Klaida: dešiniuoju pelės mygtuku ant `users.json` → **Block request URL** → perkraukite – rodomas klaidos pranešimas. Po demonstracijos blokavimą išjunkite.

### 2. `React.memo` – Console

`UserCard` dev režime išveda į konsolę `UserCard render: id vardas`.

1. Įkėlus puslapį – 100 įrašų (pradinis atvaizdavimas).
2. Išvalykite konsolę ir įveskite raidę (pvz., „j“) – įrašų atsiranda labai mažai arba visai nėra: jau matytos kortelės nevykdomos iš naujo.
3. Paspaudus „Valyti paiešką“ – išvedamos tik vėl pasirodžiusios kortelės.

**Kontrastas.** Laikinai pakeiskite `src/App.jsx`:

```jsx
<UserCard key={user.id} user={{ ...user }} />
```

Dabar kiekvienas įvestas simbolis vėl išveda visas matomas korteles: kopija yra naujas objektas, todėl `memo` jų nebepraleidžia. Tą patį parodytų ir `memo` pašalinimas iš `UserCard`. Po demonstracijos pakeitimą atšaukite.

StrictMode režime React atvaizduoja dukart, todėl dalis eilučių konsolėje kartojasi (blankiau) – tai normalu.

### 3. `useMemo` – Console

Laikinai įdėkite eilutę į `useMemo` funkciją `src/App.jsx`:

```js
console.log('filtruojama')
```

Pranešimas pasirodo tik pasikeitus paieškos tekstui arba įkėlus naudotojus.

Šiame projekte `App` atvaizduojamas iš naujo beveik tik dėl šių dviejų priežasčių (`setUsers` ir `setLoading` React sujungia į vieną atvaizdavimą), todėl praleistas skaičiavimas konsolėje beveik nepastebimas. Norint jį aiškiai parodyti, reikėtų būsenos, nesusijusios su paieška – pvz., laikino skaitiklio mygtuko `App` komponente: jį spaudžiant `App` atvaizduojamas iš naujo, bet „filtruojama“ neišvedama. Po demonstracijos eilutę pašalinkite.

### 4. Vizualus patvirtinimas – React DevTools

Reikia naršyklės plėtinio **React Developer Tools**.

- **Components** → ⚙️ → **Highlight updates when components render**: įvedant tekstą rėmeliu sumirksi `App` ir `SearchBar`, o jau matytos kortelės nemirksi.
- **Profiler** → ⚙️ → **Record why each component rendered**, tada Record → įveskite kelias raides → Stop. Prie `UserCard` rodoma *„Did not render“*, o prie `SearchBar` – kad pasikeitė `searchText`.

### Pastaba apie `useCallback`

`SearchBar` nėra apgaubtas `memo` ir jo prop `searchText` keičiasi su kiekvienu simboliu, todėl `SearchBar` atvaizduojamas iš naujo bet kuriuo atveju. Šiame projekte `useCallback` užtikrina stabilią funkcijos nuorodą, bet atvaizdavimų nesumažina – tai pastebima ir DevTools Profiler.

## Struktūra

```
public/users.json              duomenys (100 naudotojų)
src/main.jsx                   įėjimo taškas
src/App.jsx                    įkėlimas (useEffect), būsena, filtravimas (useMemo), onSearchChange (useCallback)
src/App.css, src/index.css     bendri stiliai
src/components/SearchBar.jsx   valdomas paieškos laukas ir „Valyti paiešką“
src/components/UserCard.jsx    naudotojo kortelė (React.memo)
src/components/*.css           komponentų stiliai
```
