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

### Kaip patikrinti

Dev režime (`npm run dev`) `UserCard` išveda į konsolę `UserCard render: id vardas`.

1. Įkėlus puslapį – 100 įrašų (pradinis atvaizdavimas).
2. Įvedus raidę – naujų įrašų neturėtų atsirasti tiems naudotojams, kurie jau buvo matomi.
3. Paspaudus „Valyti paiešką“ – išvedamos tik vėl pasirodžiusios kortelės.

StrictMode režime React atvaizduoja dukart, todėl dalis eilučių konsolėje kartojasi (blankiau) – tai normalu.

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
