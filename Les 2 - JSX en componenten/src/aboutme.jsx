import React from "react";
import "./AboutMe.css";

function AboutMe() {
  return (
    <article className="AboutMe">
      <img
        src="https://i.scdn.co/image/ab67616d0000b273bfd153fb02056aa547cf43cf"
        alt="Nazli"
      />
      <div>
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