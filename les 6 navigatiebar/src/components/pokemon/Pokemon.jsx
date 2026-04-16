import React, { useState, useEffect } from "react";
import styles from "./Pokemon.module.css";

// Type kleuren (toegevoegd, niets veranderd aan bestaande code)
const typeColors = {
  normal: "#A8A77A",
  fire: "#EE8130",
  water: "#6390F0",
  electric: "#F7D02C",
  grass: "#7AC74C",
  ice: "#96D9D6",
  fighting: "#C22E28",
    poison: "#A33EA1",  
  ground: "#E2BF65",
  flying: "#A98FF3",
  psychic: "#F95587",
  bug:  "#A6B91A", rock: "#B6A136",  ghost: "#735797", dragon: "#6F35FC", dark: "#705746", steel: "#B7B7CE", fairy: "#D685AD",
};
export default function Pokemon() {
    const [pokemon, setPokemon] = useState(null);
    const [species, setSpecies] = useState(null); // toegevoegd voor description
    useEffect(() => {
        fetch("https://pokeapi.co/api/v2/pokemon/254")
            .then(response => response.json())
            .then(data => {
                setPokemon(data);
            return fetch(`https://pokeapi.co/api/v2/pokemon-species/${data.id}`);
            })
            .then(res => res.json())
            .then(speciesData => {
                const englishEntry = speciesData.flavor_text_entries.find(
                    entry => entry.language.name === "en"
                );
                setSpecies(englishEntry ? englishEntry.flavor_text.replace(/\n|\f/g, " ") : "");
            });
    }, []);
if(pokemon === null){
        return (
            <section className={styles.pokemon}>
                <h2>Fetching Pokemon</h2>
            </section>);
    }else{
        return (
            <section className={styles.pokemon}>
                <h2 className={styles.name}>{pokemon.name}</h2>
                <img src={pokemon.sprites.front_default} alt={pokemon.name} />

                {/* TYPES TOEGEVOEGD */}
                <div className={styles.types}>
                    {pokemon.types.map(typeInfo => (
                        <span
                            key={typeInfo.type.name}
                            className={styles.type}
                            style={{ backgroundColor: typeColors[typeInfo.type.name] }}
                        >
                            {typeInfo.type.name}
                        </span>
                    ))}
                </div>
                {species && <p className={styles.description}>{species}</p>}
            </section>); } }