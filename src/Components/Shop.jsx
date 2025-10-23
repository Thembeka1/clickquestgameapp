import React from "react";

export default function Shop({coins,upgradeCost, onUpgrade}){
    const canUpgrade = coins >= upgradeCost;

    const playSound = () => {
        const audio = new Audio('/Audio/upgrade-sound.mp3');
        audio.volume = 0.5;
        audio.play().catch(() => {
          // Handle any errors silently
        });
      };
      

    return(
        <>
        <div className="d-flex flex-column align-items-center mb-4">
            <button onClick={onUpgrade}
             disabled={!canUpgrade }
             className={`btn ${canUpgrade? 'btn-success' : 'btn-secondary'} btn-md md-2`}
             >
                Upgrade ⬆️ (Cost: {upgradeCost})</button>

                {!canUpgrade && <small className="text-light">
                    Need{upgradeCost - coins} more coins!</small>}
        </div>
        </>
    )
}