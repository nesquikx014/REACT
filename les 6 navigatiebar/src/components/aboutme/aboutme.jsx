import React from "react";
import "./Aboutme.css";

function AboutMe() {
  return (
    <article className="AboutMe">
      <div style={{ border: '1px solid #ccc', borderRadius: '12px', padding: '16px', display: 'inline-block', margin: '1.2rem' }}>
        <img
          src="https://i.scdn.co/image/ab67616d0000b273bfd153fb02056aa547cf43cf"
          alt="Nazli"
        />
      </div>
      <div style={{ border: '1px solid #ccc', borderRadius: '12px', padding: '16px', maxWidth: '300px', textAlign: 'center', fontFamily: 'sans-serif', backgroundColor: '#f8f8f8', margin: '1.2rem' }}>
        <h2 className="aboutMe__title">Over mij</h2>
        <p className="aboutMe__paragraph">
          Ik ben Nazli en ik ben 19 jaar oud en ik vind het leuk om te reizen
          in mijn vrije tijd en met vrienden om te gaan. Ook hou ik ervan
          platen en cd's te verzamelen.
        </p>
      </div>
    </article>
  );
}

export default AboutMe;