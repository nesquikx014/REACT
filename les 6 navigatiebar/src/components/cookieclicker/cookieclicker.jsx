import React, { useState } from "react";
import styles from "./cookieclicker.module.css";
import grasveld from "./grasveld.jpg"; 
export default function Card() {
  const [score, setScore] = useState(0);
  const [grandmas, setGrandmas] = useState(0);


const grandmaPrice = Math.floor(20 * 1.15 ** grandmas);
  function handleClick() {
    setScore(score + 1 + grandmas);
  }

  function buyGrandma() {
    if (score >= grandmaPrice) {
      setGrandmas(grandmas + 1);
      setScore(score - grandmaPrice);
    }
  }

 return (
  <section className={styles.container}>
    <h2>Cookie Clicker</h2>

    <button 
      className={styles.cookie} 
      onClick={handleClick}
    ></button>

    <div className={styles.score}>{score} Cookies</div>

    <div className={styles.upgradeContainer}>
      <label>Grandmas: {grandmas}</label>

      <button 
        className={styles.upgrade} 
        onClick={buyGrandma}
      >
        Buy grandma ({grandmaPrice})
      </button>
    </div>

<img src={grasveld} className={styles.image} />
  </section>
  )
};