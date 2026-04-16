import Top10 from "../components/top10/Top10.jsx";

export function About() {
  return (
    <main>
      <h1 style={{ textAlign: 'center' }}>About Me</h1>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
        <div style={{ border: '1px solid #ccc', borderRadius: '12px', padding: '16px', display: 'inline-block', margin: '1.2rem' }}>
          <img
            src="https://i.scdn.co/image/ab67616d0000b273bfd153fb02056aa547cf43cf"
            alt="Nazli"
          />
        </div>
        <div style={{ border: '1px solid #ccc', borderRadius: '12px', padding: '16px', maxWidth: '300px', textAlign: 'center', fontFamily: 'sans-serif', backgroundColor: '#f8f8f8', margin: '1.2rem' }}>
          <h2>Over mij</h2>
          <p>
            Ik ben Nazli en ik ben 19 jaar oud en ik vind het leuk om te reizen
            in mijn vrije tijd en met vrienden om te gaan. Ook hou ik ervan
            platen en cd's te verzamelen.
          </p>
        </div>
        <div style={{
          border: '1px solid #ccc',
          borderRadius: '12px',
          padding: '16px',
          maxWidth: '300px',
          textAlign: 'center',
          fontFamily: 'sans-serif',
          backgroundColor: '#f8f8f8',
          margin: '1.2rem'
        }}>
          <Top10 />
        </div>
      </div>
    </main>
  );
}