import CookieClicker from "../components/cookieclicker/cookieclicker.jsx";
import Pokemon from "../components/pokemon/Pokemon.jsx";

export function Games() {
  return (
    <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h1 style={{ textAlign: 'center' }}>Games</h1>
      <div style={{ display: 'flex', gap: '20px' }}>
        <CookieClicker />
        <Pokemon />
      </div>
    </main>
  );
}