import React from "react"
import { Top10Item } from "./Top10Item"

export function Top10(){
    return(
        <section className="top10">
            <h1>Top 10 Favorite Books</h1>

            <ol className="book__list">
                <Top10Item 
                    number="1"
                    title="Het portret van Dorian Gray"
                    author="Oscar Wilde"
                />
                <Top10Item 
                    number="2"
                    title="The hero with a thousand faces"
                    author="Joseph Campbell"
                
                />
                <Top10Item 
                    number="3"
                    title="The lords and the new creatures"
                    author="Jim Morrison"
                />
                <Top10Item 
                    number="4"
                    title="Apollinaire selected poems"
                    author="Apollionare"
                />      
                <Top10Item 
                    number="5"
                    title="Giovanni's room"
                    author="James Baldwin"
                />
                <Top10Item 
                    number="6"
                    title="No longer human"
                    author="Osamu Dazai"
                />
                <Top10Item 
                    number="    7"
                    title="The book of lies"
                    author="Aleister Crowley"
                />              
                <Top10Item      
                    number="8"
                    title="The book of the goetia"
                    author="Anonymous"
                />
                <Top10Item
                    number="9"
                    title="The book of the sacred magic of Abramelin the mage"
                    author="Abraham von Worms"
                />
                <Top10Item
                    number="10"
                    title="The book of the dead of the ancient Egyptians"
                    author="Anonymous"
                />
            </ol>
        </section>
    )
}