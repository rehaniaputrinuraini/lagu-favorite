export default function Home() {
  const laguFavorit = [
    "Blinding Lights - The Weeknd",
    "Bohemian Rhapsody - Queen",
    "Shape of You - Ed Sheeran"
  ]

  return (
    <div>
      <h1>Lagu Favorit Saya</h1>
      <ul>
        {laguFavorit.map((lagu, index) => (
          <li key={index}>{lagu}</li>
        ))}
      </ul>
    </div>
  )
}