import { memo } from 'react'
import './UserCard.css'

/**
 * Naudotojo kortelė: rodo vardą, el. paštą ir miestą.
 * Props:
 *  - user: naudotojo objektas { id, name, email, city }
 *
 * Komponentas apgaubtas React.memo (žr. eksportą apačioje): jei tėvinis
 * komponentas perpiešiamas, bet kortelė gauna TĄ PATĮ user objektą
 * (palyginama nuoroda, ne turinys), kortelė iš naujo nevykdoma.
 * Todėl App perduoda esamą objektą iš masyvo, o ne kopiją ({ ...user }) –
 * kopija būtų naujas objektas ir memo neveiktų.
 */
function UserCard({ user }) {
  // Tik mokymosi tikslais (tik dev režime): matyti konsolėje, kurios
  // kortelės vykdomos iš naujo. Įvedant paiešką, likusios kortelės
  // neturėtų būti išvedamos pakartotinai. Galima pašalinti.
  if (import.meta.env.DEV) {
    console.log('UserCard render:', user.id, user.name)
  }

  return (
    <article className="user-card">
      <h2 className="user-card__name">{user.name}</h2>
      <p className="user-card__line">{user.email}</p>
      <p className="user-card__line">{user.city}</p>
    </article>
  )
}

export default memo(UserCard)
