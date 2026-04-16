import Pokemon from "../components/pokemon/Pokemon.jsx";
import Top10 from "../components/top10/Top10.jsx";
import CookieClicker from "../components/cookieclicker/cookieclicker.jsx";

export default function Home() {
  const containerStyle = {
    border: '1px solid #ccc',
    borderRadius: '12px',
    padding: '16px',
    maxWidth: '600px',
    textAlign: 'center',
    fontFamily: 'sans-serif',
    backgroundColor: '#f8f8f8',
    margin: '1.2rem'
  };

  return (
    <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
      <CookieClicker />
      <div style={containerStyle}>
        <Top10 />
      </div>
      <div style={containerStyle}>
        <Pokemon />
      </div>
    </div>
  );
}