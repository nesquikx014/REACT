import React from "react";

export default function Top10() {
  return (
    <section className="top10">
      <h1>Top 10 Favorite Books</h1>

      <ol className="book__list">
        <Top10Item number="" title="Het portret van Dorian Gray" author="Oscar Wilde" />
        <Top10Item number="" title="The hero with a thousand faces" author="Joseph Campbell" />
        <Top10Item number="" title="The lords and the new creatures" author="Jim Morrison" />
        <Top10Item number="" title="Apollinaire selected poems" author="Apollionare" />
        <Top10Item number="" title="Giovanni's room" author="James Baldwin" />
        <Top10Item number="" title="No longer human" author="Osamu Dazai" />
        <Top10Item number="" title="Pretty Girls" author="Karin Slaughter" />
        <Top10Item number="" title="Good & Evil" author="Friedrich Nietzsche" />
        <Top10Item number="" title="De Franse Revolutie " author="Johan De Beeck" />
        <Top10Item number="" title="Complete Poems" author="Arthur Rimbaud" />
      </ol>
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '20px' }}>
        <img src="./src/components/top10/foto1.png" alt="" style={{ width: '80px', height: 'auto' }} />
        <img src="./src/components/top10/foto2.png" alt="" style={{ width: '80px', height: 'auto' }} />
        <img src="./src/components/top10/foto3.png" alt="" style={{ width: '80px', height: 'auto' }} />
      </div>
    </section>
  );
}

function Top10Item({ number, title, author }) {
  return (
    <li>
      {number} {title} - {author}
    </li>
  );
}