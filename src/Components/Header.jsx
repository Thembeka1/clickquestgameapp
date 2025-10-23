import React from "react";

export default function Header({coins, coinsPerClick}){
    return(
    <>
    <header className="text-center-mb-4">
        <h1 className="display-1">🎳♟️Play Time</h1>
        <p className="lead display-4">Coins:{coins} | coins per click :{ coinsPerClick}</p>


    </header>

    </>
    )
}